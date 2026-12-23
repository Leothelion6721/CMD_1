# TPL-001 Software Development Plan (SDP): CorvixIQ

| Revision | [A] | Approvers | Head of Engineering; QM; Clinical/Scientific Lead |
|---|---|---|---|

1. **Product and scope:** functions, deployment models, supported inputs (FASTQ, VCF 4.x; GRCh37/GRCh38).
2. **Lifecycle model:** agile under SOP-004 §3. Sprint length [2 wks]. Release cadence: [monthly minor; data releases monthly].
3. **Software items and safety classes:** table per SOP-004 §4, with the segregation rationale.
4. **Deliverables per release:** SRS updates, CRS updates, architecture updates, RMF update, traceability matrix, V&V results, release record, SBOM, labeling.
5. **Standards and methods:** coding standards [links]; IEC 62304; IEC 62366-1; secure development practices (OWASP ASVS / SSDF).
6. **Tools** (with validation status per SOP-011): source control [ ], CI [ ], issue tracker [ ], test frameworks [ ], SCA/SAST [ ], artifact store [ ].
7. **Configuration management:** repositories, branching, tagging `vX.Y.Z` and `data-YYYY.MM`, rule-set versioning, how SOUP is identified.
8. **Problem resolution:** SOP-009 §3. Defect severity scheme [ ].
9. **Verification strategy:** unit, integration and system tests; golden regression set (size, composition, owner); coverage targets [ ].
10. **Validation strategy:** analytical validation (truth sets: ClinGen EP, ClinVar ≥3★, GIAB), usability, report fidelity, Expert evaluation.
11. **Design review points:** per SOP-004 §9.
12. **Responsibilities:** per QM-001 §5.
13. **Maintenance plan (IEC 62304 §6):** how feedback is evaluated and how patches, SOUP updates and evidence updates are handled.
