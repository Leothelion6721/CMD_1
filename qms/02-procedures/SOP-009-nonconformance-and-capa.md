# SOP-009 Nonconformance, Corrective & Preventive Action

| Doc ID | SOP-009 | Revision | A (Draft) |
|---|---|---|---|
| Owner | Quality Manager | Approvers | Quality Manager; Head of Engineering |
| ISO 13485 | 8.3.1–8.3.4, 8.5.1–8.5.3 | Other | IEC 62304 §9 (problem resolution) |

## 1. Purpose
This procedure covers how nonconformances (NCs) in the product and the QMS are identified, controlled and dispositioned, and how corrective and preventive actions (CAPA) find and remove the causes.

## 2. Definitions
- **Nonconformance:** a requirement that is not met. This covers product defects found after a release candidate is created, deviations from procedures, and supplier or evidence-source failures.
- **Bug / anomaly (in development):** a defect found **before** release. It is handled in the issue tracker under IEC 62304 problem resolution (§3) and is **not** an NC.
- **Correction:** an action to remove a detected NC (fix the symptom).
- **Corrective action:** an action to remove the **cause**, to prevent recurrence.
- **Preventive action:** an action to remove the cause of a **potential** NC.

## 3. Software problem resolution (IEC 62304 §9)
Each defect ticket records: description, affected versions, severity, and an assessment of its relevance to safety (*"Could this contribute to a hazard in the RMF?"*). The fix is verified, and regression testing is done. Defects that are relevant to safety, or that are found in **released** versions, are escalated to an NC (§4).

## 4. Nonconformance process
1. **Identify and record** on TPL-008, NC section, within 2 business days.
2. **Contain:** the QM may place a **release hold** or a **feature hold**, for example with a feature flag that disables a criterion or a batch function. Do not deliver nonconforming product unless a disposition allows it.
3. **Evaluate:** the impact on released product and customers, and whether it is a complaint (SOP-008) or reportable.
4. **Disposition** (§8.3.2):
   - **Rework / fix:** a new version per SOP-004 and SOP-007. Re-verify.
   - **Use as is / concession:** allowed only with a justification, the approval of the QM **and** the Clinical/Scientific Lead, and evidence that regulatory requirements are still met. Record the approver.
   - **Reject / roll back.**
5. **NC found after delivery** (§8.3.3): assess the effect on customers, and decide whether to issue a correction or advisory notice (SOP-008 §6, SOP-012 §6).
6. **Escalate to a CAPA** if any of these apply: it is systemic; severity S4/S5 is possible; it recurs (≥ 2 times in 6 months); it comes from an audit finding (major); or the QM decides so.

## 5. CAPA process
| Step | Activity | Target time |
|---|---|---|
| 1 | Open a CAPA (TPL-008, CAPA section) from: NC, complaint, audit, management review, trend, PMS, supplier issue | — |
| 2 | Define the problem, with its scope and the evidence | 5 business days |
| 3 | Investigate the **root cause**. Use 5-Whys or a fishbone diagram, and include the process cause as well as the technical cause, e.g. "why did review or tests not catch it?" | 30 days |
| 4 | Action plan: correction, corrective or preventive action. Check whether the actions affect risk (SOP-005), design (SOP-004) or regulatory status | 45 days |
| 5 | Implement the actions, with records | Per plan |
| 6 | **Verify** that the actions were done and **do not adversely affect** the product's ability to meet requirements (§8.5.2e) | Before closure |
| 7 | **Effectiveness check:** pre-defined criteria, e.g. "0 recurrences across 3 releases or 90 days" | 30–180 days after implementation |
| 8 | Close: QM approval | ≤ 180 days total; extensions need a documented justification |

**Priority:** High (S4/S5 or regulatory): containment within 24 h. Medium: 5 days. Low: next cycle. Actions must be proportionate to the effects of the problem (§8.5.2).

## 6. Preventive actions (§8.5.3)
Sources: trend analysis (SOP-002 §7), PMS signals, near-misses (e.g., a golden-set failure caught in CI that showed a gap in testing), new guideline changes, and industry incidents. These use the same TPL-008 process, labeled "PA".

## 7. Records
TPL-008 NC and CAPA records in `[tracker project QMS-CAPA]`; the CAPA log, with metrics reported to management review.
