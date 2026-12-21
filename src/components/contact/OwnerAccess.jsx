import { useId, useState } from "react";

const input =
  "w-full rounded-2xl border border-line bg-surface px-4 py-2.5 text-sm text-fg placeholder:text-faint focus-visible:outline-2 focus-visible:outline-accent";
const linkBtn =
  "rounded-full px-3 py-1.5 text-xs font-medium text-muted transition-colors hover:bg-surface hover:text-fg focus-visible:outline-2 focus-visible:outline-accent";

export default function OwnerAccess({ mode, identity, onLogin, onLogout }) {
  const uid = useId();
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      await onLogin(email.trim(), password);
      setOpen(false);
      setPassword("");
    } catch {
      setError("Couldn't sign in. Check your email and password.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="mt-6 border-t border-line pt-4">
      {identity.isOwner ? (
        <div className="flex items-center justify-between gap-3 text-xs text-muted">
          <span>Signed in as owner</span>
          <button type="button" onClick={onLogout} className={linkBtn}>
            Sign out
          </button>
        </div>
      ) : mode === "local" ? (
        <button type="button" onClick={() => onLogin()} className={linkBtn}>
          Owner login (demo)
        </button>
      ) : !open ? (
        <button type="button" onClick={() => setOpen(true)} className={linkBtn}>
          Owner login
        </button>
      ) : (
        <form onSubmit={submit} className="grid gap-3 sm:grid-cols-[1fr_1fr_auto] sm:items-center">
          <div>
            <label htmlFor={`${uid}-email`} className="sr-only">
              Email
            </label>
            <input
              id={`${uid}-email`}
              type="email"
              required
              autoComplete="username"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email"
              className={input}
            />
          </div>
          <div>
            <label htmlFor={`${uid}-password`} className="sr-only">
              Password
            </label>
            <input
              id={`${uid}-password`}
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              className={input}
            />
          </div>
          <div className="flex items-center gap-2">
            <button
              type="submit"
              disabled={busy}
              className="rounded-full bg-inverse px-5 py-2.5 text-sm font-medium text-inverse-fg transition-colors hover:bg-inverse-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:opacity-50"
            >
              {busy ? "Signing in…" : "Sign in"}
            </button>
            <button type="button" onClick={() => setOpen(false)} className={linkBtn}>
              Cancel
            </button>
          </div>
          {error && (
            <p role="alert" className="text-sm text-red-500 sm:col-span-3">
              {error}
            </p>
          )}
        </form>
      )}
    </div>
  );
}