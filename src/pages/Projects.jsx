import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { projects } from "../data/projects";
import ProjectEntry from "../components/ProjectEntry";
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
        {projects.map((project, i) => (
          <ProjectEntry key={project.id} project={project} position={i} />
        ))}
      </div>
    </div>
  );
}
