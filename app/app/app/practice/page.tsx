"use client";

import Link from "next/link";
import { useState } from "react";

const questions = [
  {
    subject: "English",
    question: "Choose the word nearest in meaning to 'Abundant'.",
    options: ["Scarce", "Plentiful", "Empty", "Small"],
    answer: "Plentiful",
  },
  {
    subject: "Mathematics",
    question: "What is 15% of 200?",
    options: ["20", "25", "30", "35"],
    answer: "30",
  },
  {
    subject: "Biology",
    question: "Which organ is responsible for pumping blood?",
    options: ["Lungs", "Kidney", "Heart", "Liver"],
    answer: "Heart",
  },
  {
    subject: "Chemistry",
    question: "What is the chemical symbol for water?",
    options: ["CO2", "H2O", "O2", "NaCl"],
    answer: "H2O",
  },
];

export default function PracticePage() {
  const [subject, setSubject] = useState("All");
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const filteredQuestions =
    subject === "All"
      ? questions
      : questions.filter((q) => q.subject === subject);

  const question = filteredQuestions[current];

  function chooseSubject(value: string) {
    setSubject(value);
    setCurrent(0);
    setAnswers({});
    setSubmitted(false);
  }

  function submitAnswer() {
    setSubmitted(true);
  }

  function nextQuestion() {
    setCurrent((value) =>
      Math.min(value + 1, filteredQuestions.length - 1)
    );
    setSubmitted(false);
  }

  function previousQuestion() {
    setCurrent((value) => Math.max(value - 1, 0));
    setSubmitted(false);
  }

  const score = filteredQuestions.filter(
    (q, index) => answers[index] === q.answer
  ).length;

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

      <section className="section-title">
        <div className="eyebrow">CBT practice</div>
        <h1>Test your knowledge</h1>
        <p className="muted">
          Practice with sample questions and build your confidence.
        </p>
      </section>

      <section className="card">
        <div className="field">
          <label htmlFor="subject">Select subject</label>

          <select
            id="subject"
            value={subject}
            onChange={(e) => chooseSubject(e.target.value)}
          >
            <option value="All">All subjects</option>
            <option value="English">Use of English</option>
            <option value="Mathematics">Mathematics</option>
            <option value="Biology">Biology</option>
            <option value="Chemistry">Chemistry</option>
          </select>
        </div>

        {filteredQuestions.length > 0 && question ? (
          <>
            <div className="actions">
              <span className="badge">
                Question {current + 1} of {filteredQuestions.length}
              </span>

              <span className="muted">
                {question.subject}
              </span>
            </div>

            <h2 style={{ marginTop: 25 }}>
              {question.question}
            </h2>

            <div className="options">
              {question.options.map((option) => (
                <button
                  key={option}
                  type="button"
                  className={
                    answers[current] === option
                      ? "option selected"
                      : "option"
                  }
                  disabled={submitted}
                  onClick={() =>
                    setAnswers((previous) => ({
                      ...previous,
                      [current]: option,
                    }))
                  }
                >
                  {option}
                </button>
              ))}
            </div>

            {submitted && (
              <div className="notice">
                {answers[current] === question.answer
                  ? "Correct! Well done."
                  : `Not quite. The correct answer is ${question.answer}.`}
              </div>
            )}

            <div className="actions" style={{ marginTop: 25 }}>
              <button
                type="button"
                className="secondary"
                onClick={previousQuestion}
                disabled={current === 0}
              >
                Previous
              </button>

              {!submitted ? (
                <button
                  type="button"
                  onClick={submitAnswer}
                  disabled={!answers[current]}
                >
                  Check answer
                </button>
              ) : (
                <button
                  type="button"
                  onClick={nextQuestion}
                  disabled={current === filteredQuestions.length - 1}
                >
                  Next question
                </button>
              )}
            </div>

            {submitted &&
              current === filteredQuestions.length - 1 && (
                <div className="notice" style={{ marginTop: 20 }}>
                  Practice completed! Your score is {score} out of{" "}
                  {filteredQuestions.length}.
                </div>
              )}
          </>
        ) : (
          <p>No questions available for this subject yet.</p>
        )}
      </section>

      <p className="muted" style={{ marginTop: 20 }}>
        These are sample practice questions for learning purposes.
        They are not official JAMB examination questions.
      </p>
    </main>
  );
}
