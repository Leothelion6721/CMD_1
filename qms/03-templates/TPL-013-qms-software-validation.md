# TPL-013 QMS / Production Software Validation (Computer Software Assurance)

## 1. Software tool inventory
| Tool | Version / config ref | Intended use in QMS / production | Part 11 records? | Process risk (High / Not high) | Validation record | Revalidation trigger |
|---|---|---|---|---|---|---|
| [GitHub/GitLab] | | Source control, PR approvals (e-signatures), branch protection | Yes | **High** (gates release) | VAL-001 | Changes to branch protection / CODEOWNERS |
| [CI system] | | Build, test, gating, SBOM | Yes | **High** | VAL-002 | Pipeline change to gating jobs |
| Golden-set regression harness | | Detects classification changes | Yes | **High** | VAL-003 | Code change to the harness |
| Evidence ingestion QC | | Incoming verification | Yes | **High** | VAL-004 | |
| `hap.py` / `vcfeval` | | Decode analytical validation | Yes | **High** | VAL-005 | Version change |
| [Issue tracker] | | NC/CAPA/complaints/design items | Yes | Not high | VAL-006 | Workflow change |
| [Ticket system] | | Support, complaint intake | Yes | Not high | VAL-007 | |
| [LMS / HR] | | Training records | Yes | Not high | VAL-008 | |

## 2. Validation record (one per tool)
| Field | Value |
|---|---|
| Record ID / tool / version | |
| Intended use (the specific features relied on) | |
| Risk assessment rationale | |
| Assurance activities: ☐ scripted ☐ unscripted ☐ vendor assurance + configuration record | |
| Tests (for High risk, include negative tests). Example for Git host: (1) a PR without 2 non-author approvals cannot merge to `main`; (2) a force-push to `main` is rejected; (3) the approval record shows name, timestamp and approval state; (4) the CODEOWNERS path requires the named owner | |
| Results and evidence (screenshots, logs) | |
| Deviations | |
| Conclusion: ☐ Fit for intended use | |
| Approved by (QM) / date | |
