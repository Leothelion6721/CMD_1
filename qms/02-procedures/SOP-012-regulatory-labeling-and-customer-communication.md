# SOP-012 Regulatory Affairs, Labeling, Claims & Customer Communication

| Doc ID | SOP-012 | Revision | A (Draft) |
|---|---|---|---|
| Owner | Quality Manager (Regulatory) | Approvers | Quality Manager; CEO; Clinical/Scientific Lead |
| ISO 13485 | 5.2, 7.2.1–7.2.3, 4.1.1 (regulatory roles) | QMSR / other | 21 CFR 820.45; Parts 801, 807, 830; FD&C Act §§201(h), 520(o) |

## 1. Purpose
This procedure covers: how regulatory requirements are determined and tracked; how the regulatory status of each CorvixIQ function is decided; how labeling and promotional claims are controlled; and how customer requirements and communication are handled.

## 2. Regulatory role and determination
- The Company's regulatory role (§4.1.1) is **manufacturer** of CorvixIQ (software developer and distributor). For customer laboratories offering tests under CLIA, the Company is a **supplier**: the laboratory is responsible for validating its own test system, CorvixIQ included.
- **Device determination:** the regulatory status of each function is assessed in **TPL-012** and approved by the CEO and QM. Reassess when any of these happens: a new function, a change to intended use or claims, new FDA guidance, or an FDA communication.
- **Until a function is determined to be non-device, or receives marketing authorization**, it is developed under the full design controls of this QMS. Its labeling and claims are kept within the intended use reviewed in TPL-012. The Company does **not** use "Research Use Only" labeling to cover products that are promoted for clinical use.
- Consider an FDA **Q-Submission (Pre-Submission)** to confirm the regulatory pathway (510(k), De Novo) and the validation approach for device functions.

## 3. Regulatory intelligence
Each quarter, the QM reviews for changes: FDA guidance (digital health, CDS, AI/ML, cybersecurity, software); QMSR updates; the state of FDA oversight of LDTs (this affects how laboratory customers use CorvixIQ); CLIA and CAP checklist changes relevant to customers (e.g., MOL bioinformatics requirements); HIPAA and state privacy laws (e.g., NY SHIELD Act, state genetic privacy laws); ACMG, AMP and ClinGen guideline updates. The results are recorded and fed into management review (SOP-002 input l).

## 4. Claims control (marketing, website, sales, UI)
- **All** external claims about intended use, performance, compliance or regulatory status shall be approved **before publication** by the QM and the Clinical/Scientific Lead, and by legal counsel for compliance claims. This covers the website, decks, brochures, in-app text and sales scripts.
- Every claim must be **supported by evidence** in the DHF or the Security records, and must be consistent with the intended use in TPL-012.
- Claims register: `qms/04-records/claims-register.md` `[create]`. It lists each claim, its location, its evidence and its approval.
- **Claims to review on adoption of this SOP** (from the current public website):
  - unqualified "HIPAA compliant": HIPAA has no certification. Consider "designed to support HIPAA compliance; BAA available", backed by evidence;
  - "for clinical and research use": consistent with the regulatory determination in TPL-012?;
  - counts such as "18 criteria evaluated automatically", "30+ curated evidence sources", "all 28 criteria": these need evidence in the CRS and the DHF;
  - any statements about accuracy or performance.

## 5. Labeling control (QMSR §820.45; 21 CFR 801)
**Labeling** for CorvixIQ includes: the in-app IFU or user guide; intended use and indications; limitations and warnings (e.g., "Classifications must be reviewed and approved by appropriately qualified personnel before clinical use"; unsupported variant types; dependence on the reference build); release notes; the "About" screen (manufacturer, version, UDI); the report footer (version, rule-set version, evidence versions, disclaimer); the Local installation guide; and the customer validation support package.

Controls:
1. Labeling content is kept under version control alongside the code and reviewed in the same PRs (SOP-004).
2. **Labeling inspection before release** (TPL-006): someone other than the author checks the correct version, UDI, intended use, limitations and IFU revision against the approved content, and records it.
3. Prescription use statement and other 801 elements, once the product is a device (e.g., the Rx-only statement under §801.109, if applicable).
4. Electronic IFU must be accessible to users from within the product.

## 6. Customer-related processes (§7.2)
- **Requirements determination (§7.2.1):** customer contracts and order forms state the product, the deployment type (cloud or Local), the version or support policy, BAA terms, data handling and the support SLAs. Customer-specific requirements (e.g., a validation package, integrations) are recorded.
- **Review before acceptance (§7.2.2):** before signing, Sales and the QM or Head of Engineering confirm that requirements are defined, that the Company can meet them, and that the intended use stays within the labeled intended use. Use outside the labeling (e.g., a customer wants to use the product for prenatal decisions without review) is declined or escalated.
- **Customer validation support:** laboratories need to validate CorvixIQ in their test system (CLIA §493.1253; CAP MOL checklist). The Company provides a **validation support package** with each version: a performance summary, the golden-set summary, known limitations, release notes, and the evidence-version manifest.
- **Communication (§7.2.3)** covers: product information; inquiries and orders; feedback and complaints (SOP-008); **advisory notices** (field safety notices, reinterpretation notices, security advisories). The QM approves advisory notices. They are sent through a documented channel with read receipts or acknowledgement, and the delivery record is kept.

## 7. Establishment registration and listing; UDI
Once a function is a marketed device: register the establishment and list the device (21 CFR 807) every year, between October 1 and December 31; pay the annual user fee; obtain the UDI and submit to GUDID (Part 830, SOP-007 §5). The QM tracks these dates.

## 8. Records
TPL-012; the claims register; the labeling inspection records in TPL-006; contract review records; advisory notice records; regulatory submissions and correspondence; registration and listing confirmations.
