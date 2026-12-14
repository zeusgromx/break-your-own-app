# Contributing

Start with a small failure that another developer can reproduce on localhost. A good issue explains the user action, browser signal and expected result. Include only synthetic data.

1. Fork and clone this repository. Use Node.js 22.15+ and Chrome or Edge.
2. Run `npm test` for the unit suite. Run the full browser suite with `BYOA_E2E=1 npm test` on macOS/Linux or `$env:BYOA_E2E='1'; npm test` in PowerShell.
3. For new checks, provide a broken example and a fixed one. Assert that simulated writes never reach the fixture.
4. For translations, edit `docs/languages.js` and the matching quick start. Review mobile layout at 375 px and Arabic right-to-left text.
5. Open a focused pull request. Describe what you tested. Keep screenshots free of personal data.

## Where to look

| Path | Responsibility |
| --- | --- |
| `src/browser.js` | Ephemeral Chromium profiles and protocol messages |
| `src/checks.js` | Request interception and assertions |
| `src/fixture.js` | Deterministic profile form |
| `src/report.js` | HTML and JSON output |
| `docs/` | Static, client-side lab and quick starts |

Please do not add tracking scripts, remote test targets, secrets, generated reports or mandatory cloud services.
