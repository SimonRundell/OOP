import { useEffect, useState } from "react";
import { SECTIONS, TOPIC_SECTIONS } from "../data/sections.js";
import "./Header.css";

function quizDone(sectionId) {
  try {
    const raw = localStorage.getItem(`quiz-${sectionId}`);
    if (!raw) return false;
    const { score, total } = JSON.parse(raw);
    return score / total >= 0.75;
  } catch {
    return false;
  }
}

export default function Header({ page, onNavigate }) {
  const [, setTick] = useState(0);

  useEffect(() => {
    setTick((t) => t + 1); // re-check localStorage whenever the page changes
  }, [page]);

  useEffect(() => {
    const bump = () => setTick((t) => t + 1);
    window.addEventListener("quizscore", bump);
    return () => window.removeEventListener("quizscore", bump);
  }, []);

  const completed = TOPIC_SECTIONS.filter((s) => quizDone(s.id)).length;

  return (
    <header className="app-header">
      <div className="container app-header-inner">
        <button className="app-brand" onClick={() => onNavigate("home")}>
          <img className="logo" src="/favicon.png" />
          <span className="app-brand-text">
            <span className="app-brand-title">OOP Foundations</span>
            <span className="app-brand-sub">Object-Oriented Programming</span>
          </span>
        </button>

        <nav className="app-nav">
          {SECTIONS.map((s) => (
            <button
              key={s.id}
              className={`app-nav-item ${page === s.id ? "is-active" : ""}`}
              onClick={() => onNavigate(s.id)}
            >
              {s.nav}
              {s.id !== "home" && quizDone(s.id) && <span className="app-nav-check">&#10003;</span>}
            </button>
          ))}
        </nav>

        <div className="app-progress" title={`${completed} of ${TOPIC_SECTIONS.length} sections passed`}>
          <div className="app-progress-track">
            <div
              className="app-progress-fill"
              style={{ width: `${(completed / TOPIC_SECTIONS.length) * 100}%` }}
            />
          </div>
          <span className="app-progress-label">{completed}/{TOPIC_SECTIONS.length}</span>
        </div>
      </div>
    </header>
  );
}
