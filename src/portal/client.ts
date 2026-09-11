import { createClient } from "@supabase/supabase-js";
import { readAuthCallback } from "./auth-callback";

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY as string | undefined;
const apiBase = (import.meta.env.VITE_PORTAL_API_URL as string | undefined)?.replace(/\/$/, "");

function isPublicKey(value: string) {
  if (value.startsWith("sb_publishable_")) return true;
  try {
    const payload = value.split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
    return JSON.parse(atob(payload)).role === "anon";
  } catch { return false; }
}

function validOrigin(value: string) {
  try {
    const parsed = new URL(value);
    return value === parsed.origin && (parsed.protocol === "https:" ||
      (parsed.protocol === "http:" && ["localhost", "127.0.0.1"].includes(parsed.hostname)));
  } catch { return false; }
}

export const portalConfigured = !!(url && key && apiBase && validOrigin(url) && validOrigin(apiBase) && isPublicKey(key));
// Capture the flow before the SDK removes its URL fragment. This also routes
// default Site URL callbacks at / to the portal before BrowserRouter mounts.
export const authCallback = readAuthCallback(window.location);
if (portalConfigured && authCallback.redirectPath) {
  window.history.replaceState(null, "", authCallback.redirectPath);
}
export const supabase = portalConfigured ? createClient(url!, key!, {
  auth: { storage: window.sessionStorage, detectSessionInUrl: true, flowType: "implicit" },
}) : null;

export class PortalError extends Error {
  constructor(message: string, public status: number) { super(message); }
}

export async function api<T>(path: string, options: RequestInit = {}): Promise<T> {
  const session = await supabase?.auth.getSession();
  const token = session?.data.session?.access_token;
  if (!token) throw new PortalError("Please sign in again.", 401);
  const headers = new Headers(options.headers);
  headers.set("Authorization", `Bearer ${token}`);
  if (options.body && !(options.body instanceof FormData)) headers.set("Content-Type", "application/json");
  let response: Response;
  try {
    response = await fetch(`${apiBase}/api/portal${path}`, { ...options, headers, cache: "no-store" });
  } catch {
    throw new PortalError("You are signed in. The workspace service is currently unavailable. Please try again shortly.", 503);
  }
  const body = await response.json().catch(() => ({}));
  if (!response.ok) throw new PortalError(typeof body.detail === "string" ? body.detail : "The request could not be completed.", response.status);
  return body as T;
}

export type Workspace = {
  id: string; company_name: string; email: string; use_case: string;
  status: "pending" | "active" | "rejected" | "suspended"; created_at: string;
};
export type Profile = { role: "owner" | "client"; workspace: Workspace | null; preview: boolean;
  limits: { documents: number; storage_bytes: number; questions_per_day: number } };
export type Document = { filename: string; size_bytes: number };
export type Answer = { answer: string; supported: boolean;
  sources: { citation_number: number; title: string; source: string; snippet: string; chunk_label: string }[] };
