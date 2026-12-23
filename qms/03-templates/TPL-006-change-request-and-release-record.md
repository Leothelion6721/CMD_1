# TPL-006 Change Request & Release Record

## Part A: Change impact assessment (paste into the PR template or epic for Significant changes)
| Question | Y/N | Notes |
|---|---|---|
| Changes intended use, indications or claims? | | → SOP-012, regulatory review |
| Affects a class B or C item? | | |
| Changes CRS / classification logic / thresholds? | | → Clinical Lead approval; golden-set update |
| Changes evidence sources or versions? | | → SOP-006 §5 |
| Affects an existing risk control or adds a hazard? | | → RMF update |
| Changes labeling, IFU or UI warnings? | | → labeling inspection |
| Security-relevant (auth, crypto, data flows, new SOUP)? | | → Security Lead; threat model |
| For a cleared device: could it require a new 510(k)? Is it covered by a PCCP? | | → QM decision recorded |
| Do customers on older versions or Local installations need notification? | | |
| **Change category:** ☐ Minor ☐ Significant ☐ Regulatory-impacting | | |

## Part B: Release Record (device history record equivalent)
| Field | Value |
|---|---|
| Product / version | CorvixIQ [x.y.z] / data release [data-YYYY.MM] |
| Release type | ☐ Major ☐ Minor ☐ Patch ☐ Data ☐ Emergency hotfix |
| UDI (DI + PI) | [if applicable] |
| Git tag / commit | |
| Build ID; artifact digests (sha256) | |
| SBOM link | |
| Rule-set version / evidence manifest | |
| Changes included (tickets) | |

**Checklist**
- ☐ All CI verification passed (link). Golden-set differences: none / approved by the Clinical Lead [link]
- ☐ V&V report (TPL-005) complete, if required for this release type
- ☐ Traceability complete (TPL-004)
- ☐ RMF updated; Risk Management Report signed
- ☐ Known anomalies listed and risk-assessed: [list]
- ☐ Security: no unresolved critical or high findings, or exception approved [ ]
- ☐ **Labeling inspection (QMSR §820.45):** version, UDI, intended use, limitations, IFU revision, release notes checked by ____ (not the author) on ____
- ☐ Pre-release design review held (major and minor releases): [link]
- ☐ Design transfer: runbooks updated, support trained
- ☐ Customer communications prepared (Local installations, release notes, validation support package)
- ☐ Post-deployment smoke and canary tests passed (filled in after deployment)

**Approval: "Approved for release"**
| Role | Name | Signature (PR approval / e-sig) | Date |
|---|---|---|---|
| Head of Engineering | | | |
| Quality Manager | | | |
| Clinical/Scientific Lead (if classification or evidence changed) | | | |
