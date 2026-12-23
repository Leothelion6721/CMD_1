# QM-001 Quality Manual

| Field | Value |
|---|---|
| Document ID | QM-001 |
| Revision | A (Draft) |
| Owner | Quality Manager |
| Approvers | CEO; Quality Manager |
| Effective date | [On approval] |

---

## 1. Purpose

This manual describes the Quality Management System (QMS) of PreCuraAI, LLC ("the Company") for the CorvixIQ platform. The QMS is designed to meet:

- **ISO 13485:2016** *Medical devices — Quality management systems — Requirements for regulatory purposes*
- **21 CFR Part 820** (Quality Management System Regulation, "QMSR"), which incorporates ISO 13485:2016 by reference (§820.10) and adds FDA-specific requirements (§§820.1, 820.3, 820.10, 820.35, 820.45)
- the FDA regulations that §820.10(b) names and that apply to the Company: 21 CFR Part 803 (Medical Device Reporting), Part 806 (Corrections and Removals), Part 807 (Registration & Listing; premarket notification), Part 830 (UDI), Part 11 (Electronic Records and Signatures), and Part 801 (Labeling)

## 2. Scope of the QMS

**Scope statement (for the certificate):**
> Design, development, release, deployment (cloud-hosted and customer-installed), servicing and post-market support of clinical genomics software for germline and somatic variant analysis, classification, interpretation and report drafting.

**Sites:** One. 1350 Broadway, 11th Floor, New York, NY 10018. Personnel working remotely are in scope under this site. Cloud infrastructure is treated as outsourced processes (§7, SOP-006).

**Products in scope:**

| Function | Description | Regulatory status |
|---|---|---|
| CorvixIQ **Decode** | FASTQ secondary analysis: alignment and variant calling | Likely device software function. See TPL-012 |
| CorvixIQ **Focus** | Single-variant classification (ACMG/AMP 2015; AMP/ASCO/CAP 2017) | Under assessment. See TPL-012 |
| CorvixIQ **Spectrum** | Batch VCF review and classification | Under assessment. See TPL-012 |
| CorvixIQ **Expert** | Evidence-grounded genomic Q&A | Under assessment. See TPL-012 |
| CorvixIQ **Reports** | Clinical report drafting for professional review | Under assessment. See TPL-012 |

The QMS applies to **all** CorvixIQ functions, whatever their device status. The level of rigor depends on risk (SOP-004 §4, SOP-005).

## 3. Quality Policy

> PreCuraAI builds CorvixIQ so that laboratories and clinicians can trust every variant classification they review. We commit to:
> 1. **Transparent, reproducible interpretation.** Every result is traceable to versioned rules and versioned evidence.
> 2. **Patient safety first.** We identify, control and keep monitoring the risks of misclassification, data error and data exposure.
> 3. **Professional oversight.** CorvixIQ supports qualified professionals. It does not replace them.
> 4. **Compliance.** We meet applicable regulatory requirements, including FDA, HIPAA and ISO 13485, and keep the QMS effective.
> 5. **Continual improvement.** We act on customer feedback, data and audits.
>
> — CEO, [date]

The policy is reviewed at every management review (SOP-002). It is communicated through onboarding training (SOP-003).

## 4. Quality Objectives

The objectives are measurable and are tracked in **REG-004**. The initial set:

| # | Objective | Target |
|---|---|---|
| QO-1 | Classification concordance with ClinGen Expert Panel / ClinVar 3- and 4-star assertions on the validation set, per release (germline) | ≥ [95]% exact class; **0** pathogenic/likely pathogenic ↔ benign/likely benign discordances that are not explained |
| QO-2 | Releases with complete records (TPL-006) | 100% |
| QO-3 | Complaints acknowledged within 2 business days. Reportability decided within 5 business days | 100% |
| QO-4 | CAPAs closed and verified effective on time | ≥ 90% |
| QO-5 | Critical or high security vulnerabilities fixed within the target (SOP-011 §6) | ≥ 95% |
| QO-6 | Evidence-source updates verified before production use | 100% |
| QO-7 | Training complete before independent work | 100% |

## 5. Organization and Responsibilities (ISO 13485 §5.5)

### 5.1 Organization chart

```
CEO (top management)
├── Quality Manager (Management Representative)  ── independent of product release decisions
├── Head of Engineering
│   ├── Software Engineers / DevOps
│   └── Security Lead [may be combined]
├── Clinical/Scientific Lead (board-certified clinical molecular geneticist or equivalent)
│   └── Variant Scientists / Curators
└── Customer Success / Support
```

### 5.2 Responsibilities

| Role | Key QMS responsibilities |
|---|---|
| **CEO** | Top management. Provides resources. Approves the Quality Policy. Chairs management review. Accountable for regulatory compliance. |
| **Quality Manager (QM)** | Management Representative (§5.5.2). Owns the QMS, document control, CAPA, audits, complaints and regulatory reporting. Has the authority to stop a release. |
| **Head of Engineering** | Owns SOP-004, SOP-007 and SOP-011. Responsible for the software lifecycle, infrastructure and security. |
| **Clinical/Scientific Lead** | Owns the clinical correctness of rules and evidence use. Approves classification-logic changes, evidence-source changes and validation sets. Performs clinical evaluation of complaints. |
| **Security Lead** | Owns the cybersecurity risk assessment, vulnerability handling and SBOM. |
| **Customer Success** | Takes in feedback and complaints (SOP-008). Supports customer installations (SOP-007). |
| **All personnel** | Follow the procedures. Report nonconformances, complaints and safety concerns right away. |

### 5.3 Role assignments

| Role | Name | Backup |
|---|---|---|
| CEO | [ ] | [ ] |
| Quality Manager / Management Representative | [ ] | [ ] |
| Head of Engineering | [ ] | [ ] |
| Clinical/Scientific Lead | [ ] | [ ] |
| Security Lead | [ ] | [ ] |
| FDA Official Correspondent / US Agent (if applicable) | [ ] | — |

**Combining roles (lean organization):** One person may hold more than one role, with two exceptions:
(a) the author of a change shall not be its only approver;
(b) the Quality Manager shall not be the only approver of releases of code they wrote. Internal audits of areas where the QM works shall be done by an independent party (SOP-010).

## 6. QMS Process Map

```
            ┌────────────── Management processes ─────────────────┐
            │ Mgmt Review (SOP-002)   Internal Audit (SOP-010)    │
            │ Regulatory & Labeling (SOP-012)  Data Analysis/KPIs │
            └──────────────────────────┬──────────────────────────┘
 Customer   ┌──────────────── Realization processes ──────────────┐   Customer
 needs  ──▶ │ Requirements ─▶ Design & Dev (SOP-004) ─▶ Release & │ ──▶ satisfied,
 & regs     │ (SOP-012)       Risk Mgmt (SOP-005)       Deploy    │     safe use
            │                                           (SOP-007) │
            │        ◀── Feedback/Complaints/PMS (SOP-008) ◀──    │
            └──────────────────────────┬──────────────────────────┘
            ┌─────────────── Support processes ───────────────────┐
            │ Docs & Records (SOP-001)  Training (SOP-003)        │
            │ Suppliers & Evidence Sources (SOP-006)              │
            │ Infrastructure/Security/Tool Validation (SOP-011)   │
            │ NC & CAPA (SOP-009)                                 │
            └─────────────────────────────────────────────────────┘
```

**Outsourced processes (§4.1.5)** are controlled through SOP-006 and include: cloud hosting (IaaS/PaaS), source-code hosting and CI, the identity provider, third-party evidence databases (ClinVar, ClinGen, gnomAD, dbNSFP, MANE, SpliceAI, REVEL, UniProt, Europe PMC), any third-party AI/LLM service used by Expert or Reports, and contract developers or penetration testers.

## 7. Clause Matrix and Applicability

| ISO 13485:2016 clause | Addressed by | Notes |
|---|---|---|
| 4.1 General requirements, risk-based approach | QM-001, SOP-005 | |
| 4.1.5 Outsourced processes | SOP-006 | |
| 4.1.6 Validation of QMS software | SOP-011, TPL-013 | Uses FDA's Computer Software Assurance (CSA) approach |
| 4.2.1 Documentation general | QM-001, REG-001 | |
| 4.2.2 Quality manual | QM-001 | |
| 4.2.3 Medical device file | SOP-004 §9 | One file per device, the "MDF" |
| 4.2.4 Control of documents | SOP-001 | |
| 4.2.5 Control of records | SOP-001 | plus QMSR §820.35 |
| 5.1–5.5 Management responsibility | QM-001, SOP-002 | |
| 5.6 Management review | SOP-002, TPL-011 | |
| 6.1 Provision of resources | SOP-002 | |
| 6.2 Human resources | SOP-003, REG-003 | |
| 6.3 Infrastructure | SOP-011 | |
| 6.4.1 Work environment | SOP-011 | Office and remote work. Minimal |
| 6.4.2 Contamination control | **Not applicable** | Software only. No physical product |
| 7.1 Planning of product realization | SOP-004, SOP-005 | |
| 7.2 Customer-related processes | SOP-012 | |
| 7.3 Design and development | SOP-004 + TPL-001…006 | |
| 7.4 Purchasing | SOP-006, TPL-009, REG-002 | |
| 7.5.1 Control of production and service provision | SOP-007 | Software build, release and deployment |
| 7.5.2 Cleanliness of product | **Not applicable** | Software |
| 7.5.3 Installation activities | SOP-007 §7 | Applies to the Local installation option |
| 7.5.4 Servicing | SOP-007 §8 | Support, maintenance, hotfixes |
| 7.5.5 Sterile devices | **Not applicable** | |
| 7.5.6 Validation of processes | SOP-007 §4, SOP-011 | Automated build/deploy pipeline. Each build is fully verified, so the pipeline is controlled by verification plus tool validation |
| 7.5.7 Sterilization validation | **Not applicable** | |
| 7.5.8 Identification | SOP-007 §5 | Semantic versioning; UDI if the product is a device |
| 7.5.9 Traceability | SOP-007 §5, SOP-004 | Implantable-device requirements (§7.5.9.2) are not applicable |
| 7.5.10 Customer property | SOP-007 §9, SOP-011 | Customer genomic data and PHI |
| 7.5.11 Preservation of product | SOP-007 §6 | Integrity of artifacts and data, backups |
| 7.6 Monitoring and measuring equipment | SOP-011 §8 | No physical measuring equipment. Applies to software used for verification and monitoring (§7.6 last paragraph) |
| 8.1 General | SOP-002 | |
| 8.2.1 Feedback | SOP-008 | Post-market surveillance |
| 8.2.2 Complaint handling | SOP-008 | |
| 8.2.3 Reporting to regulatory authorities | SOP-008 | 21 CFR 803 / 806 |
| 8.2.4 Internal audit | SOP-010 | |
| 8.2.5 Monitoring of processes | SOP-002, REG-004 | |
| 8.2.6 Monitoring of product | SOP-007 (release verification) | |
| 8.3 Nonconforming product | SOP-009 | |
| 8.4 Analysis of data | SOP-002 | |
| 8.5 Improvement / CAPA | SOP-009 | |

**Justification for non-applicable clauses (§4.2.2b):** CorvixIQ is delivered only as software, electronically or as an installable package. It has no physical, sterile or implantable component. Design and development are performed by the Company, so §7.3 is **not** excluded.

## 8. QMSR (21 CFR 820) Cross-Reference

| QMSR section | Requirement beyond ISO 13485 | Where addressed |
|---|---|---|
| §820.1(a)(2) / 820.3 | FDA definitions apply, e.g. "component", "finished device", "manufacturer", "remanufacturer"; ISO "Medical Device File" ≈ device design and production records | QM-001 §9 |
| §820.10(b) | Comply with Parts 803, 806, 830 (UDI) and the other listed regulations | SOP-008, SOP-007 §5, SOP-012 |
| §820.35(a) | Complaint records shall include: device name, date received, UDI/UPI, customer contact, nature of the complaint, investigation results, corrective action, reply to complainant, and whether the complaint was reportable under Part 803 | SOP-008, TPL-007 |
| §820.35(b) | Servicing records shall include: device, UDI/UPI, date, individual(s) servicing, service performed, test and inspection data | SOP-007 §8 |
| §820.35(c) | UDI recorded in DHR-equivalent release records | TPL-006 |
| §820.35(d) | Records for confidentiality marking. **Management review, internal audit and supplier audit reports are no longer exempt from FDA inspection** | SOP-001 §7 |
| §820.45 | Labeling and packaging controls: inspection of labeling before release, including UDI, version, intended use, IFU | SOP-012 §5, TPL-006 |
| Part 11 | Electronic records and signatures | SOP-001 §6, SOP-011 |

## 9. Terms

| Term | Meaning |
|---|---|
| MDF (Medical Device File) | The ISO 13485 §4.2.3 file for each device type. It references the DHF, labeling, SBOM and release records |
| DHF (Design History File) | Design and development records (§7.3.10) |
| Release Record | The software equivalent of a device history record or production record for one released version (TPL-006) |
| Evidence source | An external or internal dataset used for variant annotation or classification. Treated as a purchased product (SOP-006) |
| SOUP | Software of Unknown Provenance (IEC 62304): third-party or open-source components |
| Device software function | A software function that meets the definition of a device in FD&C Act §201(h) and is not excluded by §520(o) |

## 10. Referenced standards and guidance

ISO 13485:2016 · ISO 14971:2019 · ISO/TR 24971:2020 · IEC 62304:2006+A1:2015 · IEC 82304-1:2016 · IEC 62366-1:2015+A1:2020 · AAMI TIR57 / SW96 (security risk) · AAMI TIR45 (agile) · ISO/IEC 27001 (optional) · FDA *Content of Premarket Submissions for Device Software Functions* (2023) · FDA *Cybersecurity in Medical Devices: Quality System Considerations and Content of Premarket Submissions* · FDA *Clinical Decision Support Software* (2022) · FDA *Computer Software Assurance for Production and Quality System Software* · FDA guidance on Predetermined Change Control Plans for AI-enabled devices · ACMG/AMP 2015 (Richards et al.) and ClinGen SVI refinements · AMP/ASCO/CAP 2017 (Li et al.) · HIPAA Privacy and Security Rules (45 CFR Parts 160, 164).

## Revision history

| Rev | Date | Description | Author |
|---|---|---|---|
| A | [ ] | Initial release | [ ] |
