/**
 * Formatos exigidos por el Anexo Técnico de Factura Electrónica (DIAN)
 * para los campos que entran en el CUFE/CUDE.
 */

/**
 * Valor monetario con punto decimal, dos decimales, sin separadores de
 * miles ni símbolo de pesos.
 *
 * @example formatearValor(1500000) // "1500000.00"
 */
export function formatearValor(valor: number | string): string {
  const numero = typeof valor === "string" ? Number(valor) : valor;
  if (!Number.isFinite(numero)) {
    throw new TypeError(`Valor monetario inválido: "${valor}"`);
  }
  if (numero < 0) {
    throw new RangeError(`El valor no puede ser negativo: ${valor}`);
  }
  // Redondeo half-up a 2 decimales evitando errores de coma flotante.
  const redondeado = Math.round((numero + Number.EPSILON) * 100) / 100;
  return redondeado.toFixed(2);
}

/** Fecha en formato AAAA-MM-DD. Acepta Date o string ya formateado. */
export function formatearFecha(fecha: Date | string): string {
  if (typeof fecha === "string") {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(fecha)) {
      throw new TypeError(`Fecha inválida: "${fecha}". Use AAAA-MM-DD.`);
    }
    return fecha;
  }
  return enHoraColombia(fecha).fecha;
}

/**
 * Hora en formato HH:MM:SS-05:00 (hora legal colombiana).
 * Acepta Date o string. Si el string no trae zona horaria, se agrega -05:00.
 */
export function formatearHora(hora: Date | string): string {
  if (typeof hora === "string") {
    if (/^\d{2}:\d{2}:\d{2}[+-]\d{2}:\d{2}$/.test(hora)) return hora;
    if (/^\d{2}:\d{2}:\d{2}$/.test(hora)) return `${hora}-05:00`;
    throw new TypeError(`Hora inválida: "${hora}". Use HH:MM:SS o HH:MM:SS-05:00.`);
  }
  return enHoraColombia(hora).hora;
}

/** Convierte un Date a fecha y hora de Colombia (UTC-5, sin horario de verano). */
export function enHoraColombia(fecha: Date): { fecha: string; hora: string } {
  if (Number.isNaN(fecha.getTime())) throw new TypeError("Date inválido");
  const co = new Date(fecha.getTime() - 5 * 60 * 60 * 1000);
  const iso = co.toISOString(); // AAAA-MM-DDTHH:MM:SS.sssZ
  return { fecha: iso.slice(0, 10), hora: `${iso.slice(11, 19)}-05:00` };
}
