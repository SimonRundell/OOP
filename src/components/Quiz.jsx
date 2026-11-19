import { useMemo, useState } from "react";
import "./Quiz.css";

function readBest(storageKey) {
  try {
    const raw = localStorage.getItem(storageKey);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function writeBest(storageKey, score, total) {
  try {
    const current = readBest(storageKey);
    if (!current || score > current.score) {
      localStorage.setItem(storageKey, JSON.stringify({ score, total }));
    }
  } catch {
    /* localStorage unavailable (e.g. private browsing) — quiz still works, score just won't persist */
  }
  window.dispatchEvent(new Event("quizscore"));
}

function resultBand(pct) {
  if (pct >= 90) return { label: "Outstanding", tone: "excellent" };
  if (pct >= 75) return { label: "Secure Understanding", tone: "good" };
  if (pct >= 50) return { label: "Developing — Review the Section", tone: "ok" };
  return { label: "Needs Revisiting", tone: "low" };
}

export default function Quiz({ storageKey, title, questions }) {
  const [answers, setAnswers] = useState(() => Array(questions.length).fill(null));
  const [submitted, setSubmitted] = useState(false);
  const best = useMemo(() => readBest(storageKey), [storageKey, submitted]);

  const answeredCount = answers.filter((a) => a !== null).length;
  const allAnswered = answeredCount === questions.length;

  const score = useMemo(() => {
    if (!submitted) return 0;
    return answers.reduce((sum, a, i) => (a === questions[i].correct ? sum + 1 : sum), 0);
  }, [submitted, answers, questions]);

  const pct = Math.round((score / questions.length) * 100);
  const band = resultBand(pct);

  function selectAnswer(qIndex, optIndex) {
    if (submitted) return;
    setAnswers((prev) => {
      const next = [...prev];
      next[qIndex] = optIndex;
      return next;
    });
  }

  function handleSubmit() {
    if (!allAnswered) return;
    setSubmitted(true);
    const finalScore = answers.reduce((sum, a, i) => (a === questions[i].correct ? sum + 1 : sum), 0);
    writeBest(storageKey, finalScore, questions.length);
    const el = document.getElementById(`${storageKey}-top`);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function handleRetry() {
    setAnswers(Array(questions.length).fill(null));
    setSubmitted(false);
  }

  return (
    <div className="quiz" id={`${storageKey}-top`}>
      <div className="quiz-header">
        <div>
          <div className="eyebrow">Knowledge Check &middot; 20 Questions</div>
          <h3 className="quiz-title">{title}</h3>
        </div>
        {best && !submitted && (
          <div className="quiz-best">
            Best score: <strong>{best.score}/{best.total}</strong>
          </div>
        )}
      </div>

      {submitted && (
        <div className={`quiz-result quiz-result-${band.tone}`}>
          <div className="quiz-result-score">{score}/{questions.length}</div>
          <div className="quiz-result-meta">
            <div className="quiz-result-pct">{pct}% &middot; {band.label}</div>
            <div className="quiz-result-sub">Review the highlighted answers below, then retry for a better score.</div>
          </div>
          <button className="btn btn-primary" onClick={handleRetry}>Retry Quiz</button>
        </div>
      )}

      <ol className="quiz-list">
        {questions.map((item, qIndex) => {
          const selected = answers[qIndex];
          return (
            <li className="quiz-question" key={qIndex}>
              <p className="quiz-q-text">
                <span className="quiz-q-num">{qIndex + 1}</span>
                {item.q}
              </p>
              <div className="quiz-options">
                {item.options.map((opt, optIndex) => {
                  let cls = "quiz-option";
                  if (!submitted && selected === optIndex) cls += " is-selected";
                  if (submitted) {
                    if (optIndex === item.correct) cls += " is-correct";
                    else if (optIndex === selected) cls += " is-incorrect";
                  }
                  return (
                    <button
                      type="button"
                      key={optIndex}
                      className={cls}
                      disabled={submitted}
                      onClick={() => selectAnswer(qIndex, optIndex)}
                    >
                      <span className="quiz-option-letter">{String.fromCharCode(65 + optIndex)}</span>
                      <span>{opt}</span>
                    </button>
                  );
                })}
              </div>
              {submitted && (
                <div className={`quiz-explain ${selected === item.correct ? "is-right" : "is-wrong"}`}>
                  <strong>{selected === item.correct ? "Correct. " : "Not quite. "}</strong>
                  {item.explain}
                </div>
              )}
            </li>
          );
        })}
      </ol>

      {!submitted && (
        <div className="quiz-footer">
          <span className="quiz-progress">{answeredCount} of {questions.length} answered</span>
          <button className="btn btn-primary" disabled={!allAnswered} onClick={handleSubmit}>
            Submit Answers
          </button>
        </div>
      )}
    </div>
  );
}
