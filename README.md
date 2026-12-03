# SEBENZA Mining AI

Standalone mining intelligence workspace by Matt Group (Pty) Ltd.

## Current implementation
- Next.js App Router + TypeScript.
- Supabase email/password authentication.
- Company workspace onboarding with an owner membership created by a database trigger.
- Six mining discipline workspaces: mining & production, fleet & engineering, ventilation & ground, safety & compliance, explosives & stores, and mine knowledge.
- Operational records can be created, searched, listed and moved through status states.
- Company-scoped row-level security on database tables.
- Private company document storage bucket with company-folder access policies.
- Audit event, AI conversation, document and knowledge-chunk data structures.

## Not yet enabled
- Live AI answers: configure `AI_GATEWAY_API_KEY` as a server-only Vercel environment variable before enabling the AI endpoint.
- Document text extraction, chunking, embeddings and source-cited retrieval.
- Fully specialised field sets and approval workflows for each mining discipline.
- Team invitations, granular permission administration and audit-event automation.
- End-to-end browser tests using a real mine account.

The workspace currently provides a secure operational-record foundation. Do not treat it as a certified mine-control system or a substitute for approved mine procedures and authorised technical decisions.

## Environment
Set these in Vercel (and in a local `.env.local` for development):
```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=
AI_GATEWAY_API_KEY=
```
Never expose provider secrets or Supabase secret/service-role keys in browser code or commit them to Git.

## Local development
```bash
npm install
npm run dev
``
