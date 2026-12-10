import { Link } from "react-router-dom";
import Sculpture from "../components/Sculpture";
import Arrow from "../components/Arrow";
import ProjectImage from "../components/ProjectImage";
import { projects } from "../data/projects";
export default function Home() {
  const featured = [projects[0], projects[2]];
  return (
    <div className="container">
      <section className="home-hero" aria-labelledby="home-title">
        <div className="hero-copy">
          <h1 id="home-title">Sahil Litt.</h1>
          <p className="hero-role">Software developer · Vancouver, BC</p>
          <p className="hero-statement">
            Thoughtful interfaces.
            <br />
            Reliable systems.
            <br />
            <span>Software that connects them.</span>
          </p>
          <p className="hero-description">
            I build across the stack, from real-time multiplayer games to tools
            that make everyday work easier. Studying Cognitive Systems at UBC.
          </p>
          <div className="hero-actions">
            <Link className="button" to="/projects">
              View selected work <Arrow />
            </Link>
            <a
              className="text-link"
              href="/sahil-litt-resume.pdf"
              target="_blank"
              rel="noreferrer"
            >
              Read my résumé <Arrow />
            </a>
          </div>
        </div>
        <Sculpture />
      </section>
      <section className="selected-work" aria-labelledby="selected-heading">
        <div className="section-heading">
          <h2 id="selected-heading">Selected work</h2>
          <Link className="text-link" to="/projects">
            All projects <Arrow />
          </Link>
        </div>
        <div className="featured-grid">
          {featured.map((project) => (
            <article key={project.id}>
              <Link
                className="project-preview-link"
                to={`/projects#${project.id}`}
                aria-label={`Explore ${project.name}`}
              >
                <ProjectImage
                  src={project.image}
                  name={project.name}
                  tone={project.id === "game-of-liars" ? "blue" : "sage"}
                />
              </Link>
              <div className="project-title-row">
                <h3>
                  <Link to={`/projects#${project.id}`}>{project.name}</Link>
                </h3>
                <Arrow />
              </div>
              <p>{project.summary}</p>
              <p className="project-meta">
                {project.technologies.slice(0, 4).join(" / ")}
              </p>
            </article>
          ))}
        </div>
        <Link className="project-note" to="/projects#souvenote">
          <span>
            Also built <strong>Souvenote</strong> — a digital greeting card
            platform through RiipenUp.
          </span>
          <Arrow />
        </Link>
      </section>
      <section
        className="experience-preview"
        aria-labelledby="experience-heading"
      >
        <div>
          <h2 id="experience-heading">
            Building beyond
            <br />
            the classroom.
          </h2>
          <Link className="text-link" to="/about">
            More about me <Arrow />
          </Link>
        </div>
        <div>
          <p className="experience-date">May — August 2026</p>
          <h3>Software Developer</h3>
          <p className="organization">Vancouver Community Network</p>
          <p>
            Built a reproducible Docker development environment for CiviCRM,
            automated setup with Python, and extended the platform with custom
            PHP extensions and a token-based theming system.
          </p>
          <p className="project-meta">Docker / Python / PHP / CiviCRM</p>
        </div>
      </section>
    </div>
  );
}
