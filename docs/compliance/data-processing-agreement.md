# Data processing agreement — draft

**Draft for solicitor review. Not for signature until reviewed.** Fill in every [square-bracketed] item. Written to cover the processor terms required by UK GDPR Article 28(3).

---

**Between**

1. **[Care provider legal name]**, [company or charity number], of [address] (the **Controller**), and
2. **[Cura legal entity name]**, company number [number], of [registered address], ICO registration [number] (**Cura**, the **Processor**).

This agreement forms part of the Cura subscription terms between the parties (the **Main Agreement**). If they conflict on data protection, this agreement wins.

## 1. Definitions

Terms such as *personal data*, *special category data*, *processing*, *controller*, *processor*, *data subject* and *personal data breach* have the meanings in the UK GDPR and the Data Protection Act 2018 (**Data Protection Law**).

## 2. Scope and roles

2.1 The Controller is the controller of the personal data it enters into Cura. Cura processes that data as the Controller's processor.

2.2 Details of the processing are in Schedule 1.

2.3 Cura is a separate controller only for account administration data about the Controller's staff users (for example login details and billing contacts), which it handles under its own privacy notice.

## 3. Cura's obligations

Cura will:

3.1 process personal data only on the Controller's documented instructions, which are this agreement, the Main Agreement and the Controller's use of Cura's features. If Cura is legally required to process otherwise, it will tell the Controller first unless the law forbids it. Cura will tell the Controller if it believes an instruction breaks Data Protection Law;

3.2 make sure everyone authorised to process the data is bound by confidentiality;

3.3 put in place the technical and organisational measures in Schedule 2, as required by Article 32;

3.4 use sub-processors only as set out in clause 4;

3.5 help the Controller, taking into account the nature of the processing, to respond to requests from data subjects exercising their rights, including by providing export and deletion of records;

3.6 help the Controller meet its obligations on security, breach notification, data protection impact assessments and prior consultation with the ICO;

3.7 notify the Controller **without undue delay, and in any case within 48 hours**, of becoming aware of a personal data breach affecting the Controller's data, with the information the Controller needs to meet its own 72-hour reporting duty;

3.8 at the end of the Main Agreement, at the Controller's choice, return all personal data in a commonly used format and/or delete it within [30] days, unless the law requires Cura to keep it. Backups are deleted on their normal rotation, which is no longer than [35] days;

3.9 make available the information needed to show compliance with this clause, and allow for audits, including inspections, by the Controller or an auditor it appoints, on reasonable notice and no more than once a year unless there has been a breach.

## 4. Sub-processors

4.1 The Controller gives general authorisation for Cura to use the sub-processors listed in Schedule 3.

4.2 Cura will give at least [30] days' notice of any new or replacement sub-processor. The Controller may object on reasonable data protection grounds. If the parties cannot resolve the objection, the Controller may end the Main Agreement without penalty.

4.3 Cura will put data protection terms in place with each sub-processor that give the same protection as this agreement, and remains liable for its sub-processors.

## 5. International transfers

Cura will not transfer the Controller's personal data outside the UK except to a country with UK adequacy regulations, or with an appropriate safeguard under Article 46 (such as the ICO's International Data Transfer Agreement or the UK Addendum to the EU Standard Contractual Clauses) and a transfer risk assessment. Schedule 3 shows the location and safeguard for each sub-processor.

## 6. Liability and term

Liability is as set out in the Main Agreement. This agreement lasts as long as Cura processes the Controller's personal data.

## 7. Law

This agreement is governed by the law of England and Wales.

---

## Schedule 1 — Details of the processing

| | |
| --- | --- |
| Subject matter | Provision of the Cura care management platform |
| Duration | The term of the Main Agreement, plus the return and deletion period in clause 3.8 |
| Nature and purpose | Storing, organising, displaying and analysing care records so the Controller can plan and deliver care, administer medication, manage staff and meet regulatory duties |
| Data subjects | Residents; residents' family members and representatives; the Controller's staff, applicants and visitors; health professionals named in records |
| Personal data | Names, dates of birth, contact details, room numbers, photos, next of kin, employment and training records, DBS check details |
| Special category data | Health data (conditions, medications, allergies, care plans, care notes, vital signs, incidents, falls, body maps); where recorded, ethnicity, religion and data about mental capacity and safeguarding |
| Criminal offence data | DBS check outcomes for staff, where the Controller records them |

## Schedule 2 — Security measures

As at [date]. Must match `docs/compliance/security-gaps.md` ("Already in place") and be updated as gaps are closed.

- All traffic encrypted with HTTPS; HSTS enforced
- Role-based access with six roles; family users see only their own relative
- Short-lived access tokens with rotating refresh tokens; rate-limited login and password reset; common passwords blocked
- Change history on care, medication, incident and staff records (user, time, fields changed)
- Medication safety checks for allergies, duplicate doses and PRN limits
- [Multi-factor authentication — add when live]
- [Backups: frequency, retention, restore testing — add when in place]
- [Encryption at rest: confirm with hosting provider]
- Staff with access to production data: [names/roles], under confidentiality obligations and trained in data protection
- Personal data breach procedure: [link]

## Schedule 3 — Sub-processors

Copy from `docs/compliance/subprocessors.md` once every **confirm** item there is resolved. Include the name, service, location and transfer safeguard for each.
