import { writeFile } from "node:fs/promises";
import { chromium } from "@playwright/test";

const origin = process.argv[2] ?? "http://localhost:4321";
const output = new URL("../src/assets/images/hero/tortilla-poster.webp", import.meta.url);
const browser = await chromium.launch({
  executablePath: process.env["PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH"],
  args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader"],
});

try {
  const page = await browser.newPage({ deviceScaleFactor: 1 });
  const captureUrl = new URL("/__tortilla-poster", origin).href;
  await page.route(captureUrl, (route) => route.fulfill({ contentType: "text/html", body: "<!doctype html>" }));
  await page.goto(captureUrl);

  const poster = await page.evaluate(async () => {
    const { createModelView } = await import("/src/lib/model-view.ts");
    const { createTortillaScene } = await import("/src/lib/tortilla-scene.ts");
    const { getTortillaPose } = await import("/src/lib/tortilla-motion.ts");
    const canvas = document.createElement("canvas");
    const context = canvas.getContext("webgl2", { alpha: true, antialias: true });
    if (!context) throw new Error("WebGL 2 no está disponible");
    const tortilla = createTortillaScene();
    const view = createModelView(canvas, context, tortilla.scene, tortilla.camera, () => {});

    try {
      const model = await view.load("/media/models/tortilla/tortilla-desktop-balanced.glb");
      tortilla.setModel(model);
      tortilla.setPose(getTortillaPose(0, 0));
      view.resize(960, 800);
      view.render();
      return canvas.toDataURL("image/webp", 0.9);
    } finally {
      view.dispose();
    }
  });

  if (!poster.startsWith("data:image/webp;base64,")) throw new Error("No se pudo codificar el póster en WebP");
  await writeFile(output, Buffer.from(poster.split(",")[1], "base64"));
} finally {
  await browser.close();
}
