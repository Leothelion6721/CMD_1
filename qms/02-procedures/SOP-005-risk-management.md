# SOP-005 Risk Management

| Doc ID | SOP-005 | Revision | A (Draft) |
|---|---|---|---|
| Owner | Quality Manager | Approvers | Quality Manager; Clinical/Scientific Lead; Head of Engineering |
| ISO 13485 | 4.1.2, 7.1, 7.3.3, 7.4.1, 8.2.1 | Standards | ISO 14971:2019, ISO/TR 24971, AAMI TIR57 / SW96, IEC 80001-1 (informative) |

## 1. Purpose
This procedure defines how risk is managed for CorvixIQ across its whole lifecycle, as ISO 14971:2019 requires. It also covers security risk, which is assessed in parallel and connected to safety risk, and risk-based decisions in QMS processes.

## 2. Risk Management File
Each product has a **Risk Management File (RMF)**, started from TPL-003, with these parts:
1. Risk Management Plan
2. Hazard analysis: hazards → sequence of events → hazardous situation → harm
3. Risk evaluation and risk control records
4. Evaluation of overall residual risk and the benefit-risk analysis
5. Risk Management Report (before each release)
6. Production and post-production information (SOP-008), reviewed at least once a year

## 3. Risk acceptability policy (approved by top management)

**Severity (S)**

| Level | Definition (patient-harm focus) |
|---|---|
| S5 Catastrophic | Death, or permanent serious injury. Example: a missed pathogenic BRCA1 variant leads to no risk-reducing intervention and a cancer goes undetected |
| S4 Critical | Serious injury, or unnecessary irreversible intervention. Example: a VUS reported as pathogenic leads to prophylactic surgery |
| S3 Serious | Wrong treatment selection that can be reversed, or a significant delay in care. Includes a privacy breach with significant harm |
| S2 Minor | Temporary inconvenience. Extra testing or delay without lasting harm |
| S1 Negligible | No clinical effect |

**Probability of harm (P)**. P is the combined probability of the hazardous situation occurring **and** harm following. Harm requires the error to get past the qualified reviewer's check.

| Level | Qualitative | Indicative rate (per analysis report) |
|---|---|---|
| P5 Frequent | Expected often | > 10⁻² |
| P4 Probable | Will occur several times | 10⁻³ – 10⁻² |
| P3 Occasional | Could occur | 10⁻⁴ – 10⁻³ |
| P2 Remote | Unlikely | 10⁻⁶ – 10⁻⁴ |
| P1 Improbable | Very unlikely | < 10⁻⁶ |

**Risk matrix**. **U** = unacceptable: reduce as far as possible. **R** = review: reduce where practicable, and accept only if the benefit-risk analysis is favorable. **A** = acceptable.

| P \ S | S1 | S2 | S3 | S4 | S5 |
|---|---|---|---|---|---|
| P5 | R | U | U | U | U |
| P4 | A | R | U | U | U |
| P3 | A | R | R | U | U |
| P2 | A | A | R | R | U |
| P1 | A | A | A | R | R |

**Software probability rule (IEC 62304 / ISO/TR 24971):** a software failure's probability cannot be estimated with confidence. So the probability that the *software failure* occurs is taken as **1**. P is estimated only from the steps after the failure (detection by the reviewer, detection by other clinical context), and only where that is justified.

Risks are reduced **as far as possible** (ISO 14971:2019 §7.1). Risk controls are applied in this order:
1. inherently safe design, e.g. deterministic rules, mandatory reference-build selection, hard blocks;
2. protective measures, e.g. warnings, confidence flags, required review checkpoints;
3. information for safety, e.g. IFU and limitation statements.

## 4. Process

| Step | Activity | When |
|---|---|---|
| 1 | Define intended use, reasonably foreseeable misuse, and characteristics related to safety (ISO/TR 24971 Annex A questions) | SDP / new feature |
| 2 | Identify hazards and hazardous situations, using the seeded list in TPL-003 plus: FMEA of software items, use-related risk analysis (IEC 62366-1), and a security threat model (§6) | Requirements phase; every significant change |
| 3 | Estimate and evaluate risk | Same |
| 4 | Define risk controls, which become **RC-xxx requirements** in TPL-002 | Same |
| 5 | Verify each control is implemented and effective, traced in TPL-004 | Verification |
| 6 | Check whether the controls introduce new risks | Same |
| 7 | Evaluate overall residual risk and benefit-risk | Pre-release review |
| 8 | Risk Management Report, approved by the QM, the Clinical/Scientific Lead and the Head of Engineering | Each major or minor release |
| 9 | Post-market review: complaints, ClinVar reclassifications, incidents, literature | Ongoing; formal review at least once a year |

## 5. Genomics-specific hazards that must always be considered
The RMF must address at least the following. The seeded analysis is in TPL-003:
- **False negative:** a pathogenic variant is missed, filtered out or classified too low. Causes: allele frequency misapplied, VCEP specification ignored, PVS1 misapplied, splice impact missed, poor coverage not flagged.
- **False positive:** a benign variant or VUS is classified too high.
- Wrong **reference genome build**, or a liftover error.
- **Transcript** ambiguity, a non-MANE transcript, or wrong HGVS nomenclature.
- **Stale or wrong evidence:** an outdated ClinVar snapshot, a corrupted ingest, or a breaking schema change in an upstream source.
- **Sample or patient mix-up** in Spectrum batch processing or Reports.
- **Automation bias:** the reviewer accepts the automated classification without checking the criteria that need specialist input.
- **Generative AI errors** (Expert and Reports, if used): hallucinated citations, fabricated evidence, PHI leakage.
- **Germline/somatic confusion:** the wrong guideline framework is applied.
- **Loss of availability** during a time-critical case, e.g. a prenatal or NICU case.
- **Data integrity or confidentiality compromise.** See §6.
- Differences between the **Local installation** and the cloud version, such as an unpatched version or a different environment.

## 6. Cybersecurity risk (FDA §524B, AAMI SW96)
- A **threat model** (STRIDE or similar) covers the cloud architecture and the Local deployment. It is updated whenever the architecture changes.
- Security risk is assessed for **exploitability**, not probability, using CVSS v3.1/v4 or a similar method. A security risk that can lead to patient harm (e.g., data tampering that changes a classification) is **transferred into the safety risk analysis**.
- Outputs: security risk controls (RC-SEC-xxx), the SBOM, a vulnerability management plan (SOP-011 §6), and security testing (SAST, DAST, an annual third-party penetration test).
- HIPAA Security Rule risk analysis (§164.308(a)(1)) can use the same threat model. Its focus is confidentiality.

## 7. Risk in QMS processes (§4.1.2)
A risk-based approach is used in non-product processes. Examples: the depth of supplier evaluation (SOP-006), the validation effort for QMS software (SOP-011), CAPA priority (SOP-009), and the audit schedule (SOP-010). Each SOP gives its own risk rules. No separate process FMEA is required.

## 8. Records
The RMF (TPL-003) for each product; Risk Management Reports; the threat model; the HIPAA risk analysis.
