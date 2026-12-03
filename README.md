# SEBENZA Mining AI

Standalone mining intelligence assistant by Matt Tech Solutions.

## Phase 1 foundation
- Next.js App Router + TypeScript
- Responsive mining-focused workspace dashboard
- Navigation shell and AI assistant interaction preview
- Project metadata and environment-variable template

The assistant currently uses a clearly labelled local preview state. It does not call an AI model, authenticate users, or store documents yet.

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000.

## Next phases
1. Connect Supabase Auth, database and private company workspaces.
2. Add the AI chat endpoint using the current Vercel AI SDK and a selected model provider.
3. Add private document storage, text extraction, embeddings and retrieval with source citations.
4. Add role-based access, audit logging, rate limits and production safeguards.

## Environment
Copy `.env.example` to `.env.local` when configuring services. Never commit secrets.