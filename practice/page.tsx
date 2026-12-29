"use client";

import Link from "next/link";
import { useState } from "react";

const questions = [
  {
    subject: "English",
    question: "Choose the word nearest in meaning to 'Abundant'.",
    options: ["Scarce", "Plentiful", "Tiny", "Empty"],
    answer: 1,
  },
  {
    subject: "Mathematics",
    question: "What is 15 × 4?",
    options: ["45", "50", "60", "75"],
    answer: 2,
  },
  {
    subject: "Biology",
    question: "Which organ pumps blood around the human body?",
    options: ["Lungs", "Kidney", "Brain", "Heart"],
    answer: 3,
  },
  {
    subject: "Chemistry",
    question: "What is the chemical symbol for water?",
    options: ["CO2", "H2O", "O2", "NaCl"],
    answer: 1,
  },
];

export default function PracticePage() {
  const [subject, setSubject] = useState("All");
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const filteredQuestions =
    subject === "All"
      ? questions
      : questions.filter((q) => q.subject === subject);

  const question = filteredQuestions[current];

  function submitAnswer() {
    if (selected === null) return;

    if (selected === question.answer) {
      setScore((previous) => previous + 1);
    }

    if (current === filteredQuestions.length - 1) {
      setFinished(true);
    } else {
      setCurrent((previous) => previous + 1);
      setSelected(null);
    }
  }

  function changeSubject(value: string) {
    setSubject(value);
    setCurrent(0);
    setSelected(null);
    setScore(0);
    setFinished(false);
  }

  function restart() {
    setCurrent(0);
    setSelected(null);
    setScore(0);
    setFinished(false);
  }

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

      <section style={{ marginTop: 35 }}>
        <div className="eyebrow">Practice centre</div>

        <h1>Test your knowledge</h1>

        <p className="muted">
          Choose a subject and answer the practice questions.
        </p>

        <div className="field" style={{ maxWidth: 350 }}>
          <label htmlFor="subject">Choose subject</label>

          <select
            id="subject"
            value={subject}
            onChange={(e) => changeSubject(e.target.value)}
          >
            <option value="All">All subjects</option>
            <option value="English">English</option>
            <option value="Mathematics">Mathematics</option>
            <option value="Biology">Biology</option>
            <option value="Chemistry">Chemistry</option>
          </select>
        </div>
      </section>

      {finished ? (
        <section className="card" style={{ marginTop: 25 }}>
          <div className="eyebrow">Practice completed</div>

          <h2>Your result</h2>

          <div className="number">
            {score}/{filteredQuestions.length}
          </div>

          <p className="muted">
            You answered {score} question(s) correctly out of{" "}
            {filteredQuestions.length}.
          </p>

          <button onClick={restart}>
            Practise again
          </button>
        </section>
      ) : (
        <section className="card" style={{ marginTop: 25 }}>
          <div className="row">
            <span className="eyebrow">
              Question {current + 1} of {filteredQuestions.length}
            </span>

            <span className="muted">{question.subject}</span>
          </div>

          <h2 style={{ marginTop: 20 }}>
            {question.question}
          </h2>

          <div style={{ marginTop: 20 }}>
            {question.options.map((option, index) => (
              <button
                key={option}
                type="button"
                className={
                  selected === index
                    ? "option selected"
                    : "option"
                }
                onClick={() => setSelected(index)}
                style={{
                  display: "block",
                  width: "100%",
                  marginBottom: 12,
                  textAlign: "left",
                }}
              >
                {String.fromCharCode(65 + index)}. {option}
              </button>
            ))}
          </div>

          <button
            onClick={submitAnswer}
            disabled={selected === null}
            style={{ marginTop: 15 }}
          >
            {current === filteredQuestions.length - 1
              ? "Finish practice"
              : "Next question"}
          </button>
        </section>
      )}
    </main>
  );
}
