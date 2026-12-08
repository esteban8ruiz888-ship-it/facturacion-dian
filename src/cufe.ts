import { createHash } from "node:crypto";
import { TipoAmbiente } from "./catalogos.js";
import { formatearFecha, formatearHora, formatearValor } from "./formato.js";
import { limpiarNIT } from "./nit.js";

/** Datos que entran en el CUFE de una factura electrónica de venta. */
export interface DatosCUFE {
  /** Número de factura con prefijo, sin espacios. Ej: "SETP990000002" */
  numeroFactura: string;
  /** Fecha de emisión (Date o "AAAA-MM-DD"). */
  fecha: Date | string;
  /** Hora de emisión (Date o "HH:MM:SS" / "HH:MM:SS-05:00"). Si se omite y `fecha` es Date, se toma de ahí. */
  hora?: Date | string;
  /** Valor de la factura antes de impuestos (LineExtensionAmount). */
  valorBruto: number | string;
  /** Valor del IVA (código 01). Por defecto 0. */
  iva?: number | string;
  /** Valor del INC (código 04). Por defecto 0. */
  inc?: number | string;
  /** Valor del ICA (código 03). Por defecto 0. */
  ica?: number | string;
  /** Valor total a pagar (PayableAmount). */
  valorTotal: number | string;
  /** NIT del facturador electrónico, sin DV. */
  nitEmisor: string | number;
  /** Número de identificación del adquirente, sin DV. */
  numeroAdquirente: string | number;
  /** "1" producción, "2" pruebas. Por defecto pruebas. */
  ambiente?: TipoAmbiente;
}

export interface ResultadoCUFE {
  /** Hash SHA-384 en hexadecimal (96 caracteres). */
  cufe: string;
  /** Cadena exacta que se pasó al hash. Útil para depurar rechazos de la DIAN. */
  cadena: string;
}

function construirCadena(datos: DatosCUFE, clave: string): string {
  if (!datos.numeroFactura || /\s/.test(datos.numeroFactura)) {
    throw new TypeError("numeroFactura es obligatorio y no puede tener espacios.");
  }
  if (!clave) throw new TypeError("La clave (técnica o PIN del software) es obligatoria.");

  const hora =
    datos.hora !== undefined
      ? formatearHora(datos.hora)
      : datos.fecha instanceof Date
        ? formatearHora(datos.fecha)
        : (() => {
            throw new TypeError("Falta `hora`: es obligatoria cuando `fecha` es un string.");
          })();

  return [
    datos.numeroFactura,
    formatearFecha(datos.fecha),
    hora,
    formatearValor(datos.valorBruto),
    "01",
    formatearValor(datos.iva ?? 0),
    "04",
    formatearValor(datos.inc ?? 0),
    "03",
    formatearValor(datos.ica ?? 0),
    formatearValor(datos.valorTotal),
    limpiarNIT(datos.nitEmisor),
    limpiarNIT(datos.numeroAdquirente),
    clave,
    datos.ambiente ?? TipoAmbiente.PRUEBAS,
  ].join("");
}

function sha384(texto: string): string {
  return createHash("sha384").update(texto, "utf8").digest("hex");
}

/**
 * Calcula el CUFE (Código Único de Factura Electrónica) de una factura de venta.
 *
 * CUFE = SHA-384(NumFac + FecFac + HorFac + ValFac + 01 + ValImp1 + 04 + ValImp2
 *               + 03 + ValImp3 + ValTot + NitOFE + NumAdq + ClTec + TipoAmbiente)
 *
 * @param claveTecnica Clave técnica del rango de numeración autorizado por la DIAN.
 */
export function calcularCUFE(datos: DatosCUFE, claveTecnica: string): ResultadoCUFE {
  const cadena = construirCadena(datos, claveTecnica);
  return { cufe: sha384(cadena), cadena };
}

/**
 * Calcula el CUDE (Código Único de Documento Electrónico) de una nota
 * crédito o nota débito. Usa la misma estructura del CUFE, pero con el
 * PIN del software en lugar de la clave técnica.
 *
 * @param pinSoftware PIN del software registrado ante la DIAN.
 */
export function calcularCUDE(datos: DatosCUFE, pinSoftware: string): ResultadoCUFE {
  const cadena = construirCadena(datos, pinSoftware);
  return { cufe: sha384(cadena), cadena };
}
