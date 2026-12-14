[![Break Your Own App — a split keyboard key](docs/assets/cover.jpg)](https://zeusgromx.github.io/break-your-own-app/?lang=en)

# Break Your Own App

**Your form says “Saved”. The server returned 500.** Catch false success messages, duplicate requests and layout regressions in a real browser before you ship.

[![Browser checks](https://github.com/zeusgromx/break-your-own-app/actions/workflows/test.yml/badge.svg)](https://github.com/zeusgromx/break-your-own-app/actions/workflows/test.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-23272d)](LICENSE)
[![Node 22.15+](https://img.shields.io/badge/Node.js-22.15%2B-25724d)](package.json)

**[Try the interactive lab ↗](https://zeusgromx.github.io/break-your-own-app/?lang=en)** · [Test your app](#test-your-app) · [How it works](#how-it-works) · [Contribute](CONTRIBUTING.md)

English · [Türkçe](docs/tr.md) · [Deutsch](docs/de.md) · [Español](docs/es.md) · [Français](docs/fr.md) · [Português](docs/pt.md) · [Русский](docs/ru.md) · [日本語](docs/ja.md) · [简体中文](docs/zh.md) · [العربية](docs/ar.md)

## See the bug in 30 seconds

Choose **Double click** in the [online lab](https://zeusgromx.github.io/break-your-own-app/?lang=en#double). Both forms show a green checkmark. Only one creates a single record. The lab simulates the server in memory, so you can experiment without installing anything.

[![Demo outcomes for HTTP 500, offline and double click, before and after fixing the profile form](docs/assets/result.svg)](https://zeusgromx.github.io/break-your-own-app/?lang=en#double)

The CLI runs the same three experiments against an actual page in a fresh Chromium profile. It also inspects five page signals. **Zero npm dependencies. No account, API key or hosted runner required.**

## Quick start

Use Node.js 22.15 or newer and a locally installed Chrome, Chromium or Edge. Set `CHROME_PATH` to the browser executable if automatic detection fails.

```sh
git clone https://github.com/zeusgromx/break-your-own-app.git
cd break-your-own-app
node src/cli.js --demo
```

The broken example deliberately exits with **1**. Look for three findings. Then verify the fix.

```sh
node src/cli.js --demo --fixed
```

The fixed example should pass all eight checks and exit with **0**. To run the static lab locally, use `npm run lab` and open [127.0.0.1:4173](http://127.0.0.1:4173).

## Test your app

Start your own test server. This example uses port 3000.

```sh
node src/cli.js http://localhost:3000
```

| Default check | What triggers a finding |
| --- | --- |
| Desktop layout | Document scroll width exceeds 1366 CSS pixels |
| Mobile layout | Document scroll width exceeds 375 CSS pixels |
| Images | A completed image with a source has zero natural width |
| Button names | A rendered button lacks common text or label signals |
| Page errors | An uncaught exception occurs during the desktop sample |

### Add a form flow

Copy [example.json](example.json) and adapt the selectors and request path to your local page. Use a success indicator that is hidden or absent initially and visible only after a successful save.

```json
{
  "button": "#save",
  "endpoint": "/api/profile",
  "success": "#saved",
  "fill": { "#name": "Ada" }
}
```

```sh
node src/cli.js http://localhost:3000 --flow example.json --lang en
```

| Experiment | Mock response | Finding |
| --- | --- | --- |
| [Server error](https://zeusgromx.github.io/break-your-own-app/?lang=en#rejected) | HTTP 500 | Success indicator is visible |
| [Offline](https://zeusgromx.github.io/break-your-own-app/?lang=en#offline) | Connection failure on the matched request | Success indicator is visible |
| [Double click](https://zeusgromx.github.io/break-your-own-app/?lang=en#double) | HTTP 201 after 300 ms | More than one matching request |

A missing request is **skipped** and gives a nonzero exit code. Check the endpoint, required fields and client-side validation. Match the request path without query parameters. Use a single-page form with a same-origin `POST`, `PUT` or `PATCH` request.

## Read a report

Each run prints a path to **byoa-reports/run-…/index.html**. Open it locally, click a check name to see its screenshot, or read `report.json` in CI. Screenshots may contain private data. Keep this directory out of version control.

| Exit | Meaning |
| --- | --- |
| `0` | All executed checks passed |
| `1` | At least one finding or skipped check |
| `2` | Invalid input, browser error or incomplete run |

Use `--lang` with `en`, `tr`, `de`, `es`, `fr`, `pt`, `ru`, `ja`, `zh` or `ar` for localized report labels and recommendations. CLI flags, diagnostic fields and setup errors use English.

## How it works

The [runner](src/browser.js) starts an isolated browser profile through the Chrome DevTools Protocol. Each case gets a clean context. The [checks](src/checks.js) intercept page HTTP traffic, allow same-origin GET and HEAD, mock the configured write and block other intercepted requests. The report includes a blocked-request count. Third-party assets and cross-origin APIs may therefore behave differently.

**Use a disposable development environment with synthetic data.** Only loopback targets are accepted. This tool cannot isolate every browser channel or prevent side effects from GET requests. [Read the safety notes](SECURITY.md).

The checks sample a moment in time. The flow uses two programmatic clicks for the duplicate test and checks the result after one second. A write count measures requests, not database records. A brief toast, late response or custom component can escape detection. Mobile checks use viewport width only. Button checks are heuristics. Review screenshots before drawing conclusions.

## Help improve the lab

Have a reproducible UI failure? [Suggest a scenario](https://github.com/zeusgromx/break-your-own-app/issues/new?template=scenario.yml) with a small example and the condition that proves it is fixed. [Contributing guide](CONTRIBUTING.md) · [MIT license](LICENSE) · [Launch artwork](docs/assets/double-click.jpg)
