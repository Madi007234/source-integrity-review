<p align="center"><img src="docs/cover.svg" alt="Source Integrity Review project banner" width="1080"></p>

<p align="center">
 <a href="#quick-start">Quick start</a> · <a href="docs/example-report.md">Example report</a> · <a href="#tests">Tests</a> · <a href="LICENSE">MIT license</a>
</p>

# Source Integrity Review

**Trace visible wording overlap to a supplied source.** Compare four-word phrases in a draft against texts you provide. Review matching excerpts directly, and use optional Crossref search to look up bibliographic metadata by keyword.

> **At a glance:** Research workflow · Node.js 22+ · zero npm dependencies · local browser UI, JSON API and CLI.

## Quick start

### Windows: run the browser app

1. Install Node.js 22 or later and open a new PowerShell window. Check it with `node --version`.
2. In GitHub, choose **Code → Download ZIP**, extract the archive, and open the folder that contains `package.json`.
3. Double-click `START-WINDOWS.cmd`, or run `npm.cmd start` from PowerShell in that folder. The server prints its local address.
4. Open **http://127.0.0.1:3096**, click **Load sample**, then **Run workflow**. Use **Export JSON** to save the report.
5. Press **Ctrl+C** in the terminal to stop the server. No `npm install` or AI model is needed for a standard report.

> **По-русски:** распакуйте ZIP, откройте папку с `package.json`, запустите `START-WINDOWS.cmd` и откройте `http://127.0.0.1:3096`. Для примера нажмите **Load sample → Run workflow**.

### macOS / Linux: run from a terminal

```bash
git clone https://github.com/Madi007234/source-integrity-review.git
cd source-integrity-review
npm start
```

Open the same local address above. You can also extract the ZIP instead of using Git.

### CLI: run without a browser

```bash
node src/cli.js examples/input.json
```

The command prints JSON. Copy `examples/input.json` under a new name and edit that copy to run with your own input. If you prefer npm, `npm run cli -- examples/input.json` is equivalent. Windows PowerShell also accepts `npm.cmd run cli -- examples/input.json`.

### Troubleshooting

| Symptom | What to do |
|:--|:--|
| `node` is not recognized | Install Node.js 22+, reopen the terminal, then run `node --version`. |
| PowerShell blocks `npm.ps1` | Use `npm.cmd start`, `START-WINDOWS.cmd`, or `node src/server.js`. No policy change is needed. |
| Port 3096 is already in use | Close the earlier process, or set `$env:PORT='3105'` and run `npm.cmd start` in PowerShell and open `http://127.0.0.1:3105`. On macOS/Linux use `PORT=3105 npm start`. |
| CLI cannot find the input | Run from the directory with `package.json`, or pass the full input path in quotes. |

## What the output looks like

The bundled example distinguishes one overlapping source from an unrelated source. Open the [report walkthrough](docs/example-report.md) or compare the [sample input](examples/input.json) and [raw output](examples/report.json). From the browser, **Export JSON** saves the current result.

### Tune the comparison and inspect evidence

- Set **Words per match** to any whole number from **3 to 12**. Leave it blank for the original default, **4**. For CLI or JSON input, set `"matchLength": 6` to try a six-word window.
- Open **Compare matching contexts** for a source to see up to three distinct phrases with paired draft/source excerpts. Word numbers are 1-based positions in each input, and the report uses a representative first occurrence for repeated phrases.
- The percentage is the fraction of unique draft phrases that also appear in one supplied source. Short windows surface more common language, while long windows can miss shorter matches. A zero score applies only to the supplied texts and chosen length.

## Optional local AI explanation

The base report is deterministic and does not use a model. For a separate explanation, run Ollama locally, set `ATLAS_OLLAMA_MODEL` to a model you already installed, and restart the app. Then select **Explain with local Ollama** after running a report. The explanation is separate from the findings. Verify suggestions before relying on them.

**Crossref.** The separate search box sends only the search terms you type to Crossref. Paste the passages you have permission to compare into the Sources field. Crossref never receives the draft through this workflow.

## Boundaries and data

Overlap is not a plagiarism verdict, authorship inference, or proof of source use. Crossref returns bibliographic metadata, not full text. Draft text stays local by default. The Node server listens only on loopback. Reports are not automatically uploaded. Labeled optional connectors are the exception and use only the inputs noted in the interface.

## Tests

```bash
npm test
npm run test:coverage
```

Tests cover the bundled report, invalid input, the CLI, browser assets, and the local API. Integration tests for optional providers use mocked responses, so no credentials or outbound provider action are required. GitHub Actions runs on Windows and Linux with Node.js 22 and 24.

| Path | Purpose |
|:--|:--|
| `src/agents/sources.js` | Deterministic analysis engine |
| `src/server.js`, `static/` | Loopback-only web workbench |
| `src/cli.js` | Scriptable JSON report |
| `examples/` | Reproducible input and output |
| `tests/` | Workflow tests and integration checks |

[MIT license](LICENSE)
