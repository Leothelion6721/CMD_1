# SOP-011 Infrastructure, Information Security & QMS Software Validation

| Doc ID | SOP-011 | Revision | A (Draft) |
|---|---|---|---|
| Owner | Head of Engineering | Approvers | Head of Engineering; Security Lead; Quality Manager |
| ISO 13485 | 4.1.6, 6.3, 6.4.1, 7.5.6 (tooling), 7.6 | Other | 21 CFR Part 11; HIPAA Security Rule (45 CFR 164 Subpart C); FD&C Act §524B; FDA CSA guidance |

## 1. Purpose
This procedure defines the infrastructure needed for product conformity, the information security controls, and how software used in the QMS, production and service is validated.

## 2. Infrastructure (§6.3)

| Infrastructure | Requirements | Maintenance |
|---|---|---|
| Cloud production environment `[provider, US regions]` | IaC-defined, multi-AZ, encrypted, logged, monitored | Changes by PR. Patching cadence per §6 |
| Development and CI/CD | Protected branches, signed builds, isolated runners, secrets manager | Validated per §4 |
| Workstations (including remote) | Managed devices: full-disk encryption, EDR, auto-update, screen lock. No PHI stored locally unless authorized | MDM compliance report monthly |
| Network and identity | SSO + MFA for all systems. Least privilege. Quarterly access review | Joiner/mover/leaver process within 1 business day |

**Work environment (§6.4.1):** office and remote work. There are no product-specific environmental conditions. Remote work requirements: a private workspace when handling PHI, and a secure network (VPN or zero-trust access).

## 3. Information security program (summary)
Aligned with the HIPAA Security Rule. ISO/IEC 27001 or SOC 2 Type II attestation is recommended for customer trust.
- **Administrative:** security officer = Security Lead; annual HIPAA risk analysis (SOP-005 §6); workforce training (SOP-003); BAAs with vendors (SOP-006); contingency plan.
- **Physical:** cloud provider controls (inherited), plus device controls.
- **Technical:** unique IDs; MFA; RBAC; audit logging of PHI access (kept ≥ 6 years); AES-256 at rest; TLS 1.2+ in transit; tenant isolation tests; automatic session timeout.
- **Marketing claims** about security or HIPAA compliance must be supported by evidence kept by the Security Lead. See SOP-012 §4.

## 4. Validation of QMS and production software (§4.1.6, §7.5.6; Computer Software Assurance)
**Applies to:** software used in the QMS or in the production and service of the product. Examples: the Git host and CI/CD, the issue tracker, the test frameworks that produce verification evidence, the ingestion pipeline infrastructure, the e-signature function, the ticket system, the LMS, the observability tools used for PMS.

**Process (risk-based):**
1. List the tool in the **Software Tool Inventory** (TPL-013 §1): its intended use, and whether it is commercial off-the-shelf (COTS) configured or custom.
2. **Risk assessment:** could a failure of the tool cause a product quality issue or a compliance failure that **would not be detected**?
   - **High process risk:** the tool directly decides product release or produces the record that justifies release, and no other check would catch its failure. Examples: CI pass/fail gating, the golden-set regression harness, the evidence-ingestion checks.
   - **Not high process risk:** the tool supports a process but its failures would be detected. Examples: the issue tracker, the LMS, chat.
3. **Assurance activities:**
   - **High:** scripted testing of the intended-use features, including **negative tests** (e.g., "a failing test blocks the merge"; "a golden-set difference fails the build"), and documented results.
   - **Not high:** unscripted or ad-hoc testing, or reliance on the vendor's assurance plus a record of the configuration.
4. **Record** (TPL-013 §2): intended use, risk, the assurance done, the outcome, the approver.
5. **Revalidate** after a significant change: a configuration change to protected functions, or a major vendor update affecting intended-use features. Review the inventory every year.

## 5. Configuration and change of infrastructure
Infrastructure and tool configuration (branch protection, CI rules, IAM policies) is **kept as code** wherever possible, so that every change is reviewed and traceable.

## 6. Vulnerability management (FDA §524B)
- Sources: continuous SCA and container scanning, SAST and DAST, the annual third-party penetration test, the **coordinated vulnerability disclosure** policy (published at `[corvixiq.com/security]`), and CISA KEV.
- **Remediation targets** after confirmation: Critical ≤ [15] days; High ≤ [30] days; Medium ≤ [90] days; Low at the next scheduled release. Actively exploited (KEV) vulnerabilities in the attack surface are fixed or mitigated within [7] days.
- Exceptions need risk acceptance by the Security Lead and the QM, with compensating controls.
- **Local installation customers** receive security advisories and patches. A security patch may be a correction under Part 806 (SOP-008 §6). Use FDA postmarket cybersecurity guidance to decide whether it must be reported.

## 7. Incident response
A documented incident response plan `[link]`: detect, triage, contain, eradicate, recover, review. If PHI is involved, the HIPAA breach risk assessment and notification rules apply (§164.400–414). Notify the covered-entity customers without unreasonable delay, and within the BAA's deadlines. Incidents become NCs (SOP-009). Incidents that affect safety are assessed under SOP-008.

## 8. Monitoring and measuring equipment (§7.6)
There is no physical measuring equipment. Software used for monitoring and measurement (test harnesses, benchmarking pipelines, GIAB comparison tools such as `hap.py` / `vcfeval`) is validated under §4 **before first use**, and again after changes. Reference materials (e.g., GIAB truth sets) are version-controlled and checksum-verified.

## 9. Records
Software Tool Inventory and validation records (TPL-013); access reviews; pen-test reports; vulnerability tracker; incident reports; backup restore tests; HIPAA risk analysis.
