# SEBENZA Mining AI

A standalone mining intelligence workspace by Matt Group (Pty) Ltd.

## Implemented foundations
- Next.js App Router, TypeScript and Supabase authentication.
- Company workspace onboarding and owner membership creation.
- Company-scoped Row Level Security, private document storage and company invitation codes.\n- Operational audit events for production, equipment, maintenance, ventilation, safety, explosives, corrective actions and document changes.
- Six specialist areas with dedicated operational registers:
  - Mining & production: shift reports, tonnes, development metres, constraints and handover actions.
  - Fleet & engineering: equipment asset register and maintenance work-order records.
  - Ventilation & ground: inspection locations, airflow readings, gas observation fields and action tracking.
  - Safety & compliance: hazards, incidents, near misses, risk assessments, audit findings and corrective actions.
  - Explosives & stores: batch/lot traceability for receipt, issue, return, transfers and reconciliation records, plus a verified-stock balance view.
  - Mine knowledge: private document library and text/Markdown/CSV chunk indexing.
- Status tracking, search, refresh and company-scoped records.
- Authenticated server-side AI endpoint using Vercel AI Gateway, with retrieval limited to the signed-in company's indexed knowledge chunks and source-document citations.

## Configuration required
Set these as Vercel environment variables:
```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=
AI_GATEWAY_API_KEY=
```
The Supabase URL and publishable key are already configured for this project. Add `AI_GATEWAY_API_KEY` privately in Vercel Project Settings → Environment Variables, then redeploy to enable live AI answers. Never commit provider secrets or Supabase secret/service-role keys.

## Current processing limitations
- Text, Markdown and CSV uploads are extracted and indexed in the browser.
- PDF and Office documents can be uploaded to private storage, but their text is not yet extracted/indexed. A document parsing service is still required.
- User invitations, granular team administration, configurable approval routing and formal statutory sign-off remain to be implemented.
- Explosives records provide traceable movement logs; they do not calculate legally authorised stock limits or replace statutory magazine books and authorisations.
- AI is decision support only. Mine procedures, statutory requirements and technical decisions must be verified by authorised mine personnel.

## Local development
```bash
npm install
npm run dev
``
