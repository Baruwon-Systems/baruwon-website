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

## Local invitation and password setup

For the initial owner setup, run `npm run dev -- --host 127.0.0.1 --port 3000 --strictPort`.
The local portal is `http://localhost:3000/portal`. The local API origin must match:
`PORTAL_WEB_ORIGIN=http://localhost:3000` in the ignored backend `.env.portal`.
This is a local development step; the public portal still needs deployment.

Supabase's default Site URL is `http://localhost:3000`. If an invitation redirects
there while the website is stopped, the browser shows a connection error even if
the invitation token was already accepted by Supabase. Start the website, then
reload the same failed tab to let the SDK consume its existing session fragment.
Do not copy the token-bearing URL into logs or messages. If the link has expired,
use the portal's Forgot password flow to request another link.

The portal now routes authentication callbacks from `/` to `/portal`, preserving
the fragment on the same origin. Invitation and password-recovery sessions present
a password form with confirmation. The SDK processes tokens; the app does not
decode them or send them to the workspace API. After saving, the account can sign
in with email/password. Workspace access still requires its separate owner approval.

In Supabase Authentication > URL Configuration, allow the exact local callback
`http://localhost:3000/portal`. When the public portal is deployed, replace the
default Site URL with `https://www.baruwonsystems.com/portal` and allow that exact
callback. See [Supabase redirect configuration](https://supabase.com/docs/guides/auth/redirect-urls).
`npm run test:auth` runs synthetic regression cases for invitations, recovery,
verification callbacks, normal navigation, and expired links without sending emails.
