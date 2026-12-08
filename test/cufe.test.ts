import { createHash } from "node:crypto";
import { describe, expect, it } from "vitest";
import {
  TipoAmbiente,
  calcularCUDE,
  calcularCUFE,
  formatearHora,
  formatearValor,
  urlConsultaDIAN,
  type DatosCUFE,
} from "../src/index.js";

const factura: DatosCUFE = {
  numeroFactura: "SETP990000002",
  fecha: "2026-12-05",
  hora: "10:15:30",
  valorBruto: 1500000,
  iva: 285000,
  valorTotal: 1785000,
  nitEmisor: "900123456",
  numeroAdquirente: "800199436",
  ambiente: TipoAmbiente.PRUEBAS,
};

const CLAVE = "fc8eac422eba16e22ffd8c6f94b3f40a6e38162c";

describe("calcularCUFE", () => {
  it("arma la cadena en el orden del Anexo Técnico", () => {
    const { cadena } = calcularCUFE(factura, CLAVE);
    expect(cadena).toBe(
      "SETP990000002" +
        "2026-12-05" +
        "10:15:30-05:00" +
        "1500000.00" +
        "01" + "285000.00" +
        "04" + "0.00" +
        "03" + "0.00" +
        "1785000.00" +
        "900123456" +
        "800199436" +
        CLAVE +
        "2",
    );
  });

  it("devuelve un SHA-384 hexadecimal de 96 caracteres", () => {
    const { cufe, cadena } = calcularCUFE(factura, CLAVE);
    expect(cufe).toMatch(/^[a-f0-9]{96}$/);
    expect(cufe).toBe(createHash("sha384").update(cadena).digest("hex"));
  });

  it("es determinístico", () => {
    expect(calcularCUFE(factura, CLAVE).cufe).toBe(calcularCUFE(factura, CLAVE).cufe);
  });

  it("cambia si cambia cualquier dato", () => {
    const base = calcularCUFE(factura, CLAVE).cufe;
    expect(calcularCUFE({ ...factura, valorTotal: 1785000.01 }, CLAVE).cufe).not.toBe(base);
    expect(calcularCUFE({ ...factura, ambiente: TipoAmbiente.PRODUCCION }, CLAVE).cufe).not.toBe(base);
  });

  it("limpia NIT con puntos y DV-less", () => {
    const a = calcularCUFE({ ...factura, nitEmisor: "900.123.456" }, CLAVE).cufe;
    expect(a).toBe(calcularCUFE(factura, CLAVE).cufe);
  });

  it("toma fecha y hora de un Date en hora de Colombia", () => {
    // 2026-12-05 15:15:30 UTC = 10:15:30 en Colombia
    const fecha = new Date("2026-12-05T15:15:30Z");
    const { cadena } = calcularCUFE({ ...factura, fecha, hora: undefined }, CLAVE);
    expect(cadena.startsWith("SETP9900000022026-12-0510:15:30-05:00")).toBe(true);
  });

  it("exige hora cuando la fecha es string", () => {
    expect(() => calcularCUFE({ ...factura, hora: undefined }, CLAVE)).toThrow(/hora/);
  });

  it("rechaza número de factura con espacios o clave vacía", () => {
    expect(() => calcularCUFE({ ...factura, numeroFactura: "SETP 99" }, CLAVE)).toThrow();
    expect(() => calcularCUFE(factura, "")).toThrow();
  });
});

describe("calcularCUDE", () => {
  it("usa el PIN del software en lugar de la clave técnica", () => {
    const { cadena } = calcularCUDE(factura, "12345");
    expect(cadena.endsWith("800199436" + "12345" + "2")).toBe(true);
    expect(calcularCUDE(factura, "12345").cufe).not.toBe(calcularCUFE(factura, CLAVE).cufe);
  });
});

describe("formatos", () => {
  it("formatearValor usa dos decimales y punto", () => {
    expect(formatearValor(0)).toBe("0.00");
    expect(formatearValor(1234567.891)).toBe("1234567.89");
    expect(formatearValor(1.005)).toBe("1.01");
    expect(formatearValor("2500")).toBe("2500.00");
    expect(() => formatearValor(-1)).toThrow();
    expect(() => formatearValor("abc")).toThrow();
  });

  it("formatearHora agrega -05:00", () => {
    expect(formatearHora("08:00:00")).toBe("08:00:00-05:00");
    expect(formatearHora("08:00:00-05:00")).toBe("08:00:00-05:00");
    expect(() => formatearHora("8:00")).toThrow();
  });
});

describe("urlConsultaDIAN", () => {
  it("arma la URL de habilitación y producción", () => {
    const { cufe } = calcularCUFE(factura, CLAVE);
    expect(urlConsultaDIAN(cufe)).toContain("catalogo-vpfe-hab.dian.gov.co");
    expect(urlConsultaDIAN(cufe, TipoAmbiente.PRODUCCION)).toContain("catalogo-vpfe.dian.gov.co");
    expect(() => urlConsultaDIAN("abc")).toThrow();
  });
});
