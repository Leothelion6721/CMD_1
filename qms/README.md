# CorvixIQ Quality Management System (QMS)

- **Organization:** PreCuraAI, LLC — 1350 Broadway, 11th Floor, New York, NY 10018
- **Product:** CorvixIQ clinical genomics platform (Decode, Focus, Spectrum, Expert, Reports)
- **Standard:** ISO 13485:2016, as incorporated by reference into FDA's Quality Management System Regulation (QMSR, 21 CFR Part 820, effective 2 February 2026)
- **Package status:** Revision A, DRAFT. Not effective until the Quality Manager and CEO approve it (see SOP-001 §5).

---

## Design principles

This is a **lean** QMS for a small software-only company:

1. **Few documents, every one required.** There are 12 procedures. Together they cover every "documented procedure" that ISO 13485 requires. Clauses that have no real content for SaaS (for example sterilization) are recorded as not applicable in the Quality Manual and get no SOP.
2. **The QMS lives in the tools engineers already use.** Documents are Markdown files in Git. Approval is a reviewed pull request. Records are tickets, CI logs and signed releases. Nothing is written twice.
3. **Risk-based effort.** The deterministic ACMG/AMP and AMP/ASCO/CAP classification engine and the evidence-source pipeline get the most rigor. Low-risk UI and back-office changes follow a light path.
4. **Built for a regulatory decision that is still open.** The QMS can support a 510(k) or De Novo for device software functions. It also works if some functions are found to be non-device. See `TPL-012` for the regulatory assessment.

## Contents

| ID | Title | ISO 13485 clauses |
|---|---|---|
| **01 – Quality Manual** | | |
| [QM-001](01-quality-manual/QM-001-quality-manual.md) | Quality Manual: scope, policy, objectives, process map, clause matrix, QMSR cross-reference | 4.1, 4.2.1–4.2.2, 5.1–5.5 |
| **02 – Procedures** | | |
| [SOP-001](02-procedures/SOP-001-document-and-record-control.md) | Document & Record Control (incl. electronic signatures) | 4.2.3–4.2.5 |
| [SOP-002](02-procedures/SOP-002-management-review-and-data-analysis.md) | Management Review, Quality Objectives & Data Analysis | 5.3–5.6, 8.1, 8.4 |
| [SOP-003](02-procedures/SOP-003-training-and-competence.md) | Training & Competence | 6.1, 6.2 |
| [SOP-004](02-procedures/SOP-004-software-design-and-development.md) | Software Design & Development (IEC 62304 lifecycle) | 7.1, 7.3 |
| [SOP-005](02-procedures/SOP-005-risk-management.md) | Risk Management (ISO 14971, incl. cybersecurity) | 7.1, 7.3.3, 8.2.1 |
| [SOP-006](02-procedures/SOP-006-supplier-and-evidence-source-control.md) | Purchasing, Supplier & Evidence-Source Control | 7.4 |
| [SOP-007](02-procedures/SOP-007-release-deployment-and-servicing.md) | Release, Deployment, Installation & Servicing | 7.5 |
| [SOP-008](02-procedures/SOP-008-feedback-complaints-and-regulatory-reporting.md) | Feedback, Complaints, Post-Market Surveillance & Regulatory Reporting | 7.2.3, 8.2.1–8.2.3 |
| [SOP-009](02-procedures/SOP-009-nonconformance-and-capa.md) | Nonconformance, Corrective & Preventive Action | 8.3, 8.5 |
| [SOP-010](02-procedures/SOP-010-internal-audit.md) | Internal Audit | 8.2.4 |
| [SOP-011](02-procedures/SOP-011-infrastructure-and-qms-software-validation.md) | Infrastructure, Information Security & QMS Software Validation | 4.1.6, 6.3, 6.4, 7.6 |
| [SOP-012](02-procedures/SOP-012-regulatory-labeling-and-customer-communication.md) | Regulatory Affairs, Labeling, Claims & Customer Communication | 5.2, 7.2, 7.5.1 (labeling) |
| **03 – Templates** | | |
| [TPL-001](03-templates/TPL-001-software-development-plan.md) | Software Development Plan | 7.3.2 |
| [TPL-002](03-templates/TPL-002-requirements-specification.md) | Product & Software Requirements Specification | 7.3.3 |
| [TPL-003](03-templates/TPL-003-risk-management-file.md) | Risk Management Plan + seeded Hazard Analysis | 7.1 |
| [TPL-004](03-templates/TPL-004-traceability-matrix.md) | Traceability Matrix | 7.3 |
| [TPL-005](03-templates/TPL-005-verification-and-validation-report.md) | V&V Report (incl. classification-engine analytical validation) | 7.3.6–7.3.7 |
| [TPL-006](03-templates/TPL-006-change-request-and-release-record.md) | Change Request & Release Record | 7.3.9, 7.5.1 |
| [TPL-007](03-templates/TPL-007-complaint-and-reportability.md) | Complaint Record & MDR / 806 Reportability Decision | 8.2.2–8.2.3 |
| [TPL-008](03-templates/TPL-008-ncr-capa.md) | Nonconformance & CAPA Record | 8.3, 8.5 |
| [TPL-009](03-templates/TPL-009-supplier-evaluation.md) | Supplier / Evidence-Source Evaluation | 7.4.1 |
| [TPL-010](03-templates/TPL-010-audit-plan-and-report.md) | Internal Audit Plan & Report | 8.2.4 |
| [TPL-011](03-templates/TPL-011-management-review-record.md) | Management Review Record | 5.6 |
| [TPL-012](03-templates/TPL-012-regulatory-assessment.md) | Regulatory Assessment: device determination for each CorvixIQ function (pre-filled draft) | 4.1.1, 7.2.1 |
| [TPL-013](03-templates/TPL-013-qms-software-validation.md) | QMS / Non-Product Software Validation (CSA) | 4.1.6 |
| **04 – Records (living registers)** | | |
| [REG-001](04-records/REG-001-document-master-list.md) | Document Master List | 4.2.4 |
| [REG-002](04-records/REG-002-approved-supplier-list.md) | Approved Supplier & Evidence-Source List (pre-filled) | 7.4.1 |
| [REG-003](04-records/REG-003-training-matrix.md) | Training Matrix | 6.2 |
| [REG-004](04-records/REG-004-quality-objectives-and-kpis.md) | Quality Objectives & KPI Tracker | 5.4.1, 8.4 |

## How to bring the QMS into effect (about 90 days)

| Week | Activity | Output |
|---|---|---|
| 1–2 | Fill in the `[bracketed]` placeholders: names, roles, tools. Approve QM-001 and SOP-001 first. | QMS formally established |
| 2–4 | Complete TPL-012 (regulatory assessment). Decide whether to request an FDA Q-Submission. | Regulatory strategy |
| 2–6 | Retrospective Design History File: SDP, SRS, risk file, traceability for the current CorvixIQ release. Baseline the evidence-source versions. | DHF v1 |
| 3–6 | Train all staff on the procedures that apply to them (REG-003). Validate the QMS tools (TPL-013). | Training records, tool validations |
| 6–10 | Run all procedures live: at least one release, one CAPA, supplier evaluations. | Objective evidence |
| 10–12 | Full internal audit (external auditor recommended) and first management review. | Audit report, MR record |
| 12+ | Stage 1 and Stage 2 certification audits with an accredited registrar (optional). FDA inspection readiness. | ISO 13485 certificate |

## Conventions

- `[Brackets]` mark content the company must supply. Search for `[` before approval.
- **Shall** means mandatory. **Should** means expected unless a documented rationale says otherwise.
- Role names, not personal names, are used in procedures. Role assignments are kept in QM-001 §5.3.
- Before approval, have a regulatory professional and the company's counsel review this package. It is a starting framework. It is not legal advice and does not make a regulatory determination.
