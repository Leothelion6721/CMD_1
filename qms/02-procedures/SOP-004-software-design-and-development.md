# SOP-004 Software Design & Development

| Doc ID | SOP-004 | Revision | A (Draft) |
|---|---|---|---|
| Owner | Head of Engineering | Approvers | Head of Engineering; Quality Manager; Clinical/Scientific Lead |
| ISO 13485 | 4.2.3, 7.1, 7.3.1–7.3.10 | Standards | IEC 62304, IEC 82304-1, IEC 62366-1, AAMI TIR45 |

## 1. Purpose
This procedure defines the lifecycle used to design, develop, verify, validate and change CorvixIQ. It meets ISO 13485 §7.3 and IEC 62304. It is built for **agile, continuous delivery**: design controls are applied through the normal engineering workflow and do not need a separate set of paperwork.

## 2. Scope
All CorvixIQ software: application code, the classification rule engine, evidence-source ingestion pipelines, ML or LLM components (if any), infrastructure-as-code, and labeling and IFU content shown in the UI.

## 3. Lifecycle overview

```
 Plan ─▶ Requirements ─▶ Architecture/Design ─▶ Implement ─▶ Verify ─▶ Validate ─▶ Release (SOP-007)
  │          │                  │                    │            │          │
  └──── Risk management (SOP-005) runs through every stage, with traceability (TPL-004) ────┘
           Design reviews at: requirements baseline · pre-release
```

**Agile mapping (AAMI TIR45):** work is done in sprints. An **increment** is the product of one sprint or one feature epic. A **release** is a version shipped to customers. Design inputs, outputs and verification are recorded per increment in the issue tracker and the repository. Design review, validation and design transfer happen per **release**.

## 4. Software safety classification and rigor
Each software item is given an IEC 62304 safety class in the Software Development Plan (TPL-001). The **initial classification** below is based on SOP-005. Any lower class must be justified by risk controls **outside the software**.

| Software item | Proposed class | Rationale |
|---|---|---|
| Decode: alignment and variant calling | **C** (or B with justification) | A false-negative call means a pathogenic variant is never shown to the reviewer |
| Classification engine (ACMG/AMP, AMP/ASCO/CAP) | **B** | Misclassification could lead to serious injury through wrong clinical management. Mandatory review by a qualified professional is an external control, but reviewers can be affected by automation bias, so class C cannot be excluded without evidence |
| Evidence-source ingestion & annotation | **B** | Wrong, stale or mismatched evidence feeds the classification |
| Spectrum batch processing / sample handling | **B** | Mixing up samples or patients |
| Reports drafting | **B** | Transcription or omission errors in the report |
| Expert Q&A | **B** (or A if determined to be non-device, informational) | Wrong guidance; hallucination if generative AI is used |
| Auth, billing, admin UI | **A** | No contribution to a hazard, provided segregation is documented |

Required activities by class:

| Activity (IEC 62304) | A | B | C |
|---|---|---|---|
| Development plan, requirements, risk analysis, release, problem resolution, configuration management | ✔ | ✔ | ✔ |
| Architectural design, SOUP identification and requirements, integration testing, system testing | — | ✔ | ✔ |
| Detailed design of each unit, unit verification acceptance criteria | — | — | ✔ |
| Unit verification (code review + automated unit tests) | ✔* | ✔ | ✔ |

\* Company policy: code review and automated tests apply to all code.

## 5. Design and development planning (§7.3.2)
A **Software Development Plan (TPL-001)** is kept for the product and approved by the Head of Engineering, the QM and the Clinical/Scientific Lead. It defines the lifecycle model, deliverables, safety classes, tools, the configuration management approach, the review points, and responsibilities. It is updated when the process changes. It is not rewritten for every release.

## 6. Design inputs (§7.3.3)
Design inputs are recorded in the **Requirements Specification (TPL-002)**, which is kept in the repository or in tracker items with stable IDs:

- **User needs (UN-xxx):** intended use, user profiles (laboratory directors, variant scientists, genetic counselors, clinicians), use environment.
- **Product and software requirements (SRS-xxx):** functional, performance, interface (VCF 4.x, FASTQ, HGVS, reference builds GRCh37/GRCh38), usability (IEC 62366-1), security and privacy (HIPAA, FDA cybersecurity), regulatory and labeling, and data-integrity requirements.
- **Risk control requirements (RC-xxx)** that come from SOP-005.
- **Clinical rule specifications (CRS-xxx):** a detailed definition of every ACMG/AMP criterion (all 28) and every AMP/ASCO/CAP tier rule as the engine implements it. This includes thresholds (e.g., BA1/BS1 allele frequency cutoffs by gene and disease), ClinGen SVI refinements adopted (e.g., the PVS1 decision tree, calibration of PP3/BP4 computational evidence, PM2 downgrade to supporting), gene-specific VCEP specifications, and which criteria are **automatic**, **automatic with review**, or **specialist input only**. The Clinical/Scientific Lead approves CRS items.

Every requirement must be unambiguous, testable and traceable. Requirements are reviewed at the **requirements baseline review** (§9). Conflicts are resolved before baseline.

## 7. Design outputs (§7.3.4)
- Architecture document: software items, interfaces, segregation, SOUP list, data flows (cloud and local deployment).
- Source code, configuration, infrastructure-as-code, and **versioned rule sets**.
- Detailed design for class C units.
- The **SBOM** (SPDX or CycloneDX), generated by CI for each build.
- Labeling and IFU, including user-visible intended-use and limitation statements (SOP-012).
- Release acceptance criteria.

Outputs shall be verifiable against inputs. Each output identifies the characteristics essential for safe use, such as limitation statements, warnings for low-coverage regions, and the reference build.

## 8. Implementation controls
- **Branching:** trunk-based or GitFlow. `main` is protected.
- **Every change** goes through a PR linked to a tracker item (story, bug or CR). The PR requires ≥1 reviewer who is not the author, plus CODEOWNERS approval for sensitive paths:
  - `engine/rules/**`, `evidence/**`, `validation-sets/**` require approval by the **Clinical/Scientific Lead or a delegate**;
  - `security/**`, auth and crypto modules require the **Security Lead**.
- CI must pass: unit tests, integration tests, SAST, dependency or SCA scan, secret scanning, license check, and the classification regression suite (§10.2).
- **Coding standards:** `[language style guides]`, documented in the repository.
- **SOUP:** every third-party component is listed with its version, purpose, known anomalies that matter for safety, and functional and performance requirements (IEC 62304 §5.3.3–5.3.4, §7.1.3). Updates are evaluated through SCA and normal PR review.

## 9. Design reviews (§7.3.5)
| Review | When | Required participants | Record |
|---|---|---|---|
| Requirements baseline review | Before implementing a new feature epic that affects class B or C items, and at least once per major release | Head of Engineering, Clinical/Scientific Lead, QM, plus an independent reviewer (someone not directly responsible for the work) | Tracker review item or TPL-006 section |
| Pre-release design review | Before each major or minor release | Same | TPL-006 |

A review assesses whether outputs meet inputs and are ready, whether the risk file is complete and residual risk is acceptable, and whether open anomalies are acceptable. Action items are tracked to closure.

## 10. Verification (§7.3.6)
### 10.1 Software verification
Unit, integration and system tests are linked to SRS IDs in TPL-004. Results come from CI and are kept for every release build. Anomalies are logged and dispositioned (SOP-009 §3).

### 10.2 Classification engine verification (critical)
- **Rule unit tests:** every CRS item has positive tests, negative tests and boundary tests. For example: an allele frequency exactly at the BA1 threshold; PVS1 on a last-exon variant; a variant in a gene with a VCEP-specific rule.
- **Golden regression set:** a version-controlled set of ≥ [500] variants with their expected criteria and classifications. It covers germline P, LP, VUS, LB, B; somatic Tier I–IV; SNVs, indels, CNVs (if supported), splice variants, mitochondrial variants (if supported), and both genome builds. **Any change to a classification output on the golden set fails the build** unless the Clinical/Scientific Lead approves the change as intended.
- **Evidence-source updates** are verified separately (SOP-006 §5). They are treated as changes (§12).

## 11. Validation (§7.3.7)
Validation shows the product meets user needs and intended use. It is done on a release candidate that is representative of production, in a production-equivalent environment, with records in **TPL-005**:

1. **Analytical validation of the classification engine.** Concordance against a reference truth set: ClinGen Expert Panel and ClinVar ≥3-star germline assertions **that are not themselves derived from CorvixIQ**, plus [CAP/NCI-MATCH/OncoKB-curated] somatic sets. Report concordance at the five-class and three-class levels, with confidence intervals. Report "clinically significant discordance" (P/LP ↔ B/LB) separately. Each discordance gets a root-cause review.
2. **Decode analytical performance** (if Decode is in scope): sensitivity, PPV and reproducibility on Genome in a Bottle (GIAB) reference samples (HG001–HG007) inside the GIAB high-confidence regions. Stratify by variant type (SNV, indel by size) and by difficult regions.
3. **Usability / human factors validation** (IEC 62366-1 summative) with representative users, for critical tasks. Examples: selecting the reference build; noticing criteria that need specialist input; reviewing a classification before sign-off.
4. **Reports validation:** check a sample of drafted reports for fidelity to the source data, with zero tolerance for wrong variant, wrong patient or wrong classification.
5. **Expert (if generative AI is used):** a test set of questions with expert-graded answers. Measure factual accuracy, citation correctness and refusal behavior. Fix the model and prompt versions in the configuration.

Clinical evidence: validation results, plus a summary of the published support for the guidelines the engine implements, form the clinical/performance evaluation that the regulatory submission needs (SOP-012).

## 12. Design changes (§7.3.9)
- **Every** change is made through a tracker item and a PR (§8).
- **Change impact assessment** (in the PR template or TPL-006) answers these questions: Does the change affect intended use, a safety-classified item, a risk control, the CRS, evidence sources, labeling, security or regulatory status? For a cleared device, could it require a new 510(k)? (Use FDA guidance *Deciding When to Submit a 510(k) for a Software Change to an Existing Device*, and any authorized PCCP.)
- **Change categories:**
  - **Minor:** no impact on any of the above. Normal PR review and CI.
  - **Significant:** affects a class B or C item, the CRS, an evidence source or labeling. Requires risk-file update, regression and validation as defined, and Clinical/Scientific Lead plus QM approval.
  - **Regulatory-impacting:** the QM decides on the regulatory pathway before release (SOP-012).
- **Effects on delivered product:** the change assessment states whether customers running older versions need notification or an update. This matters most for the Local installation option.

## 13. Design transfer (§7.3.8)
For software, design transfer means: the release is built reproducibly by the validated CI pipeline from a tagged commit; deployment procedures and runbooks are approved; and support staff are trained on the new features. Confirmed in TPL-006.

## 14. Design History File and Medical Device File (§7.3.10, §4.2.3)
Each product has a DHF index file (`dhf/INDEX.md` in the product repository) that links to:
SDP · Requirements (UN, SRS, RC, CRS) · Architecture · Risk file · Traceability matrix · Verification results per release · Validation reports · Design review records · Release records · SBOM · Labeling and IFU per version · Regulatory submissions.

The **Medical Device File** index (`mdf/INDEX.md`) adds: product description and intended use, classification, specifications, installation and servicing procedures, the complaint and MDR approach, and a reference to the DHF.

## 15. AI/ML components (if present)
Any ML model or LLM (e.g., in Expert or Reports) is treated as a software item with these extra controls:
- the model, version, provider and hyperparameters or prompt are under configuration control;
- training, tuning and test data are managed and kept separate, and test data is not used for training;
- performance is tested across subgroups that matter: gene families, variant types, ancestry-related allele frequency populations;
- post-market performance is monitored (SOP-008 §7);
- a **Predetermined Change Control Plan (PCCP)** is considered if the model will be updated after clearance (SOP-012);
- third-party LLM APIs are suppliers (SOP-006). They need a BAA if PHI is sent to them, or PHI must be blocked from being sent.

## 16. Records
SDP, requirements, CRS, architecture, SOUP list, SBOM, PR and CI records, design review records, V&V reports, traceability matrix, DHF and MDF indices.
