[![Break Your Own App](assets/cover.jpg)](https://zeusgromx.github.io/break-your-own-app/?lang=de)

# Schnellstart

Das Formular meldet Erfolg, obwohl der Server einen Fehler liefert. Finde falsche Bestätigungen, doppelte Anfragen und Layoutfehler vor der Veröffentlichung.

**[Interaktives Labor öffnen ↗](https://zeusgromx.github.io/break-your-own-app/?lang=de)** · [English](../README.md)

Du brauchst Node.js ab 22.15 und Chrome, Chromium oder Edge. Keine zusätzlichen npm-Pakete erforderlich.

```sh
git clone https://github.com/zeusgromx/break-your-own-app.git
cd break-your-own-app
node src/cli.js --demo --lang de
```

Das erste Beispiel meldet absichtlich drei Fehler und endet mit Code 1. Nach der Korrektur sollten alle acht Prüfungen bestehen.

```sh
node src/cli.js --demo --fixed --lang de
```

## Eigene App testen

Der erste Befehl prüft fünf Seiteneigenschaften. Passe CSS-Selektoren und Anfragepfad in [example.json](../example.json) an, um Serverfehler, Verbindungsabbrüche und Doppelklicks zu simulieren.

```sh
node src/cli.js http://localhost:3000 --lang de
node src/cli.js http://localhost:3000 --flow example.json --lang de
```

Verwende eine lokale Testumgebung und fiktive Daten. HTML, JSON und Screenshots landen in `byoa-reports`. Halte die Bilder privat.

[CLI](../README.md#how-it-works) · [MIT](../LICENSE)
