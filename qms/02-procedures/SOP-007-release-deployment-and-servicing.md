# SOP-007 Release, Deployment, Installation & Servicing

| Doc ID | SOP-007 | Revision | A (Draft) |
|---|---|---|---|
| Owner | Head of Engineering | Approvers | Head of Engineering; Quality Manager |
| ISO 13485 | 7.5.1, 7.5.3, 7.5.4, 7.5.6, 7.5.8–7.5.11, 8.2.6 | Other | IEC 62304 §5.8, §6; 21 CFR 820.35(b)(c), Part 830 (UDI) |

## 1. Purpose
This procedure controls the "production" of CorvixIQ: how a version is built, verified, released, deployed to the cloud, installed at customer sites, maintained and serviced.

## 2. Release types

| Type | Version change | Examples | Approvals |
|---|---|---|---|
| Major / minor | X.0.0 / x.Y.0 | New features, rule-engine changes, new supported variant types | Head of Engineering + QM + Clinical/Scientific Lead (if the release touches classification or evidence) + pre-release design review |
| Patch | x.y.Z | Bug fixes, security patches | Head of Engineering + QM |
| Data release | `data-YYYY.MM` | A new evidence-source snapshot | Clinical/Scientific Lead + QM (SOP-006 §5) |
| Emergency hotfix | x.y.Z | A critical security or safety fix | Head of Engineering + QM. The QM may give **verbal or chat approval** to deploy. The full TPL-006 record shall be completed within **2 business days** |

## 3. Release process
1. Create a **release candidate** from a tagged commit, built by the validated CI pipeline. Builds are reproducible and produce signed artifacts: container images and the Local installer.
2. **Verification evidence**: all automated tests pass; the golden regression set passes, or differences are approved; security scans show no unresolved critical or high findings without a documented exception; the SBOM is generated.
3. **Labeling check (QMSR §820.45)**: the in-app IFU, version string, UDI (if applicable), intended use and limitations, and release notes match the approved content (SOP-012 §5).
4. **Known anomalies**: every open defect is listed and assessed for risk (IEC 62304 §5.8.2).
5. **Release Record (TPL-006)**: approval with signature meaning "Approved for release". This is the device history record equivalent (§820.35(c)).
6. The release artifacts are archived in an immutable store (§6).

## 4. Deployment (cloud) and process validation (§7.5.6)
- Deployment is automated through infrastructure-as-code and a CD pipeline. The pipeline tools are validated under SOP-011.
- Every deployment is checked: **post-deployment smoke tests**, including a canary classification of reference variants with expected outputs, plus health checks and monitoring. A failure triggers an **automatic rollback**.
- Separate environments: dev, staging (production-equivalent, with no real PHI unless authorized) and production. Changes to production infrastructure go through PR review.
- Because each build and deployment is **fully verified**, the deployment process does not need ISO 13485 §7.5.6 process validation. Its output is verified every time. The pipeline tools are validated for their intended use (SOP-011).
- Each analysis result in production records: application version, rule-set version and evidence-source snapshot versions.

## 5. Identification and traceability (§7.5.8, §7.5.9)
- **Versioning:** semantic versioning. The version is shown in the UI ("About" and report footer) and in the API.
- **UDI (if the product is a device, 21 CFR 830):** the Device Identifier (DI) is obtained from an FDA-accredited issuing agency (e.g., GS1). The Production Identifier (PI) is the software version. For SaaS, the UDI is shown on an "About" screen or a start-up screen. It is submitted to GUDID. A new DI is required when a change creates a new version or model (follow FDA's UDI guidance for software).
- **Traceability chain:** report → analysis ID → app version, rule-set version, evidence snapshot versions → release record → commits → requirements and tests. **Customer traceability**: each customer organization and its deployment type (cloud or Local), plus the version installed, are recorded in `[CRM/deployment register]`.

## 6. Preservation (§7.5.11)
- Release artifacts, SBOMs and evidence snapshots are kept in versioned, write-protected storage with checksums. They are kept for the record retention period (SOP-001).
- Backups of production data are encrypted, tested **quarterly** by a restore test, and stored in a separate account or region (SOP-011).
- Local installer packages are signed. Customers can check the signatures.

## 7. Installation: Local deployment (§7.5.3)
- Installation instructions and **acceptance criteria** are supplied with each version: system requirements, the installation verification test (IVT) using bundled reference variants with expected results, and a security hardening guide.
- Installation is done by the customer's IT staff following the instructions, or by Company staff. **Records**: who installed it, the version, the date and the IVT result. When the customer installs, the customer returns the IVT confirmation to the Company, and this is a condition of support.
- Customers with Local installations receive security and safety update notices (§8). The deployment register tracks which versions are installed. A version more than [2] minor releases out of date triggers outreach to the customer.

## 8. Servicing (§7.5.4)
- "Servicing" covers customer support tickets, maintenance, updates to Local installations, and remediation of data issues.
- A support ticket is checked for whether it is a **complaint** (SOP-008 §3) before it is closed.
- **Servicing records (§820.35(b))** in the ticket system include: device (product/version), UDI/PI, date, the person who did the service, the service performed, and the test or verification results.
- Service data is analyzed quarterly for trends (SOP-002 §7).

## 9. Customer property: genomic data and PHI (§7.5.10)
- Customer data (FASTQ, VCF, phenotype, reports) is customer property. It is used only as the agreement and BAA allow. It is **not** used for product development, model training or golden sets unless the customer has agreed in writing and the data is de-identified under HIPAA (§164.514).
- Customer data is isolated by organization (logical tenancy controls are verified in testing). It is encrypted at rest (AES-256) and in transit (TLS 1.2+).
- Loss, damage or unauthorized disclosure of customer data is reported to the customer and handled as an incident (SOP-011 §7) and a nonconformance. HIPAA breach notification rules apply.
- Data is returned or deleted at the end of the contract, as the agreement specifies, and deletion is recorded.

## 10. Records
TPL-006 Release Records; CI and CD logs; artifact store; deployment register; installation records and IVTs; service tickets; backup restore tests.
