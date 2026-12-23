# TPL-003 Risk Management File: CorvixIQ

| Product / version | CorvixIQ [x.y] | RMF revision | [A] |
|---|---|---|---|
| Owner | Quality Manager | Approvers | QM; Clinical/Scientific Lead; Head of Engineering |

## Part 1: Risk Management Plan
- **Scope:** all CorvixIQ functions (Decode, Focus, Spectrum, Expert, Reports), cloud and Local deployment, across the whole lifecycle.
- **Responsibilities:** per SOP-005. The risk review team is the QM, the Clinical/Scientific Lead, the Head of Engineering and the Security Lead.
- **Acceptability criteria:** the SOP-005 §3 matrix.
- **Verification of risk controls:** traced in TPL-004. Effectiveness is shown by tests, usability validation and analytical validation.
- **Overall residual risk method:** a review of all residual risks together by the review team, including the combined risk of "R" items and a benefit-risk comparison with current practice (manual curation).
- **Production and post-production information:** SOP-008 sources. RMF review at least once a year.

## Part 2: Hazard Analysis (seeded. Extend and score per release)

S and P per SOP-005. P is assessed **after** any downstream detection that can be justified (P of software failure = 1). Ri = initial risk, Rr = residual risk.

| ID | Hazard / cause | Hazardous situation | Harm | S | P (init) | Ri | Risk controls (→ RC requirement) | P (resid) | Rr |
|---|---|---|---|---|---|---|---|---|---|
| H-01 | Pathogenic variant down-classified (e.g., BA1/BS1 applied with the wrong population AF or gene-specific threshold) | P variant reported as VUS/LB/B | Missed diagnosis; no surveillance or treatment | S5 | P3 | U | RC-01 gene- and VCEP-specific AF thresholds in the CRS; RC-02 golden-set regression with gating; RC-03 criterion-level display with evidence; RC-04 flags on conflicts with ClinVar ≥2-star assertions; RC-05 IFU: professional review | P1 | R |
| H-02 | Benign variant/VUS up-classified (e.g., PM2 overweighted, PP3 overcounted with correlated in-silico tools) | B/VUS reported as P/LP | Unnecessary irreversible intervention, e.g. surgery | S4 | P3 | U | RC-06 ClinGen SVI rules (PM2 at supporting level; calibrated PP3/BP4 with one tool, no double counting); RC-02; RC-04 | P1 | R |
| H-03 | PVS1 misapplied (NMD escape, last exon, alternative transcript, gene without LoF mechanism) | Wrong P/LP | As H-02 | S4 | P3 | U | RC-07 PVS1 decision tree per ClinGen; RC-08 transcript-aware NMD prediction (MANE); RC-09 gene mechanism curation from ClinGen dosage | P2 | R |
| H-04 | Wrong reference genome build (VCF is GRCh37, GRCh38 assumed) | Wrong genes or coordinates annotated | Missed or wrong diagnosis | S5 | P3 | U | RC-10 mandatory build selection; RC-11 automatic build check against the VCF header and contigs, with a hard block if they do not match | P1 | R |
| H-05 | Transcript mismatch or wrong HGVS | Wrong protein consequence reported | Wrong interpretation; misread by the clinician | S4 | P3 | U | RC-12 MANE Select by default, and the transcript shown on every result; RC-13 HGVS validation (e.g., VariantValidator-equivalent checks) | P2 | R |
| H-06 | Stale, corrupted or schema-changed evidence (ClinVar, gnomAD) | Evidence missing or wrong | As H-01/H-02 | S5 | P3 | U | RC-14 pinned snapshots + checksums; RC-15 ingestion QC (SOP-006 §5); RC-16 evidence version on the report | P1 | R |
| H-07 | Sample or patient mix-up in Spectrum batches or Reports | Another patient's results reported | Wrong diagnosis for two patients | S5 | P2 | U | RC-17 sample ID propagated and checked end to end; RC-18 sample ID and checksum shown on the report; RC-19 tenant and case isolation tests | P1 | R |
| H-08 | Variant calls missed in low-coverage or difficult regions (Decode) | False-negative call | Missed diagnosis | S5 | P3 | U | RC-20 coverage QC metrics and low-coverage region flags on the report; RC-21 GIAB validation with stratified sensitivity; RC-22 IFU limitations (e.g., repeat expansions, pseudogenes, large CNVs not detected unless validated) | P2 | R |
| H-09 | Automation bias: the reviewer accepts the output without reviewing criteria that need specialist input | An error is not caught | As H-01/H-02 | S5 | P3 | U | RC-23 visible marking of "specialist input required" criteria; RC-24 sign-off workflow requiring those items to be acknowledged; RC-25 summative usability validation | P2 | R |
| H-10 | Germline/somatic framework confusion | Wrong guideline applied | Wrong treatment selection or diagnosis | S4 | P2 | R | RC-26 explicit choice of analysis type with a check of sample type | P1 | R |
| H-11 | Generative AI hallucination (Expert/Reports): fabricated citations or evidence | Wrong information relied on | Wrong interpretation | S4 | P3 | U | RC-27 retrieval-grounded answers with citations that can be verified and links checked; RC-28 report text generated only from structured result fields, with a diff check against the source data; RC-29 "draft — review required" labeling | P2 | R |
| H-12 | Data tampering or unauthorized modification (cyber) | Classifications or reports altered | As H-01/H-02 | S5 | P2 | U | RC-SEC-01 RBAC/MFA; RC-SEC-02 immutable audit trail; RC-SEC-03 integrity checks on stored results; RC-SEC-04 pen testing | P1 | R |
| H-13 | PHI confidentiality breach | Genetic data disclosed | Discrimination, psychological or financial harm | S3 | P3 | R | RC-SEC-05 encryption, tenant isolation, logging; RC-SEC-06 BAA-covered suppliers only; RC-SEC-07 no PHI sent to an LLM without a BAA | P2 | R |
| H-14 | Service unavailable at a critical time (NICU, prenatal) | Delay in the result | Delayed care | S3 | P3 | R | RC-30 availability SLO with monitoring; RC-31 IFU: do not rely on CorvixIQ as the only route for time-critical cases; RC-32 Local option | P2 | R |
| H-15 | Local installation left unpatched or misconfigured | Known defect or vulnerability stays in use | As H-01/H-12 | S5 | P3 | U | RC-33 IVT at installation; RC-34 update notices and version tracking; RC-35 in-app check for out-of-date versions | P2 | R |
| H-16 | Reclassification not communicated (new evidence moves a reported variant from VUS to P) | Patient not recontacted | Missed management | S4 | P3 | U | RC-36 automated reinterpretation alerts to customers (SOP-008 §8) | P2 | R |
| H-17 | Use by unqualified users (self-service tiers) | Output used without professional review | As H-01/H-02 | S5 | P3 | U | RC-37 credential attestation or verification for clinical features; RC-38 persistent labeling | P2 | R |

> All "R" residual risks need a documented benefit-risk justification (Part 3) and must be confirmed **as low as possible** (no further practicable control).

## Part 3: Benefit-risk and overall residual risk
- **Benefits:** reproducible application of ACMG/AMP criteria that can be traced to evidence; less variation between curators; faster turnaround; systematic reinterpretation.
- **Comparison:** manual curation has documented inter-laboratory discordance. Cite [literature] and the Company's validation data.
- **Conclusion:** [ ] Approval: ____

## Part 4: Risk Management Report (per release)
| Check (ISO 14971 §9) | Result |
|---|---|
| Risk management plan carried out | ☐ |
| Overall residual risk acceptable | ☐ |
| Methods in place to collect production and post-production information | ☐ |
| Approvals | QM ____ · Clinical Lead ____ · Head of Eng ____ |
