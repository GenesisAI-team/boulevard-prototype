import { expect, test, type Page } from "@playwright/test";

const modelPattern = /\/media\/models\/.+\.glb$/;
const poster = "#hero img";
const canvas = "#hero canvas";
const scenePattern = /\/(?:model-view|tortilla-scene|three(?:\.core)?|gsap|ScrollTrigger)[.-]|\.glb$/;
const playerPattern = /\/tortilla-player[.-]/;

for (const [width, height, variant] of [
  [375, 667, "mobile"],
  [390, 844, "mobile"],
  [768, 1024, "mobile"],
  [1440, 900, "desktop"],
] as const) {
  test(`Hero usa solo tortilla ${variant} a ${width} px`, async ({ page }) => {
    const models: string[] = [];
    const errors: string[] = [];
    page.on("request", (request) => {
      if (modelPattern.test(request.url())) models.push(new URL(request.url()).pathname);
    });
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("console", (message) => {
      if (message.type() === "error" && !message.location().url.endsWith("/favicon.ico")) {
        errors.push(message.text());
      }
    });
    await page.setViewportSize({ width, height });
    await page.goto("/");
    await expect(page.locator(canvas)).toBeVisible({ timeout: 15_000 });
    await expect(page.locator("canvas")).toHaveCount(1);
    await expect(page.getByRole("link", { name: "Ver la carta" })).toBeInViewport();
    await expect(page.locator("#hero").getByRole("link", { name: "Visítanos" })).toBeInViewport();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
    expect(models).toEqual([`/media/models/tortilla/tortilla-${variant}-balanced.glb`]);
    expect(errors).toEqual([]);
  });
}

function trackSceneRequests(page: Page, ...patterns: RegExp[]) {
  const requests: string[] = [];
  page.on("request", (request) => {
    const { pathname } = new URL(request.url());
    if (patterns.some((pattern) => pattern.test(pathname))) requests.push(pathname);
  });
  return requests;
}

async function expectStaticPoster(page: Page, state: "poster" | "fallback") {
  const image = page.locator(poster);
  await expect(page.locator("boulevard-tortilla")).toHaveAttribute("data-state", state);
  await expect(image).toBeVisible();
  await expect(image).toHaveAttribute("alt", "Tortilla rellena sobre un plato negro");
  await expect.poll(() => image.evaluate((element: HTMLImageElement) => element.naturalWidth)).toBe(960);
  await expect(image).toHaveCSS("opacity", "1");
  await expect(page.locator(canvas)).toHaveCount(0);
}

test("con movimiento reducido mantiene el póster y evita las peticiones 3D", async ({ page }) => {
  const requests = trackSceneRequests(page, scenePattern, playerPattern);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page.evaluate(async () => { await customElements.whenDefined("boulevard-tortilla"); });
  await expect(page.locator(poster)).toBeInViewport();
  await expectStaticPoster(page, "poster");
  expect(requests).toEqual([]);
});

test("sin WebGL 2 mantiene el póster y evita las peticiones de la escena", async ({ page }) => {
  const requests = trackSceneRequests(page, scenePattern);
  await page.addInitScript(() => {
    const getContext = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (this: HTMLCanvasElement, type: string, options?: unknown) {
      return type === "webgl2" ? null : Reflect.apply(getContext, this, [type, options]);
    } as typeof getContext;
  });
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  await expectStaticPoster(page, "fallback");
  expect(requests).toEqual([]);
});

test("libera WebGL al cambiar la preferencia y al retirar el Hero", async ({ page }) => {
  test.setTimeout(45_000);
  await page.goto("/");
  await expect(page.locator(canvas)).toBeVisible({ timeout: 15_000 });
  const context = await page.locator(canvas).evaluateHandle((element: HTMLCanvasElement) =>
    element.getContext("webgl2"),
  );
  expect(await context.evaluate((gl) => gl?.isContextLost())).toBe(false);

  await page.setViewportSize({ width: 1100, height: 850 });
  await expect.poll(() => page.locator(canvas).evaluate((element: HTMLCanvasElement) =>
    element.width - Math.floor(element.clientWidth * Math.min(devicePixelRatio, 1.75)),
  )).toBe(0);

  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(page.locator(canvas)).toHaveCount(0);
  await expect(page.locator(poster)).toHaveCSS("opacity", "1");
  await expect.poll(() => context.evaluate((gl) => gl?.isContextLost())).toBe(true);
  await context.dispose();

  await page.emulateMedia({ reducedMotion: "no-preference" });
  await expect(page.locator(canvas)).toBeVisible({ timeout: 15_000 });
  const active = await page.locator(canvas).evaluateHandle((element: HTMLCanvasElement) =>
    element.getContext("webgl2"),
  );
  await page.locator("boulevard-tortilla").evaluate((element) => element.remove());
  await expect.poll(() => active.evaluate((gl) => gl?.isContextLost())).toBe(true);
  await active.dispose();
});

test("revela el póster si se pierde el contexto de la escena", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator(canvas)).toBeVisible({ timeout: 15_000 });
  await page.locator(canvas).evaluate((element: HTMLCanvasElement) => {
    element.getContext("webgl2")?.getExtension("WEBGL_lose_context")?.loseContext();
  });
  await expect(page.locator("boulevard-tortilla")).toHaveAttribute("data-state", "fallback");
  await expect(page.locator(canvas)).toHaveCount(0);
  await expect(page.locator(poster)).toHaveCSS("opacity", "1");
});

test("mantiene la HOME operable si falla la petición del GLB", async ({ page }) => {
  await page.route(modelPattern, (route) => route.abort());
  await page.goto("/");
  await expect(page.locator("boulevard-tortilla")).toHaveAttribute("data-state", "fallback");
  await expect(page.locator(poster)).toHaveCSS("opacity", "1");
  await expect(page.locator(canvas)).toHaveCount(0);
  await page.getByRole("link", { name: "Ver la carta" }).click();
  await expect(page).toHaveURL(/#carta$/);
});

test("cancela el GLB pendiente al activar movimiento reducido", async ({ page }) => {
  await page.route(modelPattern, () => {});
  const requested = page.waitForRequest(modelPattern);
  await page.goto("/");
  await requested;

  const cancelled = page.waitForEvent("requestfailed", (request) => modelPattern.test(request.url()));
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(page.locator("boulevard-tortilla")).toHaveAttribute("data-state", "poster");
  expect((await cancelled).failure()).toBeTruthy();
  await expect(page.locator(canvas)).toHaveCount(0);
  await expect(page.locator(poster)).toHaveCSS("opacity", "1");
});
