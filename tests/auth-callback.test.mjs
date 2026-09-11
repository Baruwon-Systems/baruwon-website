import test from "node:test";
import assert from "node:assert/strict";
import { readAuthCallback } from "../src/portal/auth-callback.ts";

const invitation = "#access_token=synthetic-access&refresh_token=synthetic-refresh&type=invite";

test("default Site URL invitation reaches the portal with its session fragment intact", () => {
  const result = readAuthCallback({ pathname: "/", search: "", hash: invitation });
  assert.equal(result.passwordMode, "invite");
  assert.equal(result.redirectPath, "/portal" + invitation);
  assert.equal(result.errorMessage, "");
});

test("password recovery retains its distinct flow before the SDK consumes the fragment", () => {
  const result = readAuthCallback({ pathname: "/", search: "", hash: invitation.replace("invite", "recovery") });
  assert.equal(result.passwordMode, "recovery");
  assert.ok(result.redirectPath.startsWith("/portal#"));
});

test("a portal callback does not cause a redirect loop", () => {
  assert.equal(readAuthCallback({ pathname: "/portal", search: "", hash: invitation }).redirectPath, null);
});

test("ordinary navigation and a flow label alone do not start password setup", () => {
  for (const hash of ["", "#about", "#type=invite"]) {
    const result = readAuthCallback({ pathname: "/", search: "", hash });
    assert.equal(result.passwordMode, null);
    assert.equal(result.redirectPath, null);
  }
});

test("email verification routes to the portal without forcing a password change", () => {
  const result = readAuthCallback({ pathname: "/", search: "", hash: invitation.replace("invite", "signup") });
  assert.equal(result.passwordMode, null);
  assert.ok(result.redirectPath.startsWith("/portal#"));
});

test("expired invitations show a fixed error without echoing URL contents", () => {
  for (const queryError of [false, true]) {
    const error = "error=access_denied&error_code=otp_expired&error_description=PRIVATE_OR_UNTRUSTED_TEXT";
    const result = readAuthCallback({ pathname: "/", search: queryError ? "?" + error : "", hash: queryError ? "" : "#" + error });
    assert.equal(result.passwordMode, null);
    assert.match(result.errorMessage, /expired/);
    assert.ok(!result.errorMessage.includes("PRIVATE_OR_UNTRUSTED_TEXT"));
  }
});
