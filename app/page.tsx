
import Link from "next/link";

export default function HomePage() {
  return (
    <>
      <header className="container nav">
        <Link className="brand" href="/">
          JAMB <span>Genius</span>
        </Link>

        <nav className="navlinks">
          <a className="hide-mobile" href="#features">
            Features
          </a>

          <Link className="hide-mobile" href="/practice">
            Practice
          </Link>

          <Link href="/login">Log in</Link>

          <Link className="button" href="/register">
            Get started
          </Link>
        </nav>
      </header>

      <main>
        <section className="hero">
          <div className="container hero-grid">
            <div>
              <div className="eyebrow">
                Prepare with confidence
              </div>

              <h1>Your JAMB journey starts here.</h1>

              <p className="lead">
                Learn smarter, practice with confidence,
                and get ready for your UTME with free
                learning resources and CBT-style practice.
              </p>

              <div
                className="actions"
                style={{ marginTop: 25 }}
              >
                <Link className="button" href="/register">
                  Create free account
                </Link>

                <Link
                  className="button secondary"
                  href="/practice"
                >
                  Explore practice
                </Link>
              </div>
            </div>

            <div className="hero-card">
              <div className="eyebrow">
                Your preparation hub
              </div>

              <div className="number">01</div>

              <h2>Learn. Practice. Improve.</h2>

              <p className="muted">
                Build confidence one question at a time
                with a simple student dashboard and
                timed practice.
              </p>

              <div className="notice">
                Free access to the JAMB Genius learning
                experience.
              </div>
            </div>
          </div>
        </section>

        <section className="section container" id="features">
          <div className="section-title">
            <div className="eyebrow">
              Everything in one place
            </div>

            <h2>Prepare at your own pace</h2>

            <p className="muted">
              Tools to help you prepare before exam day.
            </p>
          </div>

          <div className="grid3">
            <article className="feature">
              <div className="emoji">📚</div>
              <h3>Learning resources</h3>
              <p>
                Read helpful study guidance and
                preparation tips.
              </p>
            </article>

            <article className="feature">
              <div className="emoji">⏱️</div>
              <h3>CBT practice</h3>
              <p>
                Answer practice questions in a focused
                exam-style experience.
              </p>
            </article>

            <article className="feature">
              <div className="emoji">📈</div>
              <h3>Track progress</h3>
              <p>
                Review saved attempts and see how your
                practice is improving.
              </p>
            </article>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container">
          © {new Date().getFullYear()} JAMB Genius.
          An independent learning project.
        </div>
      </footer>
    </>
  );
}
