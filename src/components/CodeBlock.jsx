import "./CodeBlock.css";

const PYTHON_KEYWORDS = new Set([
  "class", "def", "self", "return", "if", "elif", "else", "for", "while",
  "import", "from", "as", "pass", "break", "continue", "in", "is", "not",
  "and", "or", "True", "False", "None", "print", "__init__", "isinstance",
  "type", "len", "str", "int", "float",
]);

function tokenize(line) {
  // Order matters: comments, then strings, then words.
  const tokens = [];
  let rest = line;
  let cursor = 0;

  const pattern = /(#.*$)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')|(\b\d+(?:\.\d+)?\b)|([A-Za-z_][A-Za-z0-9_]*)|(\s+)|(.)/g;
  let match;
  while ((match = pattern.exec(line)) !== null) {
    const [, comment, str, num, word, space, other] = match;
    if (comment) tokens.push({ type: "comment", text: comment });
    else if (str) tokens.push({ type: "string", text: str });
    else if (num) tokens.push({ type: "number", text: num });
    else if (word) tokens.push({ type: PYTHON_KEYWORDS.has(word) ? "keyword" : "ident", text: word });
    else if (space) tokens.push({ type: "space", text: space });
    else if (other) tokens.push({ type: "punct", text: other });
  }
  return tokens;
}

export default function CodeBlock({ code, filename = "example.py" }) {
  const lines = code.replace(/\n$/, "").split("\n");

  return (
    <div className="codeblock">
      <div className="codeblock-bar">
        <div className="codeblock-dots">
          <span></span>
          <span></span>
          <span></span>
        </div>
        <span className="codeblock-filename">{filename}</span>
      </div>
      <pre className="codeblock-pre">
        <code>
          {lines.map((line, i) => (
            <div className="codeblock-line" key={i}>
              <span className="codeblock-lineno">{i + 1}</span>
              <span className="codeblock-linetext">
                {tokenize(line).map((tok, j) => (
                  <span key={j} className={`tok-${tok.type}`}>
                    {tok.text}
                  </span>
                ))}
                {line.length === 0 ? " " : null}
              </span>
            </div>
          ))}
        </code>
      </pre>
    </div>
  );
}
