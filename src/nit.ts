/**
 * Utilidades para el NIT colombiano y su dígito de verificación (DV).
 *
 * Algoritmo oficial DIAN: módulo 11 con la serie de primos
 * 3, 7, 13, 17, 19, 23, 29, 37, 41, 43, 47, 53, 59, 67, 71,
 * aplicada a los dígitos del NIT de derecha a izquierda.
 */

const PESOS = [3, 7, 13, 17, 19, 23, 29, 37, 41, 43, 47, 53, 59, 67, 71] as const;

/** Quita puntos, espacios, comas y guiones. Devuelve solo dígitos. */
export function limpiarNIT(nit: string | number): string {
  return String(nit).replace(/[\s.,-]/g, "");
}

/**
 * Calcula el dígito de verificación de un NIT (sin DV).
 *
 * @example calcularDV("800197268") // 4  (NIT de la DIAN)
 */
export function calcularDV(nit: string | number): number {
  const limpio = limpiarNIT(nit);
  if (!/^\d+$/.test(limpio)) {
    throw new TypeError(`NIT inválido: "${nit}". Solo se permiten dígitos.`);
  }
  if (limpio.length > PESOS.length) {
    throw new RangeError(`NIT inválido: máximo ${PESOS.length} dígitos sin DV.`);
  }
  let suma = 0;
  const digitos = limpio.split("").reverse();
  for (let i = 0; i < digitos.length; i++) {
    suma += Number(digitos[i]) * PESOS[i]!;
  }
  const residuo = suma % 11;
  return residuo > 1 ? 11 - residuo : residuo;
}

/**
 * Valida un NIT completo. Acepta "800197268-4", "800.197.268-4" o
 * el NIT y el DV por separado.
 */
export function validarNIT(nit: string | number, dv?: string | number): boolean {
  try {
    let base: string;
    let digito: string;
    if (dv === undefined) {
      const texto = String(nit).trim();
      if (texto.includes("-")) {
        const partes = texto.split("-");
        if (partes.length !== 2) return false;
        base = limpiarNIT(partes[0]!);
        digito = partes[1]!.trim();
      } else {
        const limpio = limpiarNIT(texto);
        if (limpio.length < 2) return false;
        base = limpio.slice(0, -1);
        digito = limpio.slice(-1);
      }
    } else {
      base = limpiarNIT(nit);
      digito = String(dv).trim();
    }
    if (!/^\d$/.test(digito) || base.length === 0) return false;
    return calcularDV(base) === Number(digito);
  } catch {
    return false;
  }
}

/**
 * Formatea un NIT con puntos de miles y DV.
 *
 * @example formatearNIT("800197268") // "800.197.268-4"
 */
export function formatearNIT(nit: string | number, opciones: { conDV?: boolean } = {}): string {
  const { conDV = true } = opciones;
  const limpio = limpiarNIT(nit);
  const conPuntos = limpio.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return conDV ? `${conPuntos}-${calcularDV(limpio)}` : conPuntos;
}
