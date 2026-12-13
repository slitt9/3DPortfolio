import { Link } from "react-router-dom";
import { Flow } from "./CaseStudy";
import { studies, featured } from "../data/studies";
import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { projects } from "../data/projects";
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
        <h1>Work</h1>
      </header>
      <div className="project-list">
        {[
          ...featured.map((id) => projects.find((p) => p.id === id)),
          ...projects.filter((p) => !studies[p.id]),
        ].map((project) => (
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
              {studies[project.id] && (
                <Link className="text-link" to={"/projects/" + project.id}>
                  Read case study
                </Link>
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
                      {project.sourceLabel || "View code"}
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
                      Visit project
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
            ) : project.id === "dispatch" ? (
              <Flow id={project.id} />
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
