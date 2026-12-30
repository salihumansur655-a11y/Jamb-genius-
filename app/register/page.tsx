"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { getSupabase } from "@/lib/supabase";
import { getAuthCallbackUrl } from "@/lib/auth-redirect";

export default function RegisterPage() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    setMessage("");

    try {
      const { data, error } = await getSupabase().auth.signUp({
        email,
        password,
        options: {
          emailRedirectTo: getAuthCallbackUrl(),
          data: {
            full_name: name,
          },
        },
      });

      if (error) throw error;

      if (data.session) {
        router.push("/dashboard");
      } else {
        setMessage(
          "Account created. Check your email for a confirmation link, then log in."
        );
      }
    } catch (err) {
      setMessage(
        err instanceof Error ? err.message : "Registration failed."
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

        <h1>Create your account</h1>

        <p className="muted">
          Start preparing with your free student account.
        </p>

        {message && <div className="notice">{message}</div>}

        <form onSubmit={submit}>
          <div className="field">
            <label htmlFor="name">Full name</label>

            <input
              id="name"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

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
            <label htmlFor="password">
              Password (at least 6 characters)
            </label>

            <input
              id="password"
              type="password"
              minLength={6}
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button disabled={busy} style={{ width: "100%" }}>
            {busy ? "Creating account..." : "Create account"}
          </button>
        </form>

        <p className="muted">
          Already registered?{" "}
          <Link href="/login" style={{ color: "var(--blue)" }}>
            Log in
          </Link>
        </p>
      </section>
    </main>
  );
}
