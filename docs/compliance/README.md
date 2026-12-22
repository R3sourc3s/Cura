# Cura compliance pack

What a care home, council or NHS assessor will ask for before trusting Cura with resident data, and where each item stands.

Status as of 22 December 2026. Nothing here is certified yet. The public site (`/security`) says so, and must keep saying so until each certificate is issued.

## Status

| Item | Status | Owner | File |
| --- | --- | --- | --- |
| Website claims match reality | Done (this branch) | Engineering | — |
| Sub-processor list and data flows | Draft | Founder to confirm hosting region | [subprocessors.md](subprocessors.md) |
| Data processing agreement (DPA) | Draft, needs solicitor review | Founder | [data-processing-agreement.md](data-processing-agreement.md) |
| Backups and restore runbook | Code done; needs a production bucket | Founder | [backups.md](backups.md) |
| Clinical safety case (DCB0129) | Hazard log started, needs a Clinical Safety Officer | Founder + CSO | [clinical-safety/hazard-log.md](clinical-safety/hazard-log.md) |
| Security gaps blocking Cyber Essentials and DSPT | 5 open (two-step login and backups fixed in code) | Engineering | [security-gaps.md](security-gaps.md) |
| ICO registration | Not started | Founder | Checklist below |
| Cyber Essentials | Not started | Founder | Checklist below |
| DSPT | Not started | Founder | Checklist below |
| Insurance | Not started | Founder | Checklist below |
| NHS DSCR Assured Solutions List | Not started (after the above) | Founder | Checklist below |

## Founder checklist

These need a person with authority to sign for the company, and usually a payment.

1. **Register with the ICO as a data controller.** Cura is a controller for its own staff and prospect data, and a processor for care homes' resident data. Register at ico.org.uk ("Pay the data protection fee"). Most small companies fall in tier 1 (about £52 a year; check the current fee on the ICO site). Put the registration number in the privacy policy and on `/security`.
2. **Confirm where production data is hosted.** The backend runs on Railway. Check the region of the Railway project and its Postgres volume. If it is outside the UK, either move to a UK/EU region or update the privacy policy and DPA to say where data is and what transfer safeguard applies. See [subprocessors.md](subprocessors.md).
3. **Sign data processing terms with OpenAI and Anthropic** (both offer DPAs for API customers) and record the UK transfer mechanism each uses (UK IDTA or the UK Addendum to the EU SCCs). Turn off any optional data retention or training settings in each account.
4. **Book Cyber Essentials.** Apply through a certification body listed by IASME (iasme.co.uk). Fix the items in [security-gaps.md](security-gaps.md) marked "Cyber Essentials" first: multi-factor authentication for staff accounts is the one most likely to fail. Budget about £320 + VAT for a micro business; Plus costs more and needs an on-site or remote audit.
5. **Register for the DSPT** at dsptoolkit.nhs.uk as a supplier. If Cura has no ODS code, the registration process issues one. Complete the assessment to "Standards Met". The evidence it asks for maps closely to the files in this folder.
6. **Appoint a Clinical Safety Officer.** DCB0129 requires a named, registered clinician (nurse, doctor or pharmacist) with clinical risk management training. Contract CSOs are available; give them [clinical-safety/hazard-log.md](clinical-safety/hazard-log.md) as the starting point.
7. **Insurance.** Professional indemnity (covering software errors) and cyber liability. Larger groups will ask for certificates.
8. **Solicitor review of the DPA and terms.** The draft DPA here follows UK GDPR Article 28 but has not been reviewed by a lawyer.
9. **Then apply to the DSCR Assured Solutions List** (adultsocialcare.standards.nhs.uk). It needs the items above plus GP Connect integration and the adult social care data standards.

## Rules for sales and marketing

- Never say or imply Cura holds a certification before the certificate is issued. "In progress" is fine and honest.
- No customer counts, testimonials or case studies unless they are real and the customer has agreed in writing.
- Cura checks allergies, doses already given and PRN limits. It does **not** check drug–drug interactions. Do not demo or claim interaction checking until a licensed drug database (such as dm+d with an interaction dataset) is integrated and clinically safety-assessed.
