# SOP-001 Document & Record Control

| Doc ID | SOP-001 | Revision | A (Draft) |
|---|---|---|---|
| Owner | Quality Manager | Approvers | Quality Manager; Head of Engineering |
| ISO 13485 | 4.2.3, 4.2.4, 4.2.5 | QMSR / other | 21 CFR 820.35; Part 11 |

## 1. Purpose
This procedure defines how QMS documents are created, reviewed, approved, changed and distributed, and how quality records are kept.

## 2. Scope
It covers all QMS documents (QM, SOP, TPL, work instructions, external documents) and all records that ISO 13485, 21 CFR 820 and this QMS require.

## 3. Definitions
- **Document:** Information that tells people what to do. Documents are revised over time.
- **Record:** Evidence that an activity was performed. A record shall not be changed once it is final, except through a traceable correction.
- **Controlled repository:** The Git repository `[org/qms]` (the "QMS repo") on `[GitHub/GitLab]`. Its `main` branch is protected.

## 4. Document identification

| Prefix | Type | Example |
|---|---|---|
| QM | Quality manual | QM-001 |
| SOP | Procedure | SOP-004 |
| WI | Work instruction | WI-004-01 (child of SOP-004) |
| TPL | Template / form | TPL-008 |
| REG | Living register | REG-002 |
| EXT | Controlled external document (standards, guidance) | EXT-ISO14971 |

Revisions use letters: A, B, C and so on. Drafts are shown as `A (Draft)`. Every document lists its ID, revision, owner, approvers and revision history.

## 5. Document lifecycle (docs-as-code)
1. **Draft.** The author creates a branch and edits the Markdown file. The author updates the revision and history table.
2. **Review.** The author opens a pull request (PR). The PR description states the reason for the change and its impact: training needed (yes/no), and other documents affected.
3. **Approval.** The approvers named in the document header approve the PR. Branch protection enforces at least **two** approvals for QM and SOP documents, and the author's own approval does not count. The Quality Manager approves every QMS document change.
4. **Release.** The PR is merged to `main` and a tag is created: `<DOCID>-rev<X>`, for example `SOP-004-revB`. The merge date is the **approval date**. The **effective date** is the merge date unless the PR says otherwise, for example to allow time for training.
5. **Distribution.** `main` is the only valid source. Exported PDFs or copies are uncontrolled. Exports are watermarked "Uncontrolled copy — verify revision at [repo URL]".
6. **Obsolescence.** Obsolete documents are moved to `/obsolete` in a PR and stay in Git history. They are kept for the retention period (§8).
7. **Periodic review.** Each QMS document is reviewed at least every **2 years**, or sooner when regulations change or an audit or CAPA finds a problem. The review is recorded in REG-001.

The **Document Master List (REG-001)** is updated in the same PR as the change.

**External documents** (standards, FDA guidance, ACMG/AMP publications) are listed in REG-001 with their version. The Quality Manager checks for new editions quarterly. Regulatory intelligence is covered in SOP-012 §3.

## 6. Electronic records and signatures (21 CFR Part 11)
The QMS repo, issue tracker and CI system create electronic records that FDA requires. Controls:

| Part 11 element | Control |
|---|---|
| §11.10(a) validation | Tools are validated per SOP-011 / TPL-013 |
| §11.10(b)(c) copies and retention | Git history is immutable. Nightly mirror to a backup in a separate account (SOP-011) |
| §11.10(d) access limits | SSO with MFA. Role-based repository permissions. Quarterly access review |
| §11.10(e) audit trails | Git commits, PR reviews and ticket history record who, what and when. Force-push and history rewriting on `main` and on record repos are disabled |
| §11.10(g) authority checks | Branch protection and CODEOWNERS enforce the required approvers |
| §11.50 signature manifestation | A PR approval shows the approver's name, the date and time, and the **meaning** of the signature. By this SOP, approving a PR means *"I have reviewed this document or record and approve it for release."* Release approvals in TPL-006 state their meaning explicitly |
| §11.100 / 11.300 | Accounts are unique to each person and never shared. Each person signs a one-time **Electronic Signature Certification** (REG-003). The Company submits the certification letter to FDA as §11.100(c) requires |

## 7. Control of records
- **Records list:** each SOP has a "Records" section naming its records and where they are kept.
- **Legibility and integrity:** records are kept in the systems named in the SOPs. They shall not be deleted from those systems.
- **Corrections:** a final record is corrected by a new commit or comment that gives the reason. The original stays visible.
- **Confidential information:** records that contain PHI are kept to the minimum necessary and stored only in HIPAA-controlled systems (SOP-011). Complaint records refer to patient cases by a de-identified case ID.
- **FDA access:** under QMSR, management review, internal audit and supplier audit records **can be inspected by FDA**. Write them factually and completely.
- **Records with trade secrets** that are given to FDA are marked "Confidential — contains trade secret / commercial information" (§820.35(d)).

## 8. Retention
Records are kept for the **longer** of:
- the design and expected life of the software version, which is the time it remains in use by any customer, **plus 2 years** (ISO 13485 §4.2.5, minimum 2 years from release), or
- **6 years** from creation, to match HIPAA Security Rule documentation retention (45 CFR 164.316), or
- any longer period a contract or law requires.

To be safe, DHF and release records are kept for the **life of the company**.

## 9. Records
REG-001; Git history and tags of the QMS repo; electronic signature certifications.
