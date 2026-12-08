import { describe, expect, it } from "vitest";
import { calcularDV, formatearNIT, limpiarNIT, validarNIT } from "../src/index.js";

describe("calcularDV", () => {
  it("calcula el DV del NIT de la DIAN (800.197.268-4)", () => {
    expect(calcularDV("800197268")).toBe(4);
  });

  it("calcula el DV de Bancolombia (890.903.938-8)", () => {
    expect(calcularDV(890903938)).toBe(8);
  });

  it("acepta NIT con puntos y espacios", () => {
    expect(calcularDV("800.197.268")).toBe(4);
    expect(calcularDV(" 800 197 268 ")).toBe(4);
  });

  it("devuelve 0 o 1 cuando el residuo es 0 o 1", () => {
    // Recorre valores hasta encontrar ambos casos y verifica la regla.
    const vistos = new Set<number>();
    for (let n = 1; n < 2000 && vistos.size < 2; n++) {
      const dv = calcularDV(n);
      if (dv === 0 || dv === 1) vistos.add(dv);
      expect(dv).toBeGreaterThanOrEqual(0);
      expect(dv).toBeLessThanOrEqual(9);
    }
    expect(vistos).toEqual(new Set([0, 1]));
  });

  it("rechaza caracteres no numéricos", () => {
    expect(() => calcularDV("80019A268")).toThrow(TypeError);
  });

  it("rechaza NIT de más de 15 dígitos", () => {
    expect(() => calcularDV("1234567890123456")).toThrow(RangeError);
  });
});

describe("validarNIT", () => {
  it("valida formatos comunes", () => {
    expect(validarNIT("800197268-4")).toBe(true);
    expect(validarNIT("800.197.268-4")).toBe(true);
    expect(validarNIT("8001972684")).toBe(true);
    expect(validarNIT("800197268", 4)).toBe(true);
  });

  it("detecta DV incorrecto", () => {
    expect(validarNIT("800197268-5")).toBe(false);
    expect(validarNIT("800197268", "0")).toBe(false);
  });

  it("no lanza errores con entradas basura", () => {
    expect(validarNIT("")).toBe(false);
    expect(validarNIT("abc-1")).toBe(false);
    expect(validarNIT("1-2-3")).toBe(false);
    expect(validarNIT("800197268-")).toBe(false);
  });
});

describe("formatearNIT", () => {
  it("formatea con puntos y DV", () => {
    expect(formatearNIT("800197268")).toBe("800.197.268-4");
  });

  it("formatea sin DV", () => {
    expect(formatearNIT(800197268, { conDV: false })).toBe("800.197.268");
  });
});

describe("limpiarNIT", () => {
  it("quita separadores", () => {
    expect(limpiarNIT("800.197.268-4")).toBe("8001972684");
  });
});
