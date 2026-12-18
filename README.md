<p align="center"><img src="docs/cover.svg" alt="Source Integrity Review project banner" width="1080"></p>

<p align="center">
 <a href="#quick-start">Quick start</a> · <a href="docs/example-report.md">Example report</a> · <a href="#tests">Tests</a> · <a href="LICENSE">MIT license</a>
</p>

# Source Integrity Review

**Trace visible wording overlap to a supplied source.** Compare four-word phrases in a draft against texts you provide. Review matching excerpts directly, and use optional Crossref search to look up bibliographic metadata by keyword.

> **At a glance:** Research workflow · Node.js 22+ · zero npm dependencies · local browser UI, JSON API and CLI.

## Quick start

Use **Code → Download ZIP** and extract the project, or clone it:

```bash
git clone https://github.com/Madi007234/source-integrity-review.git
cd source-integrity-review
npm start
```

Open **http://127.0.0.1:3096**, choose **Load sample**, and select **Run workflow**. On Windows, you can also double-click `START-WINDOWS.cmd`. No `npm install` is required.

Paste a draft plus the text sources you want to compare. Crossref search is separate and opt-in.

```bash
npm run cli -- examples/input.json
```

## What the output looks like

The bundled example distinguishes one overlapping source from an unrelated source. Open the [report walkthrough](docs/example-report.md) or compare the [sample input](examples/input.json) and [raw output](examples/report.json). From the browser, **Export JSON** saves the current result.

## Optional local AI explanation

The base report is deterministic and does not use a model. For a separate explanation, run Ollama locally, set `ATLAS_OLLAMA_MODEL` to a model you already installed, and restart the app. Then select **Explain with local Ollama** after running a report. The explanation is separate from the findings; verify suggestions before relying on them.

**Crossref.** The separate search box sends only the search terms you type to Crossref. Paste the passages you have permission to compare into the Sources field; Crossref never receives the draft through this workflow.

## Boundaries and data

Overlap is not a plagiarism verdict, authorship inference, or proof of source use. Crossref returns bibliographic metadata, not full text. Draft text stays local by default. The Node server listens only on loopback. Reports are not automatically uploaded; labeled optional connectors are the exception and use only the inputs noted in the interface.

## Tests

```bash
npm test
npm run test:coverage
```

Tests cover the bundled report, invalid input, the CLI, browser assets, and the local API. Integration tests for optional providers use mocked responses; no credentials or outbound provider action are required. GitHub Actions runs on Windows and Linux with Node.js 22 and 24.

| Path | Purpose |
|:--|:--|
| `src/agents/sources.js` | Deterministic analysis engine |
| `src/server.js`, `static/` | Loopback-only web workbench |
| `src/cli.js` | Scriptable JSON report |
| `examples/` | Reproducible input and output |
| `tests/` | Workflow tests and integration checks |

[MIT license](LICENSE)
