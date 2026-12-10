import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { projects } from "../data/projects";
import Arrow from "../components/Arrow";
import ProjectImage from "../components/ProjectImage";
export default function Projects() {
  const { hash } = useLocation();
  useEffect(() => {
    if (!hash) return;
    const target = document.getElementById(hash.slice(1));
    if (target) {
      target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });
      target.scrollIntoView();
    }
  }, [hash]);
  return (
    <div className="page container">
      <header className="page-heading">
        <h1>
          A few things
          <br />
          I’ve built.
        </h1>
        <p className="page-intro">
          Web applications, real-time experiences, and the systems behind them.
          A selection of personal, academic, and collaborative work.
        </p>
      </header>
      <div className="project-list">
        {projects.map((project) => (
          <article
            id={project.id}
            className={`project-entry ${project.image ? "" : "text-project"}`}
            key={project.id}
          >
            <div className="project-details">
              <h2>{project.name}</h2>
              <p className="project-category">{project.category}</p>
              <p className="project-summary">{project.summary}</p>
              {project.detail && <p>{project.detail}</p>}
              {project.outcome && (
                <p className="project-outcome">{project.outcome}</p>
              )}
              {project.technologies && (
                <p className="project-meta">
                  {project.technologies.join(" / ")}
                </p>
              )}
              {(project.source || project.live) && (
                <div className="project-actions">
                  {project.source && (
                    <a
                      className="text-link"
                      href={project.source}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`View ${project.name} on GitHub`}
                    >
                      {project.sourceLabel || "View code"} <Arrow />
                    </a>
                  )}
                  {project.live && (
                    <a
                      className="text-link"
                      href={project.live}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Visit ${project.name}`}
                    >
                      Visit project <Arrow />
                    </a>
                  )}
                </div>
              )}
            </div>
            {project.image ? (
              <ProjectImage
                src={project.image}
                name={project.name}
                tone={project.id === "game-of-liars" ? "blue" : "sage"}
              />
            ) : (
              <aside className="project-contribution">
                <h3>My contribution</h3>
                <ul>
                  <li>Card creation & delivery APIs</li>
                  <li>Authentication with Cognito & OAuth</li>
                  <li>Database schemas & migrations</li>
                </ul>
                <p>Next.js frontend · NestJS backend</p>
              </aside>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}
