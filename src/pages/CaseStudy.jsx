import { Link, useParams } from "react-router-dom";
import { projects } from "../data/projects";
import { studies, featured } from "../data/studies";
import ProjectImage from "../components/ProjectImage";
import PropTypes from "prop-types";
export function Flow({ id }) {
  return (
    <ol className="flow" aria-label="System flow">
      {studies[id].flow.map((x) => (
        <li key={x}>{x}</li>
      ))}
    </ol>
  );
}
Flow.propTypes = { id: PropTypes.string.isRequired };
export default function CaseStudy() {
  const { id } = useParams(),
    p = projects.find((item) => item.id === id),
    s = studies[id];
  if (!p || !s)
    return (
      <div className="page container">
        <h1>Project not found</h1>
        <Link className="text-link" to="/projects">
          All projects
        </Link>
      </div>
    );
  const next = projects.find(
    (item) =>
      item.id === featured[(featured.indexOf(id) + 1) % featured.length],
  );
  return (
    <article className="container page study">
      <Link className="text-link" to="/projects">
        All projects
      </Link>
      <h1>{p.name}</h1>
      <p className="page-intro">{p.summary}</p>
      {p.image && <ProjectImage src={p.image} name={p.name} />}
      <section>
        <h2>{s.question}</h2>
        <p>{s.constraint}</p>
      </section>
      <section>
        <h2>Architecture</h2>
        <div>
          <p>{s.design}</p>
          <Flow id={id} />
        </div>
      </section>
      <section>
        <h2>Engineering trade-offs</h2>
        <p>{s.choice}</p>
      </section>
      <section>
        <h2>{id === "dispatch" ? "Design scope" : "Results"}</h2>
        <p>{s.result}</p>
      </section>
      <section>
        <h2>What I’d test next</h2>
        <p>{s.next}</p>
      </section>
      <div className="links">
        {p.source && <a href={p.source}>{p.sourceLabel || "Source code"}</a>}
        {p.live && <a href={p.live}>Visit project</a>}
        <Link to={"/projects/" + next.id}>Next project · {next.name}</Link>
      </div>
    </article>
  );
}
