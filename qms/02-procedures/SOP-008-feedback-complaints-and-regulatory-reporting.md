# SOP-008 Feedback, Complaints, Post-Market Surveillance & Regulatory Reporting

| Doc ID | SOP-008 | Revision | A (Draft) |
|---|---|---|---|
| Owner | Quality Manager | Approvers | Quality Manager; Clinical/Scientific Lead; CEO |
| ISO 13485 | 7.2.3, 8.2.1, 8.2.2, 8.2.3, 8.5.2 | QMSR / other | 21 CFR 820.35(a); Part 803 (MDR); Part 806 (Corrections & Removals); Part 7 (Recalls) |

## 1. Purpose
This procedure covers how feedback is collected, how complaints are handled, how post-market surveillance (PMS) is done, and how the Company meets FDA reporting duties.

## 2. Feedback sources (§8.2.1)
Inputs are collected and reviewed for trends:

| Source | Method | Frequency |
|---|---|---|
| Support tickets, email (support@, sales@), in-app "report a problem" | Ticket system | Continuous |
| "Disagree with classification" feedback in the product | Product telemetry and ticket | Continuous |
| ClinVar **reclassifications** of variants that CorvixIQ has classified | Automated diff on each data release (SOP-006 §5) | Monthly |
| Literature and guideline changes (ACMG/ClinGen SVI, VCEP specs, AMP/ASCO/CAP) | Clinical/Scientific Lead watch | Quarterly |
| Production monitoring (errors, availability, unexplained output drift) | Observability stack | Continuous |
| Security vulnerability reports and threat intelligence (CISA KEV, NVD) | SOP-011 §6 | Continuous |
| FDA MAUDE, recall database, and safety communications for similar products | QM review | Quarterly |
| Customer surveys and account reviews | Customer Success | Twice a year |

PMS data feeds into the risk file (SOP-005 §4 step 9) and management review (SOP-002).

## 3. What a complaint is
**Complaint (ISO 13485 §3.4):** any written, electronic or oral communication that claims deficiencies in the identity, quality, durability, reliability, usability, safety or performance of the product after it is released.

Examples for CorvixIQ (**these are complaints**):
- "CorvixIQ classified this variant as Likely Benign, but ClinGen lists it as Pathogenic."
- Wrong HGVS nomenclature, wrong transcript, or wrong genome build applied.
- A report contains data from another sample.
- Variants that were in the VCF are missing from the results.
- An Expert answer cites a paper that does not exist.
- Unavailability or slowness that delayed a clinical report.
- A security vulnerability that a customer reports.

**Not complaints:** how-to questions, feature requests, and billing questions with no claim of a deficiency. These are still logged as feedback.

**Everyone** who receives a possible complaint enters it in the ticket system within **1 business day**, with the `complaint-candidate` tag. Support staff are trained to recognize complaints (SOP-003).

## 4. Complaint handling process
1. **Intake and acknowledgement** (≤ 2 business days): open TPL-007 and give it a complaint ID. Acknowledge receipt to the complainant.
2. **Initial evaluation** (≤ 5 business days, or **same day** if it may involve death or serious injury): the QM, with the Clinical/Scientific Lead for clinical complaints, decides:
   - whether it is a complaint;
   - **MDR reportability** (§5);
   - whether there is an immediate risk to other customers, which may require a hold, a hotfix, or customer notification;
   - whether an investigation is needed. If no investigation is done, record the reason (§8.2.2) and the name of the person who decided.
3. **Investigation:** reproduce the issue using the recorded versions of the app, rule set and evidence (SOP-007 §5). Find the root cause. Check other customers and analyses for the same problem, e.g. query every analysis with that variant and criterion combination.
4. **Action:** correct the problem and assess whether a CAPA is needed (SOP-009). A CAPA is **required** if the root cause is systemic, the risk is S4/S5, or the issue recurs.
5. **Reply to the complainant**, and record the reply.
6. **Closure:** the QM checks the record is complete (§820.35(a): device name, date received, UDI/UPI, complainant contact, nature of the complaint and details, investigation results, corrective action, reply to the complainant, and the MDR decision with its rationale).
7. **Trending:** report complaint rates by category quarterly (SOP-002).

## 5. Medical Device Reporting (21 CFR Part 803)
This section applies once any CorvixIQ function is marketed as a device, and as a precaution during the regulatory determination.

The Company is a **manufacturer** under Part 803. It shall report to FDA:

| Event | Deadline | Form |
|---|---|---|
| Information that **reasonably suggests** the device **may have caused or contributed to a death or serious injury** | **30 calendar days** after becoming aware | eMDR (FDA Form 3500A, through the eSubmitter / ESG) |
| A **malfunction** that **would be likely** to cause or contribute to death or serious injury **if it recurred** | **30 calendar days** | eMDR |
| An event that needs **remedial action to prevent an unreasonable risk of substantial harm** to public health, or that FDA has asked for | **5 work days** | eMDR (5-day report) |
| Supplemental information | 30 days after it is received | eMDR supplement |

- **Becoming aware** means any employee has information that the event may be reportable. The clock starts then, so the speed of intake (§3) matters.
- **A wrong classification that a qualified reviewer could have caught is still assessed for reportability.** FDA considers malfunctions that "would be likely" to cause serious injury if they recurred. Review by a professional does not by itself make an event non-reportable.
- The decision and its rationale are recorded in TPL-007 using the decision tree in that template. **If in doubt, report.**
- The Company keeps **MDR event files** (§803.18) and an **MDR procedure** (§803.17). This section is that procedure. It needs eSubmitter / ESG account setup before marketing as a device: `[owner, date]`.
- **Summary reporting:** voluntary malfunction summary reporting (VMSR) may apply if FDA grants it for the product code. Check eligibility.

## 6. Corrections and removals (21 CFR Part 806) and recalls
- A **correction** includes a software patch, a forced update, or a customer notice that changes use (e.g., "do not rely on criterion X"), when made to reduce a risk to health or to fix a violation.
- A **report to FDA within 10 working days** of starting the correction or removal is required if it was made to reduce a **risk to health** or to fix a violation of the FD&C Act that may present a risk to health (§806.10).
- Corrections that do not need a report are still recorded (§806.20). Examples: routine improvements, and security patches that meet FDA's cybersecurity criteria for routine updates.
- The QM leads any **recall** following 21 CFR Part 7. Steps: health hazard evaluation (by the Clinical/Scientific Lead), recall strategy, customer notification (SOP-012 §6), effectiveness checks, and contact with the FDA District Recall Coordinator.
- If a recall or field action is needed, an ad-hoc management review is held (SOP-002).

## 7. Algorithm and output monitoring
- Monitor production for unexpected shifts in the distribution of classification outputs. Examples: share of VUS per release, firing rates of each criterion, error rates. Investigate shifts larger than [defined control limits].
- If Expert or Reports use generative AI: sample-review [N] outputs per month for factual accuracy and citation correctness. Trend user "thumbs down" feedback.

## 8. Reinterpretation and reclassification notices
When a data release, rule change or defect fix changes the classification of a variant **that customers have already received**:
1. Identify the affected customer analyses through traceability.
2. The Clinical/Scientific Lead decides the clinical significance. Clinically significant means a change across the P/LP ↔ VUS ↔ LB/B boundaries, or a change in somatic tier between I/II and III/IV.
3. If the change comes from a **product defect**, handle it as a correction (§6), with possible 806 reporting.
4. If the change comes from **new scientific evidence** (normal variant reinterpretation), notify affected customers through the in-app reinterpretation feature or by notice, as contracts and labeling define. This is not a correction, but record it.

## 9. Records
TPL-007 complaint records; MDR event files; 806 reports and records; recall files; PMS summaries; feedback trend reports.
