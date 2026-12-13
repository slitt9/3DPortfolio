import PropTypes from "prop-types";
import ProjectImage from "./ProjectImage";
export default function ProjectEntry({ project: p, position, home = false }) {
  const Heading = home ? "h3" : "h2";
  return (
    <article
      id={p.id}
      className={
        home
          ? "feature " + (position < 2 ? "lead" : "compact")
          : "project-entry"
      }
    >
      <div className={home ? undefined : "project-details"}>
        <Heading>{p.name}</Heading>
        {!home && <p className="project-category">{p.category}</p>}
        <p className="project-summary">{p.summary}</p>
        {p.detail && <p>{p.detail}</p>}
        {p.outcome && <strong className="project-outcome">{p.outcome}</strong>}
        {!home && p.technologies && (
          <p className="project-meta">{p.technologies.join(" / ")}</p>
        )}
        <div className="project-actions">
          {p.source && (
            <a
              className="text-link"
              href={p.source}
              target="_blank"
              rel="noreferrer"
              aria-label={"View " + p.name + " on GitHub"}
            >
              {p.sourceLabel || "View code"}
            </a>
          )}
          {p.live && (
            <a
              className="text-link"
              href={p.live}
              target="_blank"
              rel="noreferrer"
              aria-label={"Visit " + p.name}
            >
              {p.id === "souvenote" ? "souvenote.com" : "Visit project"}
            </a>
          )}
        </div>
      </div>
      {p.image && <ProjectImage src={p.image} name={p.name} />}
      {p.contributions && (
        <aside className="project-contribution">
          <h3>My contributions</h3>
          <ul>
            {p.contributions.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </aside>
      )}
    </article>
  );
}
ProjectEntry.propTypes = {
  project: PropTypes.object.isRequired,
  position: PropTypes.number.isRequired,
  home: PropTypes.bool,
};
