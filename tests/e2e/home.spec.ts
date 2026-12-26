import { expect, test } from "@playwright/test";

test.use({ reducedMotion: "reduce" });

const sectionIds = [
  "hero", "barra", "fachada", "interior", "terraza", "carta", "ambiente", "visitanos",
];

test("la HOME sirve los bloques en orden y mantiene el aviso de preview", async ({ page }) => {
  await page.goto("/");

  await expect(page).toHaveTitle(/Boulevard/);
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", "noindex");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Un lugar para cada momento.");
  await expect(page.locator("main > section")).toHaveCount(sectionIds.length);
  for (const [index, id] of sectionIds.entries()) {
    await expect(page.locator("main > section").nth(index)).toHaveAttribute("id", id);
  }
  await expect(page.getByText("Imagen de terraza pendiente")).toBeVisible();
  await expect(page.getByText(/La carta definitiva/)).toBeVisible();
  await expect(page.getByText(/Dirección, horarios y contacto/)).toBeVisible();
  await expect(page.getByRole("contentinfo")).toContainText("Vista previa");
  await expect(page.locator("video, canvas, model-viewer")).toHaveCount(0);

  await page.getByRole("link", { name: "Ver la carta" }).click();
  await expect(page).toHaveURL(/#carta$/);
  await page.getByRole("link", { name: "Volver al inicio" }).click();
  await expect(page).toHaveURL(/#hero$/);
});

test("la HOME aplica el Design System UX Pilot (pizarra oscura y naranja)", async ({ page }) => {
  await page.goto("/");

  await expect(page.locator("body")).toHaveCSS("background-color", "rgb(38, 38, 38)");
  await expect(page.locator("body")).toHaveCSS("color", "rgb(245, 239, 227)");
  await expect(page.locator("body")).toHaveCSS("font-family", /Barlow/);
  await expect(page.locator("h1")).toHaveCSS("font-family", /Alfa Slab One/);
  await expect(page.locator("#barra h2")).toHaveCSS("background-color", "rgb(247, 147, 30)");
  await expect(page.locator("#barra h2")).toHaveCSS("color", "rgb(30, 30, 30)");
  await expect(page.locator("#barra h2")).toHaveCSS("font-family", /Alfa Slab One/);
  await expect(page.locator("header")).toHaveCSS("background-color", "rgb(30, 30, 30)");
  await expect(page.getByRole("link", { name: "Ver la carta" })).toHaveCSS("background-color", "rgb(247, 147, 30)");
  await expect(page.locator("#visitanos")).toHaveCSS("background-color", "rgb(247, 147, 30)");
});

test("el primer Tab muestra el enlace de salto encima de la cabecera y Enter enfoca el contenido", async ({ page }) => {
  await page.goto("/");
  const skipLink = page.getByRole("link", { name: "Saltar al contenido" });

  await page.keyboard.press("Tab");
  await expect(skipLink).toBeFocused();
  await expect(skipLink).toBeInViewport({ ratio: 1 });
  expect(await skipLink.evaluate((link) => {
    const { left, top, width, height } = link.getBoundingClientRect();
    const hit = document.elementFromPoint(left + width / 2, top + height / 2);
    return link.contains(hit) ? null : hit?.outerHTML.split(">")[0] ?? "fuera del viewport";
  }), "el punto central del enlace debe quedar libre de oclusiones").toBeNull();

  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/#contenido$/);
  await expect(page.getByRole("main")).toBeFocused();
});

for (const width of [375, 390, 768, 1280]) {
  test(`la HOME cabe a ${width} px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");

    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Visítanos" })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
  });
}

test("el menú móvil funciona con teclado, sin JS y con movimiento reducido", async ({ browser }) => {
  const page = await browser.newPage({
    viewport: { width: 390, height: 844 },
    javaScriptEnabled: false,
    reducedMotion: "reduce",
  });
  await page.goto("/");

  const poster = page.getByRole("img", { name: "Tortilla rellena sobre un plato negro" });
  await expect(poster).toBeVisible();
  expect(await poster.evaluate((image: HTMLImageElement) => image.naturalWidth)).toBeGreaterThan(0);
  await expect(page.locator("canvas")).toHaveCount(0);

  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Saltar al contenido" })).toBeFocused();
  await page.keyboard.press("Tab");
  await page.keyboard.press("Tab");
  const menu = page.getByText("Menú", { exact: true });
  await expect(menu).toBeFocused();
  await expect(menu).not.toHaveCSS("outline-style", "none");
  await page.keyboard.press("Enter");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("navigation").getByRole("link", { name: "Inicio" })).toBeFocused();
  await page.keyboard.press("Tab");
  await page.keyboard.press("Tab");
  await page.keyboard.press("Tab");
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/#visitanos$/);
  await expect(page.getByRole("heading", { name: "Visítanos" })).toBeInViewport();
  await expect(page.locator("html")).toHaveCSS("scroll-behavior", "auto");
  await page.close();
});
