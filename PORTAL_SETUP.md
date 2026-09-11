# Approval-gated client portal

The `/portal` page provides account registration and email verification, a company
workspace request, a waiting page, and document questions after owner activation.
The owner sees the approval dashboard at the same URL after signing in. Approval,
decline, pause and resume decisions are enforced by the separate portal API.

Use the matching `internal-rag-platform` branch `codex/client-workspace-approval`.
Its `PORTAL_DEPLOYMENT.md` has the authentication, storage and launch instructions.

Copy `.env.portal.example` to `.env.development.local` for local development, or set its three
values in Vercel. They are public configuration: use only a publishable/anon Supabase
key. Do not expose server/model/service-role credentials. Run Node 24, `npm ci`,
and `npm run build`. Direct page navigation is supported by `vercel.json`.

The configured Supabase project is now reachable: DNS and Auth settings returned
success on 11 September 2026. Email sign-in and required email confirmation are
enabled. The local development connection has been configured. Live signup,
verification/reset email delivery, redirect URLs, owner UUID assignment, and hosting
remain to be verified. Missing production configuration displays a preparation
message. The email inquiry collector remains separate.

The UI accepts TXT/MD/CSV documents; the first version has one account per company
workspace. AI/provider access and storage require the separately hosted API; this
static website alone does not run client workspaces. Client sessions are stored in
sessionStorage. Responses and sources render as text, never untrusted HTML.
