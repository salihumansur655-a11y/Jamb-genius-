import Link from "next/link";

export default function ResultsPage() {
  return (
    <main className="container section">
      <header className="nav">
        <Link className="brand" href="/">
          JAMB <span>Genius</span>
        </Link>

        <Link className="button secondary" href="/dashboard">
          Dashboard
        </Link>
      </header>

      <section style={{ marginTop: 40 }}>
        <div className="eyebrow">Student performance</div>

        <h1>My results</h1>

        <p className="muted">
          Review your practice activity and keep working
          towards your target score.
        </p>
      </section>

      <section className="card" style={{ marginTop: 30 }}>
        <div className="emoji">📊</div>

        <h2>Your practice summary</h2>

        <p className="muted">
          Your completed practice results will appear here
          when result tracking is connected to the database.
        </p>

        <div className="notice">
          You have not saved any practice results yet.
          Start a practice session to continue.
        </div>

        <Link className="button" href="/practice">
          Start practising
        </Link>
      </section>
    </main>
  );
}
