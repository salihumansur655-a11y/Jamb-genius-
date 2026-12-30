"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { getSupabase } from "@/lib/supabase";
import { getAuthCallbackUrl } from "@/lib/auth-redirect";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [sentTo, setSentTo] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError("");

    try {
      const { error } = await getSupabase().auth.resetPasswordForEmail(
        email.trim(),
        { redirectTo: getAuthCallbackUrl() }
      );

      if (error) {
        if (error.status === 429 || error.code === "over_email_send_rate_limit") {
          setError(
            "Too many reset requests. Please wait a few minutes and try again."
          );
          return;
        }
        if (error.code === "email_address_invalid") {
          setError("Please enter a valid email address.");
          return;
        }
        throw error;
      }

      setSentTo(email.trim());
    } catch {
      setError("We couldn't send the reset email. Please try again shortly.");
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

        <h1>Reset your password</h1>

        {sentTo ? (
          <>
            <div className="notice" role="status">
              If an account exists for <strong>{sentTo}</strong>, we&apos;ve
              sent a link to reset your password. The link expires in 1 hour.
            </div>

            <p className="muted">
              Didn&apos;t get it? Check your spam folder, or{" "}
              <button
                type="button"
                className="link-button"
                onClick={() => setSentTo("")}
              >
                try a different email
              </button>
              .
            </p>
          </>
        ) : (
          <>
            <p className="muted">
              Enter the email you registered with and we&apos;ll send you a
              link to choose a new password.
            </p>

            {error && (
              <div className="notice error" role="alert">
                {error}
              </div>
            )}

            <form onSubmit={submit}>
              <div className="field">
                <label htmlFor="email">Email address</label>

                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <button disabled={busy} style={{ width: "100%" }}>
                {busy ? "Sending link..." : "Send reset link"}
              </button>
            </form>
          </>
        )}

        <p className="muted">
          Remembered it?{" "}
          <Link href="/login" style={{ color: "var(--blue)" }}>
            Back to log in
          </Link>
        </p>
      </section>
    </main>
  );
}
