# SOP-006 Purchasing, Supplier & Evidence-Source Control

| Doc ID | SOP-006 | Revision | A (Draft) |
|---|---|---|---|
| Owner | Quality Manager | Approvers | Quality Manager; Head of Engineering; Clinical/Scientific Lead |
| ISO 13485 | 4.1.5, 7.4.1–7.4.3 | Other | HIPAA §164.308(b) / §164.314 (Business Associate Agreements) |

## 1. Purpose
This procedure makes sure purchased products and services, outsourced processes and external data sources meet the Company's requirements. It controls them in proportion to their risk to CorvixIQ.

## 2. Supplier categories

| Cat. | Description | Examples | Minimum controls |
|---|---|---|---|
| **1 – Critical** | Directly affects product function, safety, or PHI security | Cloud hosting (`[AWS/GCP/Azure]`), identity provider, CI/CD and source hosting, any LLM API used with patient data, contract developers working on class B/C code | TPL-009 evaluation; written quality agreement or equivalent contract terms; **BAA** if PHI is involved; review of SOC 2 Type II / ISO 27001 report every year; annual re-evaluation |
| **2 – Evidence sources** | External data that feeds annotation or classification | ClinVar, ClinGen (incl. VCEP specs), gnomAD, dbNSFP, MANE, SpliceAI, REVEL, UniProt, Europe PMC, the RefSeq and Ensembl reference genome builds | TPL-009 evaluation (scientific suitability, license, update cadence); **incoming verification of every update** (§5). Audits are not possible for public sources, so control is through verification |
| **3 – SOUP / OSS** | Third-party libraries and tools in the product | Bioinformatics tools (aligners, variant callers), web frameworks, OS base images | Controlled through SOP-004 §8 (SOUP list, SCA, license check). No supplier evaluation is required |
| **4 – Non-critical** | Does not affect product quality | Office software, travel, general SaaS without PHI | No QMS controls. QMS tools are validated separately (SOP-011) |

## 3. Supplier evaluation and selection
1. The requester completes **TPL-009** before purchase or first use. For category 1, it covers: capability, quality and security certifications, data location (US), sub-processors, incident notification terms, and exit and data return terms.
2. The QM approves the evaluation, and the Clinical/Scientific Lead also approves for category 2. The supplier is then added to **REG-002 Approved Supplier List**, with its status (Approved, Conditional, Disqualified).
3. **Purchasing information (§7.4.2):** the contract, order or terms of service state the product or service specification, the requirement to notify the Company of changes **before** they take effect (where the supplier can agree to this), confidentiality and HIPAA terms, and the right to audit (category 1, where possible). For cloud hyperscalers that only offer standard terms, record the standard-terms review on TPL-009 and rely on their third-party attestations.

## 4. Monitoring and re-evaluation
- Category 1 suppliers are re-evaluated every year, considering incidents, outages that affected SLAs, and attestation reports.
- Any supplier problem that affects the product is logged as a nonconformance (SOP-009). Repeated problems lead to Conditional status or disqualification.
- Supplier performance is an input to management review (SOP-002).

## 5. Evidence-source incoming verification (critical control)
Every update to an evidence source is a controlled change. Examples: a monthly ClinVar release, a new gnomAD version, a MANE release, an update to a ClinGen VCEP specification.

1. **Pin the version.** Each source is ingested as a named, versioned snapshot, with its release date, version and checksum, into an immutable store. Production never reads "latest" directly.
2. **Automated checks** in the ingestion pipeline:
   - schema conformance and row or record counts within an expected range of the previous version (e.g., ±[5]%);
   - checksum or signature verification where the source provides one;
   - genome build consistency, plus spot checks of coordinates at known loci;
   - checks of key fields, e.g. ClinVar review status, gnomAD AF fields.
3. **Impact analysis:** run the golden regression set (SOP-004 §10.2) and, for ClinVar, produce a **reclassification report**: which golden-set variants and which previously reported customer variants change interpretation because of the new data.
4. **Approval:** the Clinical/Scientific Lead reviews the impact analysis and approves the new snapshot, recorded in TPL-006 as a "data release". Any changes in clinically significant classifications are evaluated under SOP-008 §8, which covers customer notification of reinterpretation.
5. **Traceability:** each analysis result records the versions of all evidence sources and of the rule set used, so the result can be reproduced.

## 6. Records
TPL-009 evaluations; REG-002; contracts, BAAs and quality agreements (kept by `[Legal/Finance]`); evidence-source ingestion logs and approvals; annual re-evaluations.
