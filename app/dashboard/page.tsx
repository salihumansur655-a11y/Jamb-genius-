"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getSupabase } from "@/lib/supabase";

export default function DashboardPage() {
  const router = useRouter();
  const [name, setName] = useState("Student");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadStudent() {
      const { data, error } = await getSupabase().auth.getUser();

      if (error || !data.user) {
        router.replace("/login");
        return;
      }

      const fullName = data.user.user_metadata?.full_name;

      if (typeof fullName === "string" && fullName.trim()) {
        setName(fullName);
      } else if (data.user.email) {
        setName(data.user.email.split("@")[0]);
      }

      setLoading(false);
    }

    loadStudent();
  }, [router]);

  async function logout() {
    await getSupabase().auth.signOut();
    router.push("/login");
    router.refresh();
  }

  if (loading) {
    return (
      <main className="container section">
        <p className="muted">Loading your dashboard...</p>
      </main>
    );
  }

  return (
    <main className="container section">
      <header className="nav">
        <Link className="brand" href="/">
          JAMB <span>Genius</span>
        </Link>

        <button className="secondary" onClick={logout}>
          Log out
        </button>
      </header>

      <section style={{ marginTop: 40 }}>
        <div className="eyebrow">Student dashboard</div>

        <h1>Welcome, {name}!</h1>

        <p className="muted">
          Your preparation journey continues here.
          Keep learning and practising.
        </p>
      </section>

      <section className="grid3" style={{ marginTop: 30 }}>
        <article className="feature">
          <div className="emoji">📚</div>
          <h3>Learning resources</h3>
          <p>
            Explore useful study tips and preparation
            guidance.
          </p>
          <Link className="button" href="/practice">
            Start learning
          </Link>
        </article>

        <article className="feature">
          <div className="emoji">⏱️</div>
          <h3>CBT practice</h3>
          <p>
            Test your knowledge with practice questions.
          </p>
          <Link className="button" href="/practice">
            Start practice
          </Link>
        </article>

        <article className="feature">
          <div className="emoji">📈</div>
          <h3>My results</h3>
          <p>
            Visit your results page to review your
            practice performance.
          </p>
          <Link className="button" href="/results">
            View results
          </Link>
        </article>
      </section>

      <section className="card" style={{ marginTop: 30 }}>
        <div className="eyebrow">Your next step</div>

        <h2>Build your exam confidence</h2>

        <p className="muted">
          Choose your subjects, answer practice questions,
          and learn from every attempt.
        </p>

        <Link className="button" href="/practice">
          Begin a practice session
        </Link>
      </section>
    </main>
  );
}
