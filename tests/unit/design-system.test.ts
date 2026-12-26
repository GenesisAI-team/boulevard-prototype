import fs from "node:fs";
import { describe, expect, it } from "vitest";

const css = fs.readFileSync(new URL("../../src/styles/global.css", import.meta.url), "utf8");
const fonts = fs.readdirSync(new URL("../../src/assets/fonts/", import.meta.url));
const components = fs
  .readdirSync(new URL("../../src/components/", import.meta.url))
  .filter((name) => name.endsWith(".astro"))
  .map((name) => fs.readFileSync(new URL(`../../src/components/${name}`, import.meta.url), "utf8"))
  .join("\n");
const source = `${css}\n${components}`;

describe("Design System UX Pilot (GEN-169)", () => {
  it("declara los tokens semánticos y las fuentes del nuevo sistema", () => {
    expect(css).toContain("--color-background: #262626");
    expect(css).toContain("--color-card: #1E1E1E");
    expect(css).toContain("--color-foreground: #F5EFE3");
    expect(css).toContain("--color-primary: #F7931E");
    expect(css).toContain("--color-success: #4CAF3E");
    expect(css).toContain('--font-display: "Alfa Slab One"');
    expect(css).toContain('--font-sans: "Barlow"');
    expect(css).toContain('--font-condensed: "Barlow Condensed"');
    for (const font of ["alfa-slab-one-latin-400-normal.woff2", "barlow-latin-400-normal.woff2", "barlow-condensed-latin-700-normal.woff2"]) {
      expect(fonts).toContain(font);
    }
  });

  it("elimina por completo la paleta y tipografías del sistema urbano cálido", () => {
    expect(source).not.toMatch(/Fraunces|DM Sans|fraunces|dm-sans/);
    expect(source).not.toMatch(/--color-(crema|carbon|granate|caramelo|blanco-roto|linea)/);
    expect(fonts).not.toContain("fraunces-latin.woff2");
    expect(fonts).not.toContain("dm-sans-latin.woff2");
  });

  it("incluye las licencias OFL de las tres familias nuevas", () => {
    expect(fonts).toEqual(expect.arrayContaining(["alfa-slab-one-OFL.txt", "barlow-OFL.txt", "barlow-condensed-OFL.txt"]));
  });
});
