# TPL-004 Traceability Matrix: CorvixIQ [version]

Generate this automatically where possible: tag tests with requirement IDs, e.g. `@covers SRS-003`, and export from CI. Check it at the pre-release design review.

| User need | Requirement | Hazard / RC | Design element | Verification (test ID / result) | Validation | Status |
|---|---|---|---|---|---|---|
| UN-001 | SRS-001 | H-04 / RC-10 | `ui/analysis-setup` | T-INT-0012 ✅ | VAL-USAB-03 ✅ | Closed |
| UN-001 | SRS-002 | H-04 / RC-11 | `ingest/vcf_validator` | T-UNIT-0101..0108 ✅ | — | Closed |
| UN-002 | SRS-003 | H-09 / RC-03, RC-23 | `engine/explain` | T-SYS-0040 ✅ | VAL-USAB-01 ✅ | Closed |
| | | | | | | |

**Completeness checks before release:**
- ☐ Every UN is traced to ≥1 SRS and to validation.
- ☐ Every SRS is traced to ≥1 passing verification.
- ☐ Every RC is traced to an SRS and verified (implemented **and** effective).
- ☐ No orphan tests or requirements, or each is justified.
