# Cómo contribuir

¡Gracias por querer ayudar! Esta librería existe para que ningún dev en Colombia tenga que volver a pelear solo con el Anexo Técnico de la DIAN.

## Primeros pasos

1. Busca un issue con la etiqueta [`good first issue`](../../labels/good%20first%20issue) o [`help wanted`](../../labels/help%20wanted).
2. Comenta en el issue que lo vas a tomar, para que nadie duplique el trabajo.
3. Haz fork, crea una rama (`git checkout -b feat/cuds`) y trabaja.

Para desarrollar necesitas Node.js 22 o superior (lo piden vitest y tsup). La librería publicada sigue funcionando con Node.js 18 o superior, y la CI lo comprueba.

```bash
git clone https://github.com/<tu-usuario>/facturacion-dian.git
cd facturacion-dian
npm install
npm test          # pruebas
npm run typecheck # tipos
npm run build     # compila a dist/
```

## Reglas de la casa

- **Toda regla de la DIAN debe citar su fuente.** En el PR indica la versión del Anexo Técnico, la sección y, si se puede, la página. Los blogs no cuentan como fuente.
- **Toda función nueva lleva pruebas.** Si el anexo trae un ejemplo resuelto, úsalo como vector de prueba.
- **Cero dependencias en tiempo de ejecución**, salvo que se discuta antes en un issue (por ejemplo, para la firma XAdES).
- **Nombres en español**, igual que la documentación de la DIAN. Comentarios y JSDoc también en español.
- **Nunca** subas claves técnicas, PINs ni certificados reales, ni siquiera en las pruebas.

## Commits y PRs

- Usa mensajes tipo [Conventional Commits](https://www.conventionalcommits.org/es/): `feat: calcular CUDS`, `fix: redondeo en formatearValor`, `docs: ejemplo con Express`.
- Un PR por tema. Los PRs pequeños se revisan más rápido.
- Explica el *por qué* en la descripción y enlaza el issue (`Cierra #12`).

## ¿No programas en TypeScript?

También sirven mucho:
- Reportar casos en los que la DIAN rechazó un documento y qué lo causó.
- Mejorar la documentación y los ejemplos.
- Traducir al inglés.
- Probar la librería en tu proyecto y contar cómo te fue.

## Código de conducta

Sé respetuoso. Aquí aprendemos juntos; nadie nació sabiendo de UBL 2.1. Lee el [Código de Conducta](CODE_OF_CONDUCT.md).
