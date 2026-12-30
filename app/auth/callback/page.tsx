"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import type { EmailOtpType } from "@supabase/supabase-js";
import { getSupabase } from "@/lib/supabase";

const OTP_TYPES: EmailOtpType[] = [
  "recovery",
  "email",
  "signup",
  "invite",
  "magiclink",
  "email_change",
];

function destinationFor(isRecovery: boolean) {
  return isRecovery ? "/reset-password" : "/dashboard";
}

export default function AuthCallbackPage() {
  const router = useRouter();
  const started = useRef(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (started.current) return;
    started.current = true;

    const query = new URLSearchParams(window.location.search);
    const hash = new URLSearchParams(window.location.hash.slice(1));

    const linkError =
      query.get("error_description") ?? hash.get("error_description");
    if (linkError) {
      setError(linkError.replace(/\+/g, " "));
      return;
    }

    let supabase: ReturnType<typeof getSupabase>;
    try {
      supabase = getSupabase();
    } catch {
      setError("Sign-in is temporarily unavailable. Please try again later.");
      return;
    }

    let isRecovery =
      query.get("type") === "recovery" || hash.get("type") === "recovery";

    const { data: listener } = supabase.auth.onAuthStateChange((event) => {
      if (event === "PASSWORD_RECOVERY") isRecovery = true;
    });

    async function complete() {
      try {
        const tokenHash = query.get("token_hash");
        const type = query.get("type") as EmailOtpType | null;
        const code = query.get("code");

        if (tokenHash && type && OTP_TYPES.includes(type)) {
          const { error } = await supabase.auth.verifyOtp({
            token_hash: tokenHash,
            type,
          });
          if (error) throw error;
        } else if (code) {
          const { error } = await supabase.auth.exchangeCodeForSession(code);
          if (error) throw error;
        }

        const { data } = await supabase.auth.getSession();
        if (!data.session) {
          throw new Error("This link is invalid or has expired.");
        }

        router.replace(destinationFor(isRecovery));
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "This link is invalid or has expired."
        );
      } finally {
        listener.subscription.unsubscribe();
      }
    }

    complete();
  }, [router]);

  return (
    <main className="container form-wrap">
      <section className="card form-card">
        <Link className="brand" href="/">
          JAMB <span>Genius</span>
        </Link>

        {error ? (
          <>
            <h1>Link didn&apos;t work</h1>
            <div className="notice error" role="alert">
              {error}
            </div>
            <p className="muted">
              Email links can only be used once and expire after an hour.
              Request a fresh one and open it on this device.
            </p>
            <div className="actions">
              <Link className="button" href="/forgot-password">
                Request new reset link
              </Link>
              <Link className="button secondary" href="/login">
                Log in
              </Link>
            </div>
          </>
        ) : (
          <>
            <h1>Verifying link</h1>
            <p className="muted" role="status">
              One moment while we confirm your email link...
            </p>
          </>
        )}
      </section>
    </main>
  );
}
