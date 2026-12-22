# Clinical safety hazard log (DCB0129) — draft

**Status: draft for review by Cura's Clinical Safety Officer (not yet appointed).** Ratings below are proposals, not a signed-off assessment. Nothing here may be quoted to customers as a completed safety case.

Started 22 December 2026 from a review of the code. Covers medication (eMAR and PRN), care records and AI features.

## How to rate

Severity and likelihood use the DCB0129 five-point scales. Risk = the matrix cell for that pair.

- **Severity:** 1 Minor · 2 Significant · 3 Considerable · 4 Major · 5 Catastrophic
- **Likelihood:** 1 Very low · 2 Low · 3 Medium · 4 High · 5 Very high
- **Risk:** 1 Acceptable · 2 Acceptable where cost of further reduction outweighs benefit · 3 Undesirable, needs CSO sign-off · 4 Unacceptable · 5 Unacceptable

## Hazards

| ID | Hazard | Cause (from the code) | Effect on the resident | Existing controls | Initial S / L / Risk | Further controls proposed |
| --- | --- | --- | --- | --- | --- | --- |
| H01 | Drug given to a resident with a known allergy | Allergy matching is by text: allergen name, first word of the drug, and a built-in list of common UK drug classes (`apps/medications/safety.py`). A misspelt allergen, a brand name or a class not on the list will not match | Allergic reaction, up to anaphylaxis | Check runs before every MAR and PRN record. Severe and anaphylactic allergies cannot be overridden. Overrides need a reason and notify managers | 5 / 2 / 3 | Map drugs and allergens to dm+d codes. Pick allergens from a coded list, not free text. Show the allergy banner on every dose screen, whether or not a match is found |
| H02 | Interacting drugs given together | Cura does **not** check drug–drug interactions | Bleeding, toxicity, reduced effect | None in software. Relies on the prescriber and pharmacy | 4 / 3 / 4 | State clearly in the product and training that interactions are not checked. Integrate a licensed interaction dataset before ever claiming it |
| H03 | Scheduled dose given twice | Two staff record the same dose, or a dose is re-recorded | Overdose | Re-recording a dose already marked given is blocked. A second dose within the duplicate window warns and needs a reason | 4 / 2 / 3 | Show who gave the last dose and when on the dose screen |
| H04 | PRN dose given too often | PRN maximum written as an amount ("4g in 24h") is not parsed, so only count-based limits ("4 doses") are enforced. No protocol = no check | Overdose (for example paracetamol) | Minimum interval and count-based 24-hour maximum enforced when a PRN protocol exists | 4 / 3 / 4 | Store PRN maximum as a number plus unit and enforce amounts. Require a protocol before any PRN can be given |
| H05 | Scheduled dose missed and not noticed | Overdue alerts come from a Celery job every 15 minutes, 60 minutes after the dose time. If the worker is down, no alerts | Missed treatment | Alerts to nurses and managers once per overdue dose | 3 / 3 / 3 | Monitor the Celery worker and alert Cura if it stops. Show overdue doses on the dashboard without relying on the job |
| H06 | Wrong medication details from an AI-read prescription | Prescription photos are transcribed by an AI model (`src/app/api/ai/transcribe-prescription`), which can misread drug, dose or frequency | Wrong drug or dose given | The AI only pre-fills the add-medication form (`MedicationsClient.tsx`); a person must submit it. Nothing forces a field-by-field check or records who checked | 5 / 2 / 3 | Never save AI-transcribed medication without a named nurse confirming each field against the original. Log who confirmed it |
| H07 | Misleading AI risk score or care plan draft | AI output can be wrong or out of date | Wrong level of care, missed risk | Prompts tell the model not to invent clinical information. Outputs are drafts | 3 / 3 / 3 | Label all AI output as a draft. Require a named staff member to accept it. Never let an AI score replace a validated tool (Waterlow, MUST, falls risk) |
| H08 | Care record shown for the wrong resident | Similar names, wrong selection on a shared device | Care given based on someone else's needs | Resident name and room on each screen | 4 / 2 / 3 | Show resident photo on medication screens. Confirm identity before each dose |
| H09 | Records unavailable during an outage | Hosting, database or network failure | Staff cannot see medication due or allergies | Status page with live checks | 4 / 2 / 3 | Printable or offline MAR for each round. Backup and restore plan (see [security-gaps.md](../security-gaps.md)) |
| H10 | Records lost | Hosting or storage failure, or accidental deletion | Loss of medication history, allergies, care plans | Nightly off-site backups of the database and uploads with a tested restore command (`docs/compliance/backups.md`). Not live until the production bucket is configured | 4 / 2 / 3 | Automated backups with tested restores |

## Next steps for the Clinical Safety Officer

1. Verify each cause against the running system, not just this description.
2. Confirm or change the ratings, and add hazards from a workshop with a nurse and a care manager.
3. Write the Clinical Safety Case Report (scope, intended use, the hazard log summary, residual risk and the CSO's statement).
4. Agree the safety-related release process: hazard log reviewed for every change that touches medication or AI.
