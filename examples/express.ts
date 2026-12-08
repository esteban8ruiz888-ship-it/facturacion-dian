/**
 * Ejemplo: endpoint que valida un NIT y calcula el CUFE de una factura.
 * Ejecuta: npm i express && npx tsx examples/express.ts
 */
import express from "express";
import { calcularCUFE, urlConsultaDIAN, validarNIT, TipoAmbiente } from "facturacion-dian";

const app = express();
app.use(express.json());

app.get("/nit/:nit", (req, res) => {
  res.json({ nit: req.params.nit, valido: validarNIT(req.params.nit) });
});

app.post("/cufe", (req, res) => {
  try {
    const { cufe, cadena } = calcularCUFE(
      { ...req.body, ambiente: TipoAmbiente.PRUEBAS },
      process.env.DIAN_CLAVE_TECNICA ?? "",
    );
    res.json({ cufe, cadena, qr: urlConsultaDIAN(cufe) });
  } catch (error) {
    res.status(400).json({ error: (error as Error).message });
  }
});

app.listen(3000, () => console.log("http://localhost:3000"));
