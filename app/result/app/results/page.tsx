"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

function ResultsContent() {
  const searchParams = useSearchParams();

  const score = Number(searchParams.get("score") || 0);
  const total = Number(searchParams.get("total") || 0);

  const percentage =
    total > 0 ? Math.round((score / total) * 100) : 0;

  return (
    <main className="container form-wrap">
      <section className="card form-card">
        <div className="eyebrow">Practice results</div>

        <h1>Well done!</h1>

        <p className="muted">
          Here is a summary of your practice performance.
        </p>

        <div className="stats">
          <div className="stat">
            <div className="muted">Your score</div>
            <div className="number">
              {score}/{total}
            </div>
          </div>

          <div className="stat">
            <div className="muted">Percentage</div>
            <div className="number">{percentage}%</div>
          </div>
        </div>

        <div className="notice">
          {percentage >= 70
            ? "Excellent work! Keep preparing and improving."
            : percentage >= 50
              ? "Good effort. Keep practising to improve your score."
              : "Keep learning and practising. You can improve!"}
        </div>

        <div className="actions" style={{ marginTop: 25 }}>
          <Link className="button" href="/practice">
            Practise again
          </Link>

          <Link className="button secondary" href="/dashboard">
            Dashboard
          </Link>
        </div>
      </section>
    </main>
  );
}

export default function ResultsPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <ResultsContent />
    </Suspense>
  );
}
