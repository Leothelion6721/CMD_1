# TPL-007 Complaint Record & Reportability Decision

## 1. Complaint record (fields required by 21 CFR 820.35(a))
| Field | Value |
|---|---|
| Complaint ID | CMP-[YYYY]-[###] |
| Date received / date the Company became aware | |
| Received by / channel | |
| Device name, version, UDI/UPI; deployment (cloud or Local) | |
| Complainant name, organization, contact | |
| De-identified case or analysis ID (**no PHI in this record**) | |
| Nature and details of the complaint | |
| Patient involvement? Death or injury alleged or possible? | ☐ Yes ☐ No ☐ Unknown |
| Is it a complaint? (SOP-008 §3) | ☐ Yes ☐ No (record as feedback) |
| Investigation done? If not, reason + name of the person deciding | |
| Investigation summary and root cause | |
| Other customers or analyses affected (query used) | |
| Correction / corrective action; CAPA # | |
| Reply to complainant (date, content) | |
| **MDR reportable?** Decision, rationale, decider, date | |
| **806 reportable?** | |
| Closed by QM / date | |

## 2. MDR decision tree (21 CFR 803)
```
Q1  Does the information reasonably suggest the device may have caused or
    contributed to a DEATH or SERIOUS INJURY?
      ├─ YES → 30-day MDR. (Q3 for 5-day.)
      └─ NO / UNKNOWN ↓
Q2  Did the device MALFUNCTION (fail to meet its performance specs or perform
    as intended, e.g. wrong classification, missed variant, wrong sample),
    AND would the malfunction be LIKELY to cause or contribute to death or
    serious injury IF IT RECURRED?
      ├─ YES → 30-day MDR.
      └─ NO  → Not reportable. Document the rationale.
Q3  Does the event need remedial action to prevent an unreasonable risk of
    substantial harm to public health (or has FDA requested a 5-day report)?
      └─ YES → 5-work-day report.
Note: "Serious injury" = life-threatening, permanent impairment or damage, or
requiring intervention to prevent permanent impairment. A wrong genomic result
that leads to an unnecessary prophylactic surgery or a missed cancer-risk
diagnosis can qualify. When uncertain, REPORT.
```
Decision: ☐ 5-day ☐ 30-day ☐ Not reportable · Rationale: ____ · QM: ____ · Clinical Lead: ____ · Date: ____

## 3. Part 806 check
Is a correction or removal being made **to reduce a risk to health** or to fix a violation that may present a risk to health? ☐ Yes → report within 10 working days ☐ No → record under §806.20 with the rationale.
