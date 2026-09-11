import { useEffect, useRef, useState, type FormEvent } from "react";
import type { Session } from "@supabase/supabase-js";
import { api, supabase, portalConfigured, authCallback, PortalError, type Profile, type Workspace, type Document, type Answer } from "../portal/client";
import type { PasswordMode } from "../portal/auth-callback";
import "../portal/portal.css";

const callback = () => `${window.location.origin}/portal`;
const message = (error: unknown) => error instanceof Error ? error.message : "Something went wrong. Please try again.";

export function Portal() {
  const [session, setSession] = useState<Session | null>(null);
  const [starting, setStarting] = useState(true);
  const [profile, setProfile] = useState<Profile | null>(null);
  const accountId = useRef("");
  const [error, setError] = useState("");
  const [passwordMode, setPasswordMode] = useState<PasswordMode>(authCallback.passwordMode);
  const [accountNotice, setAccountNotice] = useState("");

  async function refresh() {
    const requestedAccount = accountId.current;
    setError("");
    try {
      const next = await api<Profile>("/me");
      if (accountId.current === requestedAccount) setProfile(next);
    } catch (e) {
      if (accountId.current === requestedAccount) { setProfile(null); setError(message(e)); }
    }
  }

  useEffect(() => {
    if (!supabase) { setStarting(false); return; }
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, next) => {
      if (accountId.current !== (next?.user.id ?? "")) setProfile(null);
      accountId.current = next?.user.id ?? "";
      setSession(next); setStarting(false);
      if (event === "PASSWORD_RECOVERY") setPasswordMode("recovery");
      if (event === "SIGNED_OUT") { setPasswordMode(null); setAccountNotice(""); }
      if (!next) setProfile(null);
    });
    void supabase.auth.getSession().then(({ data, error }) => {
      accountId.current = data.session?.user.id ?? "";
      setSession(data.session); setStarting(false);
      if (error) setError(error.message);
    });
    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => { if (session && !passwordMode) void refresh(); }, [session?.user.id, passwordMode]);

  return <section className="portal mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
    <div className="portal-heading"><div><p className="portal-eyebrow">CLIENT PORTAL</p>
      <h1>Your company’s knowledge, ready to use.</h1>
      <p className="portal-muted">A private workspace for your documents and their answers.</p></div>
      {session && <button className="portal-secondary" onClick={async () => {
        const result = await supabase!.auth.signOut({ scope: "local" });
        if (result.error) setError(result.error.message);
      }}>Sign out</button>}
    </div>
    {accountNotice && <p className="portal-notice" role="status">{accountNotice}</p>}
    {!session && (authCallback.errorMessage || error) && <p className="portal-notice" role="alert">{authCallback.errorMessage || error}</p>}
    {!portalConfigured ? <div className="portal-card"><h2>Client access is being prepared</h2>
      <p>We’re finishing the sign-in setup. For access, contact <a href="mailto:contact@baruwonsystems.com">contact@baruwonsystems.com</a>.</p></div>
    : starting ? <p role="status">Loading your account…</p>
    : passwordMode && session ? <PasswordSetup mode={passwordMode} email={session.user.email ?? "your account"} done={() => {
      setPasswordMode(null); setAccountNotice("Password saved. Your account is ready to sign in with email and password.");
      window.history.replaceState(null, "", "/portal");
    }} />
    : !session ? <AuthForm />
    : <>
      {error && <div className="portal-notice" role="alert">{error} <button onClick={refresh}>Try again</button></div>}
      {!profile && !error && <p role="status">Loading your workspace…</p>}
      {profile?.preview && <p className="portal-notice">Preview mode: answers use a demonstration model. Use sample documents only.</p>}
      {profile?.role === "owner" ? <ApprovalDashboard />
      : profile && !profile.workspace ? <WorkspaceRequest onSaved={refresh} />
      : profile?.workspace?.status === "active" ? <ActiveWorkspace key={profile.workspace.id} profile={profile} refresh={refresh} />
      : profile?.workspace ? <div className="portal-card">
        <span className={`portal-status ${profile.workspace.status}`}>{profile.workspace.status}</span>
        <h2>{profile.workspace.status === "pending" ? "Your request is awaiting approval" : profile.workspace.status === "suspended" ? "Your workspace is paused" : "Your request was not approved"}</h2>
        <p>{profile.workspace.company_name}</p>
        <p className="portal-muted">{profile.workspace.status === "pending" ? "Baruwon will review your company and intended use. Once approved, you can upload documents and use the assistant yourself." : "Contact Baruwon to discuss access to your workspace."}</p>
        <button onClick={refresh}>Check status</button>
        <a className="portal-text-link" href="mailto:contact@baruwonsystems.com">Contact Baruwon</a>
      </div> : null}
    </>}
  </section>;
}

function AuthForm() {
  const [mode, setMode] = useState<"login" | "register" | "reset">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");
  async function submit(event: FormEvent) {
    event.preventDefault(); setBusy(true); setNotice("");
    try {
      if (mode === "register") {
        const result = await supabase!.auth.signUp({ email, password, options: { emailRedirectTo: callback() } });
        if (result.error) throw result.error;
        setNotice("Check your email for a verification link. After verifying, sign in here to request your company’s workspace.");
      } else if (mode === "reset") {
        const result = await supabase!.auth.resetPasswordForEmail(email, { redirectTo: callback() });
        if (result.error) throw result.error;
        setNotice("If an account exists for that address, a password reset link will arrive by email.");
      } else {
        const result = await supabase!.auth.signInWithPassword({ email, password });
        if (result.error) throw result.error;
      }
    } catch(e) { setNotice(message(e)); }
    finally { setBusy(false); }
  }
  function switchMode(next: typeof mode) { setMode(next); setNotice(""); setPassword(""); }
  return <div className="portal-auth-grid"><div className="portal-card">
    <h2>{mode === "login" ? "Welcome back" : mode === "register" ? "Create your account" : "Reset your password"}</h2>
    <form onSubmit={submit}>
      <label>Email<input type="email" autoComplete="email" required maxLength={254} value={email} onChange={e => setEmail(e.target.value)} /></label>
      {mode !== "reset" && <label>Password<input type="password" autoComplete={mode === "login" ? "current-password" : "new-password"}
        required minLength={mode === "register" ? 12 : 1} maxLength={128} value={password} onChange={e => setPassword(e.target.value)} />
        {mode === "register" && <small>Use at least 12 characters.</small>}</label>}
      <button disabled={busy}>{busy ? "Please wait…" : mode === "login" ? "Sign in" : mode === "register" ? "Create account" : "Send reset link"}</button>
    </form>
    {notice && <p className="portal-notice" role="status">{notice}</p>}
    <div className="portal-links">
      <button className="portal-link" onClick={() => switchMode(mode === "login" ? "register" : "login")}>{mode === "login" ? "New here? Create an account" : "Back to sign in"}</button>
      {mode === "login" && <button className="portal-link" onClick={() => switchMode("reset")}>Forgot password?</button>}
    </div>
  </div><aside className="portal-intro"><p className="portal-eyebrow">GETTING STARTED</p><h2>From documents to answers.</h2>
    <ol><li><strong>Create an account</strong><p>Verify your email and tell us about your company.</p></li>
      <li><strong>Baruwon reviews your request</strong><p>Your workspace activates after owner approval.</p></li>
      <li><strong>Work independently</strong><p>Upload your documents and ask questions with source references.</p></li></ol>
  </aside></div>;
}

function PasswordSetup({ mode, email, done }: { mode: Exclude<PasswordMode, null>; email: string; done: () => void }) {
  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  return <form className="portal-card" onSubmit={async e => {
    e.preventDefault(); setBusy(true); setError("");
    if (password !== confirmation) { setError("The passwords do not match."); setBusy(false); return; }
    try { const { error } = await supabase!.auth.updateUser({ password }); if (error) throw error; done(); }
    catch (e) { setError(message(e)); } finally { setBusy(false); }
  }}><h2>{mode === "invite" ? "Accept your invitation" : "Choose a new password"}</h2>
    <p>{email}</p><p className="portal-muted">{mode === "invite" ? "Your invitation has been verified. Set a password to finish your account setup." : "Choose a password with at least 12 characters."}</p>
    <label>New password<input type="password" autoComplete="new-password" required minLength={12} maxLength={128} value={password} onChange={e => setPassword(e.target.value)} /></label>
    <label>Confirm password<input type="password" autoComplete="new-password" required minLength={12} maxLength={128} value={confirmation} onChange={e => setConfirmation(e.target.value)} /></label>
    <button disabled={busy}>{busy ? "Saving…" : mode === "invite" ? "Set password" : "Update password"}</button>{error && <p role="alert">{error}</p>}</form>;
}

function WorkspaceRequest({ onSaved }: { onSaved: () => Promise<void> }) {
  const [company, setCompany] = useState(""); const [useCase, setUseCase] = useState("");
  const [error, setError] = useState(""); const [busy, setBusy] = useState(false);
  return <form className="portal-card" onSubmit={async e => {
    e.preventDefault(); setBusy(true); setError("");
    try { await api("/workspaces", { method: "POST", body: JSON.stringify({ company_name: company, use_case: useCase }) }); await onSaved(); }
    catch(e) { setError(message(e)); } finally { setBusy(false); }
  }}><h2>Request your company’s workspace</h2><p className="portal-muted">We’ll review your request before enabling document and assistant access.</p>
    <label>Company name<input required minLength={2} maxLength={120} value={company} onChange={e => setCompany(e.target.value)} /></label>
    <label>What would you like to use Baruwon for?<textarea required minLength={10} maxLength={2000} rows={4} value={useCase} onChange={e => setUseCase(e.target.value)} placeholder="For example, helping our team find answers in internal procedures." /></label>
    <button disabled={busy}>{busy ? "Submitting…" : "Submit for approval"}</button>{error && <p role="alert">{error}</p>}
  </form>;
}

function ApprovalDashboard() {
  const [rows, setRows] = useState<Workspace[]>([]); const [error, setError] = useState("");
  const [busy, setBusy] = useState(false); const [notice, setNotice] = useState("");
  const [review, setReview] = useState<{ workspace: Workspace; status: "active" | "rejected" | "suspended" } | null>(null);
  const [reason, setReason] = useState("");
  async function refresh() { setError(""); try { setRows(await api<Workspace[]>("/admin/workspaces")); } catch(e) { setError(message(e)); } }
  useEffect(() => { void refresh(); }, []);
  return <div className="portal-card"><div className="portal-heading"><div><h2>Workspace approvals</h2><p className="portal-muted">{rows.filter(w => w.status === "pending").length} pending requests</p></div><button className="portal-secondary" onClick={refresh}>Refresh</button></div>
    {error && <p className="portal-notice" role="alert">{error}</p>}{notice && <p role="status">{notice}</p>}
    {!rows.length && <p>No workspace requests yet.</p>}
    {rows.map(w => <article className="portal-request" key={w.id}><div className="portal-heading"><h3>{w.company_name}</h3><span className={`portal-status ${w.status}`}>{w.status}</span></div>
      <p>{w.email}</p><p className="portal-muted">Requested {new Date(w.created_at).toLocaleDateString()}</p><p className="portal-prewrap">{w.use_case}</p>
      <div className="portal-actions">{(w.status !== "active") && <button onClick={() => { setReview({ workspace: w, status: "active" }); setReason(""); }}>{w.status === "suspended" ? "Resume workspace" : "Review activation"}</button>}
      {w.status === "pending" && <button className="portal-secondary" onClick={() => { setReview({ workspace: w, status: "rejected" }); setReason(""); }}>Decline</button>}
      {w.status === "active" && <button className="portal-secondary" onClick={() => { setReview({ workspace: w, status: "suspended" }); setReason(""); }}>Pause access</button>}</div>
    </article>)}
    {review && <form className="portal-review" onSubmit={async e => {
      e.preventDefault(); setBusy(true); setError("");
      try { await api(`/admin/workspaces/${review.workspace.id}`, { method: "PATCH", body: JSON.stringify({ status: review.status, expected_status: review.workspace.status, reason }) });
        setNotice(`${review.workspace.company_name}: ${review.status === "active" ? "workspace activated" : review.status === "suspended" ? "access paused" : "request declined"}.`); setReview(null); await refresh();
      } catch(e) { setError(message(e)); } finally { setBusy(false); }
    }}><h3>{review.status === "active" ? "Activate" : review.status === "suspended" ? "Pause" : "Decline"} {review.workspace.company_name}?</h3>
      <p>{review.workspace.email}</p><p>{review.status === "active" ? "This client will be able to upload documents and use the assistant independently." : "This client will have no access to documents or the assistant."}</p>
      <label>Internal review note (optional)<textarea maxLength={1000} value={reason} onChange={e => setReason(e.target.value)} /></label>
      <div className="portal-actions"><button disabled={busy}>{busy ? "Saving…" : "Confirm decision"}</button><button type="button" className="portal-secondary" disabled={busy} onClick={() => setReview(null)}>Cancel</button></div>
    </form>}
  </div>;
}

function ActiveWorkspace({ profile, refresh }: { profile: Profile; refresh: () => Promise<void> }) {
  const [docs, setDocs] = useState<Document[]>([]); const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState<Answer | null>(null); const [error, setError] = useState("");
  const [busy, setBusy] = useState(false); const [deleting, setDeleting] = useState<string | null>(null);
  async function failed(e: unknown) {
    setError(message(e));
    if (e instanceof PortalError && [401, 403].includes(e.status)) { setDocs([]); setAnswer(null); await refresh(); }
  }
  async function load() { try { setDocs(await api<Document[]>("/documents")); } catch(e) { await failed(e); } }
  useEffect(() => { void load(); }, []);
  return <><div className="portal-heading"><h2>{profile.workspace!.company_name}</h2><span className="portal-status active">Active workspace</span></div>
    {error && <p className="portal-notice" role="alert">{error}</p>}
    <div className="portal-work-grid"><div className="portal-card"><h3>Your documents</h3>
      <p className="portal-muted">{docs.length} / {profile.limits.documents} documents · {Math.round(profile.limits.storage_bytes / 1048576)} MB total</p>
      <label className="portal-upload">Add a document<input aria-label="Upload document" type="file" accept=".txt,.md,.csv" disabled={busy} onChange={async e => {
        const file = e.target.files?.[0]; e.target.value = ""; if (!file) return;
        if (file.size > 5 * 1048576) { setError("Choose a file smaller than 5 MB."); return; }
        const body = new FormData(); body.append("file", file); setBusy(true); setError(""); setAnswer(null);
        try { setDocs(await api<Document[]>("/documents", { method: "POST", body })); } catch(e) { await failed(e); } finally { setBusy(false); }
      }} /><small>Text, Markdown, or CSV · up to 5 MB per file</small></label>
      <p className="portal-muted">Document text and questions are processed by Baruwon’s configured AI service. Upload only documents you are authorised to share.</p>
      {!docs.length && <p>Add your first document to start asking questions.</p>}
      <ul className="portal-files">{docs.map(d => <li key={d.filename}><span>{d.filename}<small>{Math.ceil(d.size_bytes / 1024)} KB</small></span>
        <button className="portal-link" disabled={busy} onClick={() => setDeleting(d.filename)}>Delete</button></li>)}</ul>
      {deleting && <div className="portal-review"><p>Delete <strong>{deleting}</strong> from your workspace and its search index?</p><div className="portal-actions"><button disabled={busy} onClick={async () => {
        setBusy(true); setError(""); setAnswer(null);
        try { setDocs(await api<Document[]>(`/documents/${encodeURIComponent(deleting)}`, { method: "DELETE" })); setDeleting(null); } catch(e) { await failed(e); } finally { setBusy(false); }
      }}>Delete document</button><button className="portal-secondary" onClick={() => setDeleting(null)}>Cancel</button></div></div>}
    </div><div className="portal-card"><h3>Ask your documents</h3><p className="portal-muted">Up to {profile.limits.questions_per_day} questions per day. Check source references before acting on an answer.</p>
      <form onSubmit={async e => { e.preventDefault(); setBusy(true); setError(""); setAnswer(null);
        try { setAnswer(await api<Answer>("/chat", { method: "POST", body: JSON.stringify({ question }) })); } catch(e) { await failed(e); } finally { setBusy(false); }
      }}><label>Your question<textarea rows={3} required maxLength={1000} value={question} onChange={e => setQuestion(e.target.value)} placeholder="What does our policy say about…?" /></label>
        <button disabled={busy || !docs.length || !question.trim()}>{busy ? "Working…" : "Ask question"}</button></form>
      {answer && <div className="portal-answer" aria-live="polite"><h3>{answer.supported ? "Answer" : "Not found in your documents"}</h3><p className="portal-prewrap">{answer.answer}</p>
        {answer.sources.length > 0 && <div><h4>Sources</h4>{answer.sources.map(s => <details key={s.citation_number}><summary>[{s.citation_number}] {s.source} · {s.chunk_label}</summary><p>{s.snippet}</p></details>)}</div>}
      </div>}
    </div></div></>;
}
