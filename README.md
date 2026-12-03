# SEBENZA Mining AI

A standalone mining intelligence workspace by Matt Group (Pty) Ltd.

## Implemented foundations

- Next.js App Router, TypeScript and Supabase authentication.
- Company workspace onboarding and owner membership creation.
- Company-scoped Row Level Security, private document storage and company invitation codes.
- Operational audit events for production, equipment, maintenance, ventilation, safety, explosives, corrective actions and document changes.
- Six specialist areas with dedicated operational registers:
  - Mining & production: shift reports, tonnes, development metres, constraints and handover actions.
  - Fleet & engineering: equipment asset register and maintenance work-order records.
  - Ventilation & ground: inspection locations, airflow readings, gas observation fields and action tracking.
  - Safety & compliance: hazards, incidents, near misses, risk assessments, audit findings and corrective actions.
  - Explosives & stores: batch/lot traceability for receipt, issue, return, transfers and reconciliation records, plus a verified-stock balance view.
  - Mine knowledge: private document library and searchable company knowledge.
- PDF and Office text extraction and indexing through the authenticated server-side document processor (PDF, DOCX, PPTX, XLSX, ODT, ODS, ODP, RTF and EPUB formats supported by the parser).
- Text, Markdown and CSV extraction and indexing.
- Authenticated server-side AI endpoint using Vercel AI Gateway, with retrieval limited to the signed-in company's indexed knowledge chunks and source-document citations.
- Vercel AI Gateway production authentication configured for Vercel OIDC; a long-lived AI Gateway key is optional for local development.

## Configuration

The Supabase URL and publishable key are configured in Vercel.

Production uses Vercel's OIDC token for AI Gateway authentication. For local development outside `vercel dev`, optionally set `AI_GATEWAY_API_KEY` in an uncommitted `.env.local` file. Never commit provider secrets or Supabase secret/service-role keys.

## Security and operational limitations

- Supabase leaked-password protection is not enabled. The Supabase organization is currently on the Free plan; Supabase documents this protection as available on Pro and above.
- Scanned/image-only PDFs may not contain extractable text. OCR is not enabled, so those files require OCR before they can be searched.
- User invitations and company roles are implemented, but configurable approval routing and formal statutory sign-off remain to be implemented.
- Explosives records provide traceable movement logs; they do not calculate legally authorised stock limits or replace statutory magazine books and authorisations.
- AI is decision support only. Mine procedures, statutory requirements and technical decisions must be verified by authorised mine personnel.

## Local development

```bash
npm install
npm run dev
```
