import { createTextStreamResponse, streamText, toTextStream } from "ai";
import { findPracticeQuestion } from "@/lib/questions";

export const maxDuration = 30;

const TUTOR_MODEL = "google/gemini-3.8-flash";

const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX_REQUESTS = 10;
const requestLog = new Map<string, number[]>();

// Best-effort per-instance limiter; serverless instances don't share memory.
function isRateLimited(clientKey: string) {
  const now = Date.now();
  const recent = (requestLog.get(clientKey) ?? []).filter(
    (timestamp) => now - timestamp < RATE_LIMIT_WINDOW_MS
  );

  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    requestLog.set(clientKey, recent);
    return true;
  }

  recent.push(now);
  requestLog.set(clientKey, recent);
  return false;
}

function jsonError(message: string, status: number) {
  return Response.json({ error: message }, { status });
}

export async function POST(request: Request) {
  const clientKey =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    "anonymous";

  if (isRateLimited(clientKey)) {
    return jsonError(
      "You're asking the tutor too quickly. Please wait a minute and try again.",
      429
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return jsonError("Invalid request body.", 400);
  }

  const { questionId, selectedOption } = (body ?? {}) as Record<
    string,
    unknown
  >;

  if (typeof questionId !== "string" || questionId.length > 64) {
    return jsonError("A valid question ID is required.", 400);
  }

  const question = findPracticeQuestion(questionId);
  if (!question) {
    return jsonError("Question not found.", 404);
  }

  if (
    selectedOption !== undefined &&
    selectedOption !== null &&
    (typeof selectedOption !== "string" ||
      !question.options.includes(selectedOption))
  ) {
    return jsonError("The selected option is not valid for this question.", 400);
  }

  const studentChoice =
    typeof selectedOption === "string" ? selectedOption : null;
  const isCorrect = studentChoice === question.answer;

  const optionList = question.options
    .map((option, index) => `${String.fromCharCode(65 + index)}. ${option}`)
    .join("\n");

  const prompt = [
    `Subject: ${question.subject}`,
    `Question: ${question.question}`,
    `Options:\n${optionList}`,
    `Correct answer: ${question.answer}`,
    studentChoice
      ? `The student chose: ${studentChoice} (${isCorrect ? "correct" : "incorrect"})`
      : "The student has not chosen an answer yet.",
  ].join("\n\n");

  let upstreamError: unknown;

  const result = streamText({
    onError: ({ error }) => {
      upstreamError = error;
    },
    model: TUTOR_MODEL,
    instructions:
      "You are a friendly, encouraging tutor helping a Nigerian secondary school student prepare for the JAMB UTME exam. " +
      "Explain why the correct answer is right in clear, simple language, showing working step by step for calculations. " +
      "If the student chose a wrong option, gently explain the misconception behind that choice. " +
      "Briefly note why the other options are wrong, and end with one short memory tip. " +
      "Use plain text with short paragraphs or simple dashes for lists; do not use Markdown headings, bold, or tables. " +
      "Keep the whole explanation under 180 words.",
    prompt,
    maxOutputTokens: 600,
    abortSignal: request.signal,
  });

  // Wait for the first chunk so upstream failures become a real error status
  // instead of an empty 200 stream the client can't distinguish from success.
  const reader = toTextStream({ stream: result.stream }).getReader();
  const first = await reader.read();

  if (first.done || upstreamError) {
    reader.cancel().catch(() => {});
    console.error("[tutor] AI Gateway request failed:", upstreamError);
    return jsonError(
      "The AI tutor is temporarily unavailable. Please try again later.",
      502
    );
  }

  const stream = new ReadableStream<string>({
    start(controller) {
      controller.enqueue(first.value);
    },
    async pull(controller) {
      const { done, value } = await reader.read();
      if (done) controller.close();
      else controller.enqueue(value);
    },
    cancel(reason) {
      return reader.cancel(reason);
    },
  });

  return createTextStreamResponse({ stream });
}
