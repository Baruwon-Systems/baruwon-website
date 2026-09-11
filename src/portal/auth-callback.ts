export type PasswordMode = "invite" | "recovery" | null;

export function readAuthCallback(location: { pathname: string; search: string; hash: string }) {
  const fragment = new URLSearchParams(location.hash.replace(/^#/, ""));
  const query = new URLSearchParams(location.search);
  const hasError = [fragment, query].some(params => params.has("error") || params.has("error_code"));
  const hasTokens = fragment.has("access_token") && fragment.has("refresh_token");
  const type = fragment.get("type");
  const passwordMode: PasswordMode = !hasError && hasTokens && (type === "invite" || type === "recovery") ? type : null;
  return {
    passwordMode,
    errorMessage: hasError ? "This sign-in link is invalid or has expired. Use Forgot password to request a new link." : "",
    // Preserve the fragment on the same origin for the Supabase SDK to consume.
    // No token values are decoded, logged, sent to the backend, or exposed as UI text.
    redirectPath: (hasTokens || hasError) && location.pathname !== "/portal"
      ? `/portal${location.search}${location.hash}` : null,
  };
}
