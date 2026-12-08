# facturacion-dian

[![CI](https://github.com/esteban8ruiz888-ship-it/facturacion-dian/actions/workflows/ci.yml/badge.svg)](https://github.com/esteban8ruiz888-ship-it/facturacion-dian/actions/workflows/ci.yml)
[![npm](https://img.shields.io/npm/v/facturacion-dian.svg)](https://www.npmjs.com/package/facturacion-dian)
[![Licencia: MIT](https://img.shields.io/badge/licencia-MIT-blue.svg)](LICENSE)

**Utilidades open source para la facturación electrónica de la DIAN en Colombia.**
CUFE, CUDE, NIT, dígito de verificación y los formatos del Anexo Técnico. En TypeScript, sin dependencias y con pruebas.

> 🇬🇧 [English version](README.en.md)

Todo dev en Colombia que integra facturación electrónica termina copiando el mismo código de un blog o de un PDF de la DIAN, y lo depura a punta de rechazos. Esta librería busca ser la base común, probada y mantenida por la comunidad.

## Instalación

```bash
npm install facturacion-dian
```

Funciona con Node.js 18 o superior y soporta ESM y CommonJS.

## Uso rápido

### NIT y dígito de verificación

```ts
import { calcularDV, validarNIT, formatearNIT } from "facturacion-dian";

calcularDV("800197268");        // 4
validarNIT("800.197.268-4");    // true
validarNIT("800197268", 5);     // false
formatearNIT("800197268");      // "800.197.268-4"
```

### CUFE de una factura de venta

```ts
import { calcularCUFE, urlConsultaDIAN, TipoAmbiente } from "facturacion-dian";

const { cufe, cadena } = calcularCUFE(
  {
    numeroFactura: "SETP990000002",
    fecha: "2026-12-05",
    hora: "10:15:30",          // se agrega -05:00 automáticamente
    valorBruto: 1500000,
    iva: 285000,               // código 01
    inc: 0,                    // código 04
    ica: 0,                    // código 03
    valorTotal: 1785000,
    nitEmisor: "900123456",    // sin DV
    numeroAdquirente: "800199436",
    ambiente: TipoAmbiente.PRUEBAS,
  },
  process.env.DIAN_CLAVE_TECNICA!,
);

console.log(cufe);                  // hash SHA-384 de 96 caracteres
console.log(cadena);                // cadena exacta que se hasheó (para depurar)
console.log(urlConsultaDIAN(cufe)); // URL para el código QR
```

¿La DIAN rechaza tu CUFE? Compara `cadena` con la que esperas. El 90 % de los errores son decimales, la zona horaria de la hora o el NIT con DV.

### CUDE de notas crédito y débito

```ts
import { calcularCUDE } from "facturacion-dian";

const { cufe: cude } = calcularCUDE(datosNota, process.env.DIAN_PIN_SOFTWARE!);
```

## API

| Función | Qué hace |
|---|---|
| `calcularDV(nit)` | Dígito de verificación (módulo 11, pesos DIAN) |
| `validarNIT(nit, dv?)` | Valida `"900123456-7"`, `"900.123.456-7"` o NIT + DV por separado |
| `formatearNIT(nit, { conDV })` | `"900.123.456-7"` |
| `limpiarNIT(nit)` | Quita puntos, espacios y guiones |
| `calcularCUFE(datos, claveTecnica)` | CUFE SHA-384 + cadena fuente |
| `calcularCUDE(datos, pinSoftware)` | CUDE para notas crédito/débito |
| `formatearValor(n)` | `"1500000.00"` |
| `formatearFecha(f)` / `formatearHora(h)` | `"2026-12-05"` / `"10:15:30-05:00"` |
| `enHoraColombia(date)` | Convierte un `Date` a fecha y hora de Colombia |
| `urlConsultaDIAN(cufe, ambiente)` | URL del portal de la DIAN para el QR |
| `CodigoImpuesto`, `TipoAmbiente`, `TipoDocumentoIdentidad` | Catálogos del anexo |

## Hoja de ruta

- [x] NIT y dígito de verificación
- [x] CUFE y CUDE (SHA-384)
- [x] URL de consulta para el QR
- [ ] CUDS (documento soporte) y CUNE (nómina electrónica)
- [ ] Generador de XML UBL 2.1 (factura, notas crédito y débito)
- [ ] Firma XAdES-EPES con certificado .p12
- [ ] Cliente SOAP para los servicios web de la DIAN (SendBillSync, GetStatus, GetNumberingRange)
- [ ] Catálogo de departamentos y municipios (DIVIPOLA)
- [ ] Representación gráfica en PDF
- [ ] Versión en Python

¿Quieres ayudar con alguno? Mira los [issues marcados `good first issue`](https://github.com/esteban8ruiz888-ship-it/facturacion-dian/labels/good%20first%20issue) y lee [CONTRIBUTING.md](CONTRIBUTING.md).

## Aviso importante

Esta librería **no es oficial** ni está afiliada a la DIAN. Implementa lo descrito en el Anexo Técnico de Factura Electrónica de Venta vigente. Antes de salir a producción, valida tus documentos en el ambiente de habilitación de la DIAN. Si encuentras una diferencia con el anexo, abre un issue y citas la sección.

Nunca subas tu clave técnica, tu PIN de software ni tu certificado al repositorio. Usa variables de entorno.

## Contribuir

Las contribuciones son bienvenidas, sobre todo si ya te peleaste con la DIAN. Lee [CONTRIBUTING.md](CONTRIBUTING.md).

## Licencia

[MIT](LICENSE) © Juan Esteban Ruiz Calderón
