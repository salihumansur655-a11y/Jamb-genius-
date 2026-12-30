"use client";

import { useRef, useState } from "react";

type AiTutorProps = {
  questionId: string;
  selectedOption?: string;
};

type TutorStatus = "idle" | "loading" | "streaming" | "done" | "error";

export function AiTutor({ questionId, selectedOption }: AiTutorProps) {
  const [status, setStatus] = useState<TutorStatus>("idle");
  const [explanation, setExplanation] = useState("");
  const [error, setError] = useState("");
  const controllerRef = useRef<AbortController | null>(null);

  async function explain() {
    controllerRef.current?.abort();
    const controller = new AbortController();
    controllerRef.current = controller;

    setStatus("loading");
    setExplanation("");
    setError("");

    try {
      const response = await fetch("/api/tutor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ questionId, selectedOption }),
        signal: controller.signal,
      });

      if (!response.ok || !response.body) {
        const data = await response.json().catch(() => null);
        throw new Error(
          data?.error ?? "The tutor is unavailable right now. Please try again."
        );
      }

      setStatus("streaming");
      const reader = response.body.getReader();
      const decoder = new TextDecoder();

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        const chunk = decoder.decode(value, { stream: true });
        setExplanation((previous) => previous + chunk);
      }

      setStatus("done");
    } catch (caught) {
      if (controller.signal.aborted) return;
      setError(
        caught instanceof Error
          ? caught.message
          : "Something went wrong. Please try again."
      );
      setStatus("error");
    }
  }

  const isBusy = status === "loading" || status === "streaming";

  return (
    <section className="tutor" aria-labelledby={`tutor-${questionId}`}>
      <div className="tutor-head">
        <div>
          <div className="eyebrow" id={`tutor-${questionId}`}>
            AI tutor
          </div>
          <p className="muted tutor-sub">
            Get a step-by-step explanation of this question.
          </p>
        </div>

        <button
          type="button"
          className="secondary"
          onClick={explain}
          disabled={isBusy}
        >
          {status === "loading"
            ? "Thinking..."
            : status === "streaming"
              ? "Explaining..."
              : status === "done"
                ? "Explain again"
                : "Explain this question"}
        </button>
      </div>

      <div aria-live="polite" aria-busy={isBusy}>
        {explanation && <p className="tutor-body">{explanation}</p>}
        {status === "error" && (
          <div className="notice error" role="alert">
            {error}
          </div>
        )}
      </div>

      {status === "done" && (
        <p className="muted tutor-note">
          AI explanations can make mistakes. Double-check with your textbook.
        </p>
      )}
    </section>
  );
}
