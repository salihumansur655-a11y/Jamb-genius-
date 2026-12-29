"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { getSupabase } from "@/lib/supabase";

export default function AdminQuestionsPage() {
  const [subject, setSubject] = useState("English");
  const [question, setQuestion] = useState("");
  const [optionA, setOptionA] = useState("");
  const [optionB, setOptionB] = useState("");
  const [optionC, setOptionC] = useState("");
  const [optionD, setOptionD] = useState("");
  const [correctAnswer, setCorrectAnswer] = useState("A");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    setMessage("");

    try {
      const supabase = getSupabase();

      const { data: userData, error: userError } =
        await supabase.auth.getUser();

      if (userError || !userData.user) {
        throw new Error("Please log in before adding a question.");
      }

      const { error } = await supabase.from("questions").insert({
        subject,
        question_text: question,
        option_a: optionA,
        option_b: optionB,
        option_c: optionC,
        option_d: optionD,
        correct_answer: correctAnswer,
      });

      if (error) throw error;

      setMessage("Question added successfully.");

      setQuestion("");
      setOptionA("");
      setOptionB("");
      setOptionC("");
      setOptionD("");
      setCorrectAnswer("A");
    } catch (err) {
      setMessage(
        err instanceof Error
          ? err.message
          : "Could not add the question."
      );
    } finally {
      setBusy(false);
    }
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
        <div className="eyebrow">Administration</div>

        <h1>Add practice questions</h1>

        <p className="muted">
          Enter a question, four answer options, and the
          correct answer.
        </p>
      </section>

      <section className="card" style={{ marginTop: 25 }}>
        {message && <div className="notice">{message}</div>}

        <form onSubmit={submit}>
          <div className="field">
            <label htmlFor="subject">Subject</label>

            <select
              id="subject"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
            >
              <option>English</option>
              <option>Mathematics</option>
              <option>Biology</option>
              <option>Chemistry</option>
              <option>Physics</option>
              <option>Government</option>
              <option>Economics</option>
              <option>Literature</option>
            </select>
          </div>

          <div className="field">
            <label htmlFor="question">Question</label>

            <textarea
              id="question"
              required
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              rows={4}
            />
          </div>

          <div className="field">
            <label htmlFor="optionA">Option A</label>

            <input
              id="optionA"
              required
              value={optionA}
              onChange={(e) => setOptionA(e.target.value)}
            />
          </div>

          <div className="field">
            <label htmlFor="optionB">Option B</label>

            <input
              id="optionB"
              required
              value={optionB}
              onChange={(e) => setOptionB(e.target.value)}
            />
          </div>

          <div className="field">
            <label htmlFor="optionC">Option C</label>

            <input
              id="optionC"
              required
              value={optionC}
              onChange={(e) => setOptionC(e.target.value)}
            />
          </div>

          <div className="field">
            <label htmlFor="optionD">Option D</label>

            <input
              id="optionD"
              required
              value={optionD}
              onChange={(e) => setOptionD(e.target.value)}
            />
          </div>

          <div className="field">
            <label htmlFor="correctAnswer">
              Correct answer
            </label>

            <select
              id="correctAnswer"
              value={correctAnswer}
              onChange={(e) => setCorrectAnswer(e.target.value)}
            >
              <option value="A">Option A</option>
              <option value="B">Option B</option>
              <option value="C">Option C</option>
              <option value="D">Option D</option>
            </select>
          </div>

          <button disabled={busy}>
            {busy ? "Saving question..." : "Add question"}
          </button>
        </form>
      </section>
    </main>
  );
}
