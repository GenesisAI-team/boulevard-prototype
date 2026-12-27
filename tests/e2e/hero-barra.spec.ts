import { expect, test, type Page } from "@playwright/test";

const stage = "boulevard-tortilla";
const reveal = ".tortilla-reveal";

async function scrollThroughHero(page: Page, progress: number) {
  await page.locator("#hero").evaluate((hero: HTMLElement, value) => {
    const stage = hero.querySelector("boulevard-tortilla")!;
    const portraitLimit = stage.getBoundingClientRect().top - hero.getBoundingClientRect().top
      + stage.clientHeight * 0.23;
    const distance = Math.min(hero.offsetHeight * 0.46, innerHeight * 0.54, portraitLimit);
    window.scrollTo(0, hero.offsetTop + distance * value);
  }, progress);
}

test("el corte se puede interrumpir, invertir y retomar después de cambiar el viewport", async ({ page }) => {
  const shot = page.locator(reveal);
  const canvas = page.locator(`${stage} canvas`);
  await page.goto("/");
  await expect(canvas).toBeVisible({ timeout: 15_000 });
  await expect(shot).toHaveAttribute("aria-hidden", "true");
  await expect(shot).toHaveCSS("opacity", "0");
  await shot.locator("img").evaluate((img: HTMLImageElement) => img.decode());
  expect(await shot.locator("img").evaluate((img: HTMLImageElement) => img.currentSrc)).toBe(
    await page.locator("#barra img").evaluate((img: HTMLImageElement) => img.currentSrc),
  );

  const opacity = () => shot.evaluate((element) => Number(getComputedStyle(element).opacity));
  await scrollThroughHero(page, 0.85);
  await expect.poll(opacity).toBeGreaterThan(0.35);
  await expect.poll(opacity).toBeLessThan(0.65);
  await scrollThroughHero(page, 1.03);
  await expect(shot).toHaveCSS("opacity", "1");
  await expect(canvas).toHaveCSS("visibility", "hidden");
  const galleryPortrait = page.getByRole("img", { name: "Un hombre sostiene una tortilla frente al mostrador de un bar" });
  await expect(galleryPortrait).toBeInViewport();
  await expect(galleryPortrait).toHaveCSS("opacity", "1");
  await expect(shot).toHaveCSS("overflow", "hidden");
  const bounds = await shot.evaluate((element) => {
    const stage = element.parentElement!;
    const frame = stage.getBoundingClientRect();
    const crop = element.getBoundingClientRect();
    return { height: crop.height / frame.height, top: (crop.top - frame.top) / frame.height };
  });
  expect(bounds.height).toBeLessThan(0.6);
  expect(bounds.top).toBeGreaterThan(0.2);

  await scrollThroughHero(page, 0.85);
  await expect.poll(opacity).toBeLessThan(0.65);
  await expect.poll(opacity).toBeGreaterThan(0.35);
  await scrollThroughHero(page, 0.55);
  await expect(shot).toHaveCSS("opacity", "0");
  await expect(canvas).toHaveCSS("visibility", "visible");
  const { width, height } = await page.locator("body").evaluate(() => ({
    width: innerWidth,
    height: innerHeight,
  }));
  await page.setViewportSize({ width: width + 40, height: height + 40 });
  // Leave room for ScrollTrigger to refresh its bounds after the viewport changes.
  await scrollThroughHero(page, 1.2);
  await expect(shot).toHaveCSS("opacity", "1");
  await expect(canvas).toHaveCount(1);

  await page.locator("#hero").getByRole("link", { name: "Ver la carta" }).click();
  await expect(page).toHaveURL(/#carta$/);
  await page.goBack();
  await scrollThroughHero(page, 0);
  await expect(shot).toHaveCSS("opacity", "0");
});

test("al desmontar el Hero otro ScrollTrigger puede arrancar y el Hero puede reanudar", async ({ page }) => {
  const canvas = page.locator(`${stage} canvas`);
  await page.goto("/");
  await expect(canvas).toBeVisible({ timeout: 15_000 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(page.locator(reveal)).toHaveCount(0);
  await expect(canvas).toHaveCount(0);

  await page.evaluate(async () => {
    // Import the same module the production entry point loaded.
    const url = performance.getEntriesByType("resource")
      .find((entry) => /\/ScrollTrigger[.-]/.test(entry.name))!.name;
    const { ScrollTrigger } = await import(url);
    ScrollTrigger.create({
      id: "shared-trigger-probe",
      trigger: "#barra",
      start: "top top",
      end: "+=100",
      onUpdate(trigger: { progress: number }) {
        document.body.dataset["probeProgress"] = String(trigger.progress);
      },
    });
  });
  await page.locator("#barra").evaluate((barra: HTMLElement) => window.scrollTo(0, barra.offsetTop + 50));
  await expect.poll(() => page.locator("body").getAttribute("data-probe-progress")).toBe("0.5");

  await page.evaluate(() => window.scrollTo(0, 0));
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await expect(canvas).toBeVisible({ timeout: 15_000 });
  await page.locator(reveal).locator("img").evaluate((img: HTMLImageElement) => img.decode());
  await scrollThroughHero(page, 1.03);
  await expect(page.locator(reveal)).toHaveCSS("opacity", "1");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(page.locator(reveal)).toHaveCount(0);
  await page.locator("#barra").evaluate((barra: HTMLElement) => window.scrollTo(0, barra.offsetTop + 75));
  await expect.poll(() => page.locator("body").getAttribute("data-probe-progress")).toBe("0.75");
});

test("una entrada por #barra carga la foto sin montar el 3D del Hero", async ({ page }) => {
  const sceneRequests: string[] = [];
  page.on("request", (request) => {
    if (/\/tortilla-player[.-]|\.glb$/.test(request.url())) sceneRequests.push(request.url());
  });
  await page.goto("/#barra");
  await page.evaluate(() => customElements.whenDefined("boulevard-tortilla"));
  await expect(page.locator("#barra img")).toBeInViewport();
  await page.locator("#barra img").evaluate((img: HTMLImageElement) => img.decode());
  await expect(page.locator(stage)).toHaveAttribute("data-state", "poster");
  expect(sceneRequests).toEqual([]);

  await page.evaluate(() => window.scrollTo(0, 0));
  await expect(page.locator(`${stage} canvas`)).toBeVisible({ timeout: 15_000 });
  await expect(page.locator(reveal)).toHaveCSS("opacity", "0");
});

test("si falla la foto el giro del Hero conserva el modelo visible", async ({ page }) => {
  await page.route(/boulevard-barra-dueno-tortilla\.[\w-]+\.avif$/, (route) => route.abort());
  await page.goto("/");
  const canvas = page.locator(`${stage} canvas`);
  await expect(canvas).toBeVisible({ timeout: 15_000 });
  const image = page.locator(reveal).locator("img");
  expect(await image.evaluate((img: HTMLImageElement) => img.decode().then(() => true, () => false))).toBe(false);
  await scrollThroughHero(page, 1.03);
  await expect(page.locator(reveal)).toHaveCSS("opacity", "0");
  await expect(canvas).toHaveCSS("visibility", "visible");
});

test("una decodificación tardía espera a la siguiente aproximación", async ({ page }) => {
  let finishDownload: (() => void) | undefined;
  const download = new Promise<void>((resolve) => { finishDownload = resolve; });
  await page.route(/boulevard-barra-dueno-tortilla\.[\w-]+\.avif$/, async (route) => {
    await download;
    await route.continue();
  });
  await page.goto("/", { waitUntil: "domcontentloaded" });
  const canvas = page.locator(`${stage} canvas`);
  await expect(canvas).toBeVisible({ timeout: 15_000 });
  await scrollThroughHero(page, 1.03);
  // Allow the existing 220 ms scrub to settle before changing the image state.
  const settleScrub = () => page.waitForTimeout(500);
  await settleScrub();
  finishDownload?.();
  const shot = page.locator(reveal);
  await shot.locator("img").evaluate((img: HTMLImageElement) => img.decode());
  await expect(shot).toHaveCSS("opacity", "0");
  await expect(canvas).toHaveCSS("visibility", "visible");

  await scrollThroughHero(page, 0);
  await settleScrub();
  await scrollThroughHero(page, 1.03);
  await expect(shot).toHaveCSS("opacity", "1");
});
