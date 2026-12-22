# Sub-processors and data flows

Every outside service that stores or receives personal data from Cura. Care homes are entitled to this list under UK GDPR Article 28, and the DPA refers to it.

Built from the code on 22 December 2026. Items marked **confirm** need checking in the service's account settings before this list is sent to a customer.

| Sub-processor | What it does for Cura | Personal data it receives | Where | Transfer safeguard |
| --- | --- | --- | --- | --- |
| Railway | Hosts the backend, Postgres database and Redis | All resident, staff and family records | **Confirm region** of the project and database volume | None needed if UK; UK adequacy if EU; IDTA or UK Addendum if US |
| OpenAI | AI chat, care plan drafts, risk scores, compliance gap report, prescription photo transcription (frontend routes under `src/app/api/ai/`) | Resident names, ages, rooms, conditions, medications, care notes; photos of prescriptions | United States | **Confirm** OpenAI DPA signed and UK transfer mechanism |
| Anthropic | AI chat, care plan summaries, risk scoring (backend `apps/ai_assistant/services.py`) | Resident names, ages, conditions, medications, risk scores | United States | **Confirm** Anthropic DPA signed and UK transfer mechanism |
| Sentry | Error monitoring, frontend and backend, only when a DSN is set | Error details, which can include request data. Backend runs with `send_default_pii=False` | **Confirm** (Sentry offers US and EU data regions) | **Confirm** |
| Email provider | Password resets and notifications (SMTP settings in `EMAIL_HOST`) | Staff and family names and email addresses | **Confirm** which provider is used in production | **Confirm** |
| GitHub | Source code and container images (GHCR) | None. No personal data should be in code or images | — | — |

## Data flow summary

1. Staff, family members and partner systems use the Next.js frontend, which talks to the Django API over HTTPS.
2. The API stores records in Postgres. Redis holds background job queues and cache entries.
3. AI features send the minimum context each prompt is written with, which currently **includes resident names**, to OpenAI or Anthropic, and receive generated text back.
4. Errors may be sent to Sentry when it is configured.
5. Email goes out through the configured SMTP provider.

## Recommended changes

- **Stop sending resident names to AI providers.** The prompts work as well with "the resident" or initials. This removes direct identifiers from the US transfers and makes the DPIA much easier. Prescription photos still contain names, so that feature needs its own DPIA entry.
- **Pick one AI provider** for production unless there is a reason to keep both. Each one adds a sub-processor, a DPA and a transfer assessment.
- Write a short DPIA covering the AI features. Care homes will ask for it, and the DSPT asks whether one exists.
