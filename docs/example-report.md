# Source Integrity Review: sample analysis

**Input:** [sample fixture](../examples/input.json) · **Raw result:** [JSON report](../examples/report.json)

## Source overlap

| Metric | Result |
|:--|--:|
| Sources | 2 |
| Matches | 1 |
| Words per match | 4 |

## Findings

| Source | Status | Unique draft phrases shared |
|:--|:--|--:|
| Reference A (sample) | Review | 7 (43.75%) |
| Reference B (sample) | No match | 0 (0%) |

### How to read a match

Here is the first phrase the tool found in both texts: “revocability matters when biometric.”

- **Draft, word 1:** “Revocability matters when biometric templates leak. A new…”
- **Reference A, word 11:** “…issued after an incident. Revocability matters when biometric templates leak…”

> This compares only supplied texts. Similarity is not a plagiarism finding or an AI-authorship score.
