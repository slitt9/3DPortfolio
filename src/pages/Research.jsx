import { Link } from "react-router-dom";
import { projects } from "../data/projects";
// Entries use { title, date (ISO), category, status, paragraphs }.
const entries = [];
const subjects = [
  [
    "Cognition & AI",
    "What can we infer about a system’s reasoning from the answers it gives?",
    "game-of-liars",
  ],
  [
    "Consciousness & information integration",
    "How does the boundary we draw around a system change what we count as integrated information?",
  ],
  [
    "Software design",
    "Which checks belong in code, and which need a reviewer’s judgment?",
    "goodcode",
  ],
  [
    "Business automation",
    "When should a dispatcher have to verify a proposed change?",
    "dispatch",
  ],
  [
    "Equity markets",
    "When I research a company, what can I learn from its operating results that I can’t see in its stock price?",
    "investorradar",
  ],
];
export default function Research() {
  return (
    <div className="container page journal">
      <h1>Notes &amp; Research</h1>
      <p className="page-intro">
        Questions I’m exploring through coursework, software projects and
        company analysis.{" "}
        {!entries.length &&
          "I haven’t published any articles or working papers here yet."}
      </p>
      {entries.map(({ title, date, category, status, paragraphs }) => (
        <details key={title}>
          <summary>
            {title} · {category} · {status} ·{" "}
            <time dateTime={date}>{date}</time> ·{" "}
            {Math.ceil(paragraphs.join(" ").split(/\s+/).length / 220)} min read
          </summary>
          {paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </details>
      ))}
      <h2>Open questions</h2>
      {subjects.map(([topic, question, id]) => (
        <section className="journal-row" key={topic}>
          <h3>{topic}</h3>
          <div>
            <p>{question}</p>
            {id && (
              <Link
                className="text-link"
                to={
                  id === "investorradar"
                    ? "/projects#investorradar"
                    : "/projects/" + id
                }
              >
                Related project · {projects.find((p) => p.id === id).name}
              </Link>
            )}
          </div>
        </section>
      ))}
    </div>
  );
}
