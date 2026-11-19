import "./Pages.css";

const TOPICS = [
  {
    id: "classes",
    num: "01",
    title: "Classes",
    desc: "The blueprint that defines what an object will look like and be able to do.",
  },
  {
    id: "instances",
    num: "02",
    title: "Instances",
    desc: "A specific object built from a class, with its own data.",
  },
  {
    id: "methods",
    num: "03",
    title: "Methods",
    desc: "The actions and behaviours an object is able to perform.",
  },
  {
    id: "properties",
    num: "04",
    title: "Properties",
    desc: "The data and characteristics stored inside an object.",
  },
];

export default function Home({ onNavigate }) {
  return (
    <div className="page container">
      <section className="hero-banner">
        <div className="eyebrow">Level 2 &middot; BTEC &middot; T-Level</div>
        <h1>Object-Oriented Programming, Foundations</h1>
        <p>
          A structured introduction to the four core building blocks of Object-Oriented Programming
          (OOP): Classes, Instances, Methods and Properties. Each topic starts with the abstract
          idea in plain English, then shows exactly how it is written in Python &mdash; finishing
          with a 20-question test to check your understanding.
        </p>
        <div className="hero-actions">
          <button className="btn btn-primary" onClick={() => onNavigate("classes")}>
            Start with Classes &rarr;
          </button>
        </div>
      </section>

      <section className="page-section">
        <h2>The Four Topics</h2>
        <div className="topic-grid">
          {TOPICS.map((t) => (
            <button key={t.id} className="topic-card" onClick={() => onNavigate(t.id)}>
              <div className="topic-card-num">{t.num}</div>
              <h3>{t.title}</h3>
              <p>{t.desc}</p>
              <span className="topic-card-cta">Open section &rarr;</span>
            </button>
          ))}
        </div>
      </section>

      <section className="page-section">
        <h2>How This Course Works</h2>
        <div className="how-grid">
          <div className="how-step">
            <div className="how-step-num">1</div>
            <div>
              <h4>Learn the idea</h4>
              <p>Every topic opens with a plain-English explanation and a real-world analogy.</p>
            </div>
          </div>
          <div className="how-step">
            <div className="how-step-num">2</div>
            <div>
              <h4>See it in Python</h4>
              <p>The same idea is then shown as working Python code, explained line by line.</p>
            </div>
          </div>
          <div className="how-step">
            <div className="how-step-num">3</div>
            <div>
              <h4>Test yourself</h4>
              <p>Each section ends with a 20-question multiple choice test with instant feedback.</p>
            </div>
          </div>
          <div className="how-step">
            <div className="how-step-num">4</div>
            <div>
              <h4>Track progress</h4>
              <p>A tick appears in the navigation bar once you score 75% or higher on a section.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
