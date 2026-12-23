# TPL-002 Product & Software Requirements Specification: CorvixIQ

| Revision | [A] | Approvers | Head of Engineering; Clinical/Scientific Lead; QM |
|---|---|---|---|

Every requirement has a stable ID and a "Verified by" link (TPL-004). Write requirements so they can be tested ("shall"), with one requirement per line.

## 1. User needs (UN)
| ID | User need | Source |
|---|---|---|
| UN-001 | The laboratory professional needs a germline variant classified per ACMG/AMP with the evidence for each criterion visible | Intended use |
| UN-002 | The professional needs to know which criteria were not evaluated automatically and need their input | Intended use / H-09 |
| UN-003 | The laboratory needs results that can be reproduced later (same input + same versions → same output) | CLIA records / H-06 |
| UN-004 | The laboratory needs batch review of panel, exome or genome VCFs | Spectrum |
| UN-005 | The laboratory needs to be told when new evidence changes a reported classification | H-16 |
| [ ] | | |

## 2. Software requirements (SRS)
| ID | Requirement | Traces to | Class |
|---|---|---|---|
| SRS-001 | The system shall require the user to select a reference build before analysis | UN-001, RC-10 | B |
| SRS-002 | The system shall block analysis when the VCF header or contigs do not match the selected build | RC-11 | B |
| SRS-003 | The system shall show, for each classification, every ACMG/AMP criterion with its status (met / not met / not evaluated / needs specialist input), its strength and the evidence it is based on | UN-001, UN-002, RC-03, RC-23 | B |
| SRS-004 | The system shall record the application version, rule-set version and every evidence-source snapshot version with each analysis result | UN-003, RC-16 | B |
| SRS-005 | The system shall use the MANE Select transcript by default and show the transcript used with every variant result | RC-12 | B |
| SRS-006 | The system shall carry the sample identifier through processing and print it on every report page | RC-17, RC-18 | B |
| SRS-007 | Report drafts shall be marked "Draft — requires review and approval by qualified personnel" until a user with the signing role approves them | RC-24, RC-29 | B |
| SRS-008 | All PHI shall be encrypted at rest (AES-256) and in transit (TLS 1.2+) | RC-SEC-05 | B |
| [ ] | | | |

## 3. Clinical Rule Specifications (CRS)
One entry per criterion or rule. The Clinical/Scientific Lead approves each.
| ID | Criterion | Rule logic (precise) | Thresholds / sources | Automation level | References |
|---|---|---|---|---|---|
| CRS-BA1 | BA1 stand-alone benign | [e.g., filtering allele frequency > 0.05 in any gnomAD continental population with ≥2,000 alleles, excluding genes on the ClinGen BA1 exception list; VCEP-specific thresholds override] | gnomAD v[ ] | Automatic | Richards 2015; ClinGen SVI |
| CRS-PVS1 | PVS1 | [ClinGen PVS1 decision tree (Abou Tayoun 2018)] | MANE, ClinGen dosage | Automatic with review | |
| CRS-PS3 | PS3 functional evidence | [Specialist input only] | — | Specialist | Brnich 2019 |
| [ ] | | | | | |

## 4. Non-functional, interface, usability, regulatory and labeling requirements
[Performance (e.g., an exome VCF processed in ≤ [N] min); availability SLO; supported browsers; API; audit logging; IFU availability; UDI display]
