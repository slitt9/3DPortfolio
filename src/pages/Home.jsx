import { Link } from "react-router-dom";
import Desk from "../components/Desk";
import { projects } from "../data/projects";
import { studies, featured } from "../data/studies";
import { Flow } from "./CaseStudy";
import ProjectImage from "../components/ProjectImage";
export default function Home() {
  return (
    <div className="container">
      <section className="opening">
        <div>
          <h1>Sahil Litt</h1>
          <p className="role">Software Developer · Cognitive Systems at UBC</p>
          <p className="statement">
            I build full-stack applications, automate business operations and
            study how intelligent systems work.
          </p>
          <nav className="links" aria-label="Quick links">
            <a href="#selected">Selected work</a>
            <a href="/sahil-litt-resume.pdf">Résumé</a>
            <a href="https://github.com/slitt9">GitHub</a>
            <a href="https://www.linkedin.com/in/sahil-litt">LinkedIn</a>
          </nav>
          <small>Vancouver, Canada</small>
        </div>
        <Desk />
      </section>
      <section id="selected" tabIndex={-1}>
        <div className="work-title">
          <h2>Selected work</h2>
          <Link className="text-link" to="/projects">
            All projects
          </Link>
        </div>
        {featured.map((id, i) => {
          const p = projects.find((item) => item.id === id),
            s = studies[id];
          return (
            <article
              key={id}
              className={"feature " + (i < 2 ? "lead" : "compact")}
            >
              <div>
                <h3>
                  <Link to={"/projects/" + id}>{p.name}</Link>
                </h3>
                <p>{p.summary}</p>
                <p>{p.detail || s.design}</p>
                {p.outcome && <strong>{p.outcome}</strong>}
                <Link className="text-link" to={"/projects/" + id}>
                  Read case study<span className="sr-only"> for {p.name}</span>
                </Link>
              </div>
              {p.image ? (
                <Link to={"/projects/" + id} aria-label={"Open " + p.name}>
                  <ProjectImage name={p.name} src={p.image} />
                </Link>
              ) : (
                <Flow id={id} />
              )}
            </article>
          );
        })}
      </section>
      <section className="experience-line">
        <h2>Experience</h2>
        <div>
          <h3>Software Developer · Vancouver Community Network</h3>
          <small>May – August 2026</small>
          <p>
            I automated CiviCRM setup and data seeding with Python and built a
            reproducible Docker environment for the team.
          </p>
          <Link className="text-link" to="/about">
            Experience and education
          </Link>
        </div>
      </section>
    </div>
  );
}
