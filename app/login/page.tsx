
"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { getSupabase } from "@/lib/supabase";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    setMessage("");

    try {
      const { error } = await getSupabase().auth.signInWithPassword({
        email,
        password,
      });

      if (error) throw error;

      router.push("/dashboard");
      router.refresh();
    } catch (err) {
      setMessage(
        err instanceof Error ? err.message : "Login failed."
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

        <h1>Welcome back</h1>

        <p className="muted">
          Log in to continue your preparation.
        </p>

        {message && (
          <div className="notice error">{message}</div>
        )}

        <form onSubmit={submit}>
          <div className="field">
            <label htmlFor="email">Email address</label>

            <input
              id="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="field">
            <div className="field-row">
              <label htmlFor="password">Password</label>
              <Link href="/forgot-password" className="field-link">
                Forgot password?
              </Link>
            </div>

            <input
              id="password"
              type="password"
              autoComplete="current-password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button disabled={busy} style={{ width: "100%" }}>
            {busy ? "Logging in..." : "Log in"}
          </button>
        </form>

        <p className="muted">
          New here?{" "}
          <Link href="/register" style={{ color: "var(--blue)" }}>
            Create an account
          </Link>
        </p>
      </section>
    </main>
  );
}
