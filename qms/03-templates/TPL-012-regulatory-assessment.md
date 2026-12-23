# TPL-012 Regulatory Assessment: Device Determination (pre-filled DRAFT)

| Product | CorvixIQ | Revision | A (Draft) |
|---|---|---|---|
| Prepared by | [ ] | Approved by | CEO; Quality Manager; [Regulatory counsel / consultant] |

> **Status:** This is a working draft for discussion with regulatory counsel and, if warranted, with FDA through a Q-Submission. It is **not** a final determination. The statements below come from the current public description of CorvixIQ and must be checked against the actual product.

## 1. Intended use (proposed, for refinement)
> CorvixIQ is software intended to assist qualified laboratory and clinical genetics professionals in the analysis, classification and interpretation of human germline and somatic genomic variants. It applies established professional guidelines (ACMG/AMP 2015 with ClinGen refinements for germline variants; AMP/ASCO/CAP 2017 for somatic variants) to user-supplied sequencing data (FASTQ, VCF) or single variants, using curated public and proprietary evidence sources. It drafts reports. All classifications, interpretations and reports must be reviewed and approved by appropriately qualified personnel before clinical use. CorvixIQ is not intended to be used as the sole basis for diagnosis or treatment decisions.

**Intended users:** laboratory directors, clinical molecular geneticists, variant scientists, genetic counselors and clinicians in clinical laboratories and health systems.
**Use environment:** cloud (browser) or customer-hosted (Local installation), in the US.

## 2. Analysis by function

Key legal tests:
- **FD&C Act §201(h):** a device is intended for use in the diagnosis, cure, mitigation, treatment or prevention of disease. Software can be a device (SaMD).
- **§520(o)(1)(E) non-device CDS:** all four criteria must be met: (1) does **not** acquire, process or analyze a medical image, a signal from an IVD, or a pattern or signal from a signal acquisition system; (2) displays, analyzes or prints medical information; (3) supports or gives recommendations to an HCP; (4) lets the HCP independently review the basis of the recommendations. FDA's 2022 CDS guidance interprets criterion 1 broadly. Its examples treat **analysis of IVD-derived signals and patterns, including genomic sequencing data**, as failing criterion 1.
- **Lab context:** the software is sold to many labs as a product. That makes it a commercially distributed product, not a lab-developed component. Check the current status of FDA's oversight of LDTs (the LDT final rule was vacated in 2025), but this does not by itself exempt **software that a third-party manufacturer distributes**.

| Function | Device? (preliminary) | Reasoning | Likely pathway if device | Open questions |
|---|---|---|---|---|
| **Decode** (FASTQ → aligned reads → variant calls) | **Likely device** | It processes signal and pattern data from an IVD sequencing system, so it fails CDS criterion 1. It is comparable to bioinformatics software that FDA has reviewed as part of NGS test systems | 510(k) or De Novo, or as a component of a customer's test system | Is Decode offered standalone or only within labs' own validated pipelines? Which predicates? |
| **Focus / Spectrum** (ACMG/AMP and AMP/ASCO/CAP classification) | **Possibly device. Needs determination** | It analyzes genomic variant data derived from IVD output (VCF) and gives classifications that clinical decisions rely on. This likely fails CDS criterion 1. The transparent, criterion-level rationale supports criterion 4, but **criterion 4 does not help if criterion 1 fails** | Q-Sub recommended; then 510(k) or De Novo | Does FDA treat VCF-level interpretation software as analysis of an IVD "pattern"? Are there predicates for germline variant interpretation software? |
| **Expert** (Q&A) | **Unclear.** It may be non-device if it gives general reference information and is not patient-specific | General medical knowledge for HCPs is often non-device. Patient- or variant-specific recommendations that build on device outputs make it more likely to be a device | Depends | Is it an LLM? Does it see patient data? How is the output used? |
| **Reports** (drafting) | **Probably follows the device status of the classification it reports**; it is an accessory or part of the system | It turns device output into clinical report content | Included with Focus/Spectrum | Is generative AI used? How much do professionals edit the drafts? |
| Admin, billing, user management | Not device (§520(o)(1)(A) administrative support) | — | — | — |

**Preliminary device classification (if device):** likely **Class II**. Risk classification by analogy to NGS-based genetic test software and to clinical decision support for genetic interpretation. Product code: `[to be determined with FDA]`.

## 3. Applicable requirements (if device)
- QMSR (21 CFR 820), with ISO 13485:2016 incorporated by reference. **Already in effect since 2 Feb 2026.**
- Premarket: 510(k) or De Novo, including the documentation from FDA's *Content of Premarket Submissions for Device Software Functions* (2023): Basic or Enhanced documentation level, which is **likely Enhanced** for Decode and the classification engine.
- Cybersecurity: **§524B cyber device** requirements: SBOM, vulnerability management plan, security risk management documentation in the submission.
- AI-enabled functions: FDA guidance on AI-enabled device software functions; PCCP for planned model or rule updates (**a PCCP could cover routine evidence-source updates and rule refinements**. Strongly recommended to explore).
- Labeling (Part 801), UDI (Part 830), Registration and Listing (Part 807), MDR (Part 803), Corrections and Removals (Part 806).

## 4. Non-FDA requirements (apply whatever the device status)
- **HIPAA:** the Company is a Business Associate of covered-entity customers. BAAs, Security Rule, breach notification.
- **CLIA / CAP:** these are the customer's obligations. The Company supports them with a validation package (SOP-012 §6).
- **State law:** NY SHIELD Act; state genetic privacy laws (e.g., IL GIPA and others); NY State Department of Health clinical lab requirements for NY-permitted labs, which apply to customers.
- **FTC Act §5 / Health Breach Notification Rule:** truthful claims; may apply to direct-to-consumer tiers (the Guest and Verified free plans).

## 5. Risks in current positioning (for action)
1. Public intended use says "**clinical and research use**", while the product is described as having no regulatory clearance. If any function is a device, clinical marketing needs authorization (or enforcement discretion). → Decide the strategy: (a) seek clearance; (b) limit to non-device functions or research use and change the marketing to match; or (c) a phased approach.
2. **Low-cost, self-service tiers** (Guest, Essential, Professional) may reach users who are **not** qualified professionals. The labeled requirement for professional review is hard to enforce → add a risk control: user attestation of credentials, or limit clinical features to verified organizations.
3. Unqualified "**HIPAA compliant**" claims → SOP-012 §4.

## 6. Decision and next steps
| # | Action | Owner | Due |
|---|---|---|---|
| 1 | Have regulatory counsel review this assessment | CEO | [ ] |
| 2 | Prepare the Q-Submission package: device description, intended use, proposed pathway, validation plan | QM | [ ] |
| 3 | Decide on marketing claims in the meantime | CEO + QM | [ ] |
| 4 | Reassess after the FDA response | QM | [ ] |

**Approvals:** CEO ____ date ____ · QM ____ date ____
