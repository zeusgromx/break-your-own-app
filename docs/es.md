[![Break Your Own App](assets/cover.jpg)](https://zeusgromx.github.io/break-your-own-app/?lang=es)

# Inicio rápido

El formulario confirma el guardado aunque el servidor devuelve un error. Detecta mensajes falsos, solicitudes duplicadas y desbordamientos en móviles.

**[Abrir el laboratorio ↗](https://zeusgromx.github.io/break-your-own-app/?lang=es)** · [English](../README.md)

Necesitas Node.js 22.15 o superior y Chrome, Chromium o Edge. No hacen falta paquetes adicionales.

```sh
git clone https://github.com/zeusgromx/break-your-own-app.git
cd break-your-own-app
node src/cli.js --demo --lang es
```

El primer ejemplo muestra tres fallos intencionados y termina con código 1. La versión corregida debe superar las ocho pruebas.

```sh
node src/cli.js --demo --fixed --lang es
```

## Prueba tu aplicación

El primer comando realiza cinco comprobaciones. Adapta los selectores CSS y la ruta de la solicitud en [example.json](../example.json) para probar un error del servidor, una desconexión y un doble clic.

```sh
node src/cli.js http://localhost:3000 --lang es
node src/cli.js http://localhost:3000 --flow example.json --lang es
```

Usa un entorno local y datos ficticios. El HTML, el JSON y las capturas se guardan en `byoa-reports`. Mantén las capturas en privado.

[CLI](../README.md#how-it-works) · [MIT](../LICENSE)
