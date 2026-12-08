# facturacion-dian

**Open source utilities for Colombian electronic invoicing (DIAN).**
CUFE, CUDE, NIT check digit and the formats required by DIAN's Technical Annex. TypeScript, zero dependencies, fully tested.

> 🇨🇴 [Versión en español](README.md)

Every developer integrating Colombian e-invoicing ends up copying the same snippets from blog posts or DIAN PDFs and debugging them through rejected documents. This library aims to be the shared, tested, community-maintained foundation.

## Install

```bash
npm install facturacion-dian
```

Node.js 18+. ESM and CommonJS.

## Quick start

```ts
import { calcularDV, validarNIT, calcularCUFE, urlConsultaDIAN } from "facturacion-dian";

calcularDV("800197268");     // 4  (check digit)
validarNIT("800.197.268-4"); // true

const { cufe, cadena } = calcularCUFE(
  {
    numeroFactura: "SETP990000002",
    fecha: "2026-12-05",
    hora: "10:15:30",
    valorBruto: 1500000,
    iva: 285000,
    valorTotal: 1785000,
    nitEmisor: "900123456",
    numeroAdquirente: "800199436",
  },
  process.env.DIAN_CLAVE_TECNICA!,
);

urlConsultaDIAN(cufe); // DIAN lookup URL for the invoice QR code
```

`cadena` is the exact string that was hashed, so you can debug a DIAN rejection by comparing it with what you expect.

The API uses Spanish names on purpose: they match the vocabulary of DIAN's documentation, which is what Colombian developers read every day.

## Roadmap

CUDS and CUNE, UBL 2.1 XML builder, XAdES-EPES signing, a SOAP client for DIAN web services, the DIVIPOLA catalog, PDF rendering and a Python port. See [CONTRIBUTING.md](CONTRIBUTING.md) and the `good first issue` label.

## Disclaimer

Not official and not affiliated with DIAN. Always validate in DIAN's testing environment before going to production.

## License

[MIT](LICENSE) © Juan Esteban Ruiz Calderón
