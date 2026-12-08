import { TipoAmbiente } from "./catalogos.js";

const URL_CONSULTA = {
  [TipoAmbiente.PRODUCCION]: "https://catalogo-vpfe.dian.gov.co/document/searchqr?documentkey=",
  [TipoAmbiente.PRUEBAS]: "https://catalogo-vpfe-hab.dian.gov.co/document/searchqr?documentkey=",
} as const;

/**
 * URL pública de consulta del documento en el portal de la DIAN.
 * Es el contenido que normalmente va en el código QR de la representación gráfica.
 */
export function urlConsultaDIAN(cufe: string, ambiente: TipoAmbiente = TipoAmbiente.PRUEBAS): string {
  if (!/^[a-f0-9]{96}$/i.test(cufe)) {
    throw new TypeError("El CUFE/CUDE debe ser un hash SHA-384 de 96 caracteres hexadecimales.");
  }
  return `${URL_CONSULTA[ambiente]}${cufe}`;
}
