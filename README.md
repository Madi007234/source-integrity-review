# Source Integrity Review

Paste your draft and the source texts you want to compare. The tool finds shared phrases and shows them in context, so you can check whether a passage needs quotation marks or a citation. It cannot tell you whether the overlap is plagiarism.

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

## Example report

Reference A shares seven phrases with the sample draft at the default four-word setting. Reference B shares none. See the [sample report](docs/example-report.md), [input](examples/input.json) and [JSON output](examples/report.json). Use **Export JSON** to save your own result.

### Tune the comparison and inspect evidence

- Set **Words per match** to any whole number from **3 to 12**. Leave it blank for the original default, **4**. For CLI or JSON input, set `"matchLength": 6` to try a six-word window.
- Open **Compare matching contexts** for a source to see up to three distinct phrases with paired draft/source excerpts. Word numbers are 1-based positions in each input, and the report uses a representative first occurrence for repeated phrases.
- The percentage is the fraction of unique draft phrases that also appear in one supplied source. Short windows surface more common language, while long windows can miss shorter matches. A zero score applies only to the supplied texts and chosen length.

## Optional local AI explanation

The report works without an AI model. If Ollama is already running on your computer, set `ATLAS_OLLAMA_MODEL` to the name of an installed model and restart the app. Run a report, then click **Explain with local Ollama**. Check the explanation against the report before using it.

**Crossref.** The separate search box sends only the search terms you type to Crossref. Paste the passages you have permission to compare into the Sources field. Crossref never receives the draft through this workflow.

## Boundaries and data

Overlap is not a plagiarism verdict, authorship inference, or proof of source use. Crossref returns bibliographic metadata, not full text. Draft text stays local by default. The Node server listens only on loopback. Reports are not automatically uploaded. Labeled optional connectors are the exception and use only the inputs noted in the interface.

## Tests

```bash
npm test
npm run test:coverage
```

Run just the regression tests to check match length limits, evidence positions, and the local CLI and API.

```bash
node --test tests/regression.test.js
```

The tests check the sample output, invalid input, the CLI and the local server. They use simulated provider responses, so they do not need API credentials. GitHub Actions runs them on Windows and Linux with Node.js 22 and 24.

| Path | Purpose |
|:--|:--|
| `src/agents/sources.js` | Deterministic analysis engine |
| `src/server.js`, `static/` | Loopback-only web workbench |
| `src/cli.js` | Scriptable JSON report |
| `examples/` | Reproducible input and output |
| `tests/` | Workflow tests and integration checks |

[MIT license](LICENSE)
