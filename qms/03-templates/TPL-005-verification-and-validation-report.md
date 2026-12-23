# TPL-005 Verification & Validation Report: CorvixIQ [version]

| Report ID | VVR-[ ] | Build / commit | [ ] | Rule set | [ ] | Evidence snapshots | [manifest link] |
|---|---|---|---|---|---|---|---|

## 1. Verification summary
| Suite | Tests | Pass | Fail | Waived (justification) | Evidence |
|---|---|---|---|---|---|
| Unit | | | | | CI run [ ] |
| Integration | | | | | |
| System | | | | | |
| CRS rule tests | | | | | |
| Golden regression set (n = [ ]) | | | | Differences approved by the Clinical Lead: [list] | |
| Security (SAST/SCA/DAST) | | | | | |

## 2. Analytical validation: germline classification
**Truth set:** [n] variants from ClinGen Expert Panel and ClinVar ≥3★ assertions, frozen on [date]. Variants used in rule development are excluded, or reported as a separate subset. Composition by gene, consequence type and class: [table].

| Metric | Result | 95% CI | Acceptance criterion | Pass? |
|---|---|---|---|---|
| Five-tier exact concordance | | | ≥ [ ]% | |
| Three-tier concordance (P/LP · VUS · B/LB) | | | ≥ [ ]% | |
| Clinically significant discordance (P/LP ↔ B/LB) | | | 0 unexplained | |
| P/LP sensitivity (truth P/LP called P/LP) | | | ≥ [ ]% | |
| P/LP false-positive rate (truth B/LB called P/LP) | | | ≤ [ ]% | |

Discordance review: one row per discordant variant, with root cause and disposition.

## 3. Analytical validation: somatic tiering (AMP/ASCO/CAP)
[Truth set, tier concordance between Tier I/II and III/IV, discordance review]

## 4. Analytical validation: Decode (if in scope)
GIAB samples HG001–HG007 inside the high-confidence regions; comparison with `hap.py`/`vcfeval` (validated per SOP-011 §8).

| Sample | Variant type | Recall | Precision | F1 | Acceptance |
|---|---|---|---|---|---|
| | SNV | | | | ≥ [99.5]% / ≥ [99.5]% |
| | Indel ≤ 50 bp | | | | ≥ [ ]% |
Also report: stratified difficult regions; repeatability and reproducibility (replicates, runs).

## 5. Usability (summative)
Participants: [n per user group]. Critical tasks, use errors, and how serious each use error is. Conclusion.

## 6. Reports and Expert evaluation
[Fidelity audit of n reports; Expert Q&A test set results]

## 7. Conclusion
☐ All acceptance criteria met · ☐ Deviations justified · Approvals: Clinical Lead ____ · Head of Eng ____ · QM ____
