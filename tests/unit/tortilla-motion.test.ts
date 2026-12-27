import { describe, expect, it } from "vitest";
import { getBarraReveal, getTortillaPose, selectTortillaVariant, stepTortillaIdle } from "../../src/lib/tortilla-motion";

describe("variante de tortilla", () => {
  it("usa el modelo ligero en móvil/tablet y el de detalle a partir de 1024 px", () => {
    for (const width of [375, 390, 768, 1023]) {
      expect(selectTortillaVariant(width)).toBe("mobile");
    }
    for (const width of [1024, 1440]) {
      expect(selectTortillaVariant(width)).toBe("desktop");
    }
  });
});

describe("pose de la tortilla", () => {
  it("conserva el giro acumulado al empezar el scroll y volver al inicio", () => {
    const idle = 1.5;
    const opening = getTortillaPose(idle, 0);
    expect(getTortillaPose(idle, 0.001).yaw).toBeCloseTo(opening.yaw, 5);
    expect(getTortillaPose(idle, 0.001).zoom).toBeCloseTo(opening.zoom, 5);
    const close = getTortillaPose(idle, 1);
    expect(close.yaw).not.toBe(opening.yaw);
    expect(close.zoom).toBeGreaterThan(opening.zoom);
    expect(getTortillaPose(idle, 0)).toEqual(opening);
  });

  it("respeta ambos extremos y acerca de forma monótona", () => {
    expect(getTortillaPose(0, -0.5)).toEqual(getTortillaPose(0, 0));
    expect(getTortillaPose(0, 2)).toEqual(getTortillaPose(0, 1));
    expect(getTortillaPose(0, 0.5).zoom).toBeGreaterThan(getTortillaPose(0, 0).zoom);
    expect(getTortillaPose(0, 0.5).zoom).toBeLessThan(getTortillaPose(0, 1).zoom);
  });

  it("frena el giro con scroll, limita los saltos de tiempo y acaba el giro autónomo", () => {
    const opening = stepTortillaIdle(1, 0, 16);
    const midScroll = stepTortillaIdle(1, 0.5, 16);
    expect(opening).toBeGreaterThan(midScroll);
    expect(midScroll).toBeGreaterThan(1);
    expect(stepTortillaIdle(1, 1, 16)).toBe(1);
    expect(stepTortillaIdle(1, 0, 1_000)).toBeLessThan(1.1);
    expect(stepTortillaIdle(1, 0, -100)).toBe(1);
    expect(stepTortillaIdle(4.49, 0, 33)).toBe(4.5);
    expect(getTortillaPose(4.5, 0)).toEqual(getTortillaPose(5, 0));
  });
});

describe("corte de Hero a Barra", () => {
  it("deja intacta la pose de apertura y converge al mismo encuadre tras cualquier giro", () => {
    expect(getTortillaPose(1.5, 0).elevation).toBe(0.96);
    expect(getTortillaPose(0, 0.7)).toEqual(getTortillaPose(3, 0.7));
    expect(getTortillaPose(0, 0.7)).toEqual(getTortillaPose(3, 1));
    expect(getTortillaPose(0, 0.7).elevation).toBeLessThan(0.5);
    expect(getTortillaPose(1.5, 0.7).yaw).toBeCloseTo(getTortillaPose(1.5, 0.699).yaw, 4);
  });

  it("limita el revelado progresivo de la foto a la ventana del corte", () => {
    expect(getBarraReveal(-1)).toBe(0);
    expect(getBarraReveal(0.7)).toBe(0);
    expect(getBarraReveal(0.85)).toBeGreaterThan(0.4);
    expect(getBarraReveal(0.85)).toBeLessThan(0.6);
    expect(getBarraReveal(2)).toBe(1);
  });
});
