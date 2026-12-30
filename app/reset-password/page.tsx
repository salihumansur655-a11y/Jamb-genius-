"use client";

import Link from "next/link";
import { FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getSupabase } from "@/lib/supabase";

const MIN_LENGTH = 6;

type Status = "checking" | "ready" | "no-session" | "done";

export default function ResetPasswordPage() {
  const router = useRouter();

  const [status, setStatus] = useState<Status>("checking");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let active = true;

    Promise.resolve()
      .then(() => getSupabase().auth.getSession())
      .then(({ data }) => {
        if (active) setStatus(data.session ? "ready" : "no-session");
      })
      .catch(() => {
        if (active) setStatus("no-session");
      });

    return () => {
      active = false;
    };
  }, []);

  async function submit(e: FormEvent) {
    e.preventDefault();
    setError("");

    if (password.length < MIN_LENGTH) {
      setError(`Password must be at least ${MIN_LENGTH} characters.`);
      return;
    }
    if (password !== confirm) {
      setError("Passwords don't match.");
      return;
    }

    setBusy(true);

    try {
      const supabase = getSupabase();
      const { error } = await supabase.auth.updateUser({ password });

      if (error) {
        if (error.code === "same_password") {
          throw new Error(
            "Your new password must be different from your old one."
          );
        }
        throw error;
      }

      await supabase.auth.signOut({ scope: "others" });

      setStatus("done");
      setTimeout(() => {
        router.push("/dashboard");
        router.refresh();
      }, 1800);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Couldn't update your password."
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="container form-wrap">
      <section className="card form-card">
        <Link className="brand" href="/">
          JAMB <span>Genius</span>
        </Link>

        {status === "checking" && (
          <>
            <h1>Choose a new password</h1>
            <p className="muted" role="status">
              Checking your reset link...
            </p>
          </>
        )}

        {status === "no-session" && (
          <>
            <h1>Reset link needed</h1>
            <div className="notice error" role="alert">
              Your reset link is missing, already used, or expired.
            </div>
            <div className="actions">
              <Link className="button" href="/forgot-password">
                Request new reset link
              </Link>
              <Link className="button secondary" href="/login">
                Log in
              </Link>
            </div>
          </>
        )}

        {status === "done" && (
          <>
            <h1>Password updated</h1>
            <div className="notice" role="status">
              Your password has been changed and other devices have been
              signed out. Taking you to your dashboard...
            </div>
          </>
        )}

        {status === "ready" && (
          <>
            <h1>Choose a new password</h1>
            <p className="muted">
              Pick something you haven&apos;t used before. You&apos;ll stay
              signed in on this device.
            </p>

            {error && (
              <div className="notice error" role="alert">
                {error}
              </div>
            )}

            <form onSubmit={submit}>
              <div className="field">
                <label htmlFor="password">
                  New password (at least {MIN_LENGTH} characters)
                </label>
                <input
                  id="password"
                  type="password"
                  autoComplete="new-password"
                  minLength={MIN_LENGTH}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>

              <div className="field">
                <label htmlFor="confirm">Confirm new password</label>
                <input
                  id="confirm"
                  type="password"
                  autoComplete="new-password"
                  minLength={MIN_LENGTH}
                  required
                  value={confirm}
                  onChange={(e) => setConfirm(e.target.value)}
                />
              </div>

              <button disabled={busy} style={{ width: "100%" }}>
                {busy ? "Saving..." : "Update password"}
              </button>
            </form>
          </>
        )}
      </section>
    </main>
  );
}
