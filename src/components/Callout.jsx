import "./Callout.css";

const ICONS = {
  analogy: "\u{1F4A1}",
  key: "\u{1F511}",
  try: "✎",
  warning: "⚠",
};

const LABELS = {
  analogy: "Analogy",
  key: "Key Idea",
  try: "Try It Yourself",
  warning: "Common Mistake",
};

export default function Callout({ type = "key", title, children }) {
  return (
    <div className={`callout callout-${type}`}>
      <div className="callout-head">
        <span className="callout-icon">{ICONS[type]}</span>
        <span className="callout-label">{title || LABELS[type]}</span>
      </div>
      <div className="callout-body">{children}</div>
    </div>
  );
}
