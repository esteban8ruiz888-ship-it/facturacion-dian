/**
 * Catálogos frecuentes del Anexo Técnico de Factura Electrónica.
 * Verifique siempre contra la versión vigente del anexo publicada por la DIAN.
 */

/** Códigos de tributo que entran en el CUFE. */
export const CodigoImpuesto = {
  IVA: "01",
  ICA: "03",
  INC: "04",
} as const;
export type CodigoImpuesto = (typeof CodigoImpuesto)[keyof typeof CodigoImpuesto];

/** Tipo de ambiente: 1 = producción, 2 = pruebas/habilitación. */
export const TipoAmbiente = {
  PRODUCCION: "1",
  PRUEBAS: "2",
} as const;
export type TipoAmbiente = (typeof TipoAmbiente)[keyof typeof TipoAmbiente];

/** Tipos de documento de identidad. */
export const TipoDocumentoIdentidad = {
  REGISTRO_CIVIL: "11",
  TARJETA_IDENTIDAD: "12",
  CEDULA_CIUDADANIA: "13",
  TARJETA_EXTRANJERIA: "21",
  CEDULA_EXTRANJERIA: "22",
  NIT: "31",
  PASAPORTE: "41",
  DOCUMENTO_EXTRANJERO: "42",
  PEP: "47",
  PPT: "48",
  NIT_OTRO_PAIS: "50",
  NUIP: "91",
} as const;
export type TipoDocumentoIdentidad =
  (typeof TipoDocumentoIdentidad)[keyof typeof TipoDocumentoIdentidad];
