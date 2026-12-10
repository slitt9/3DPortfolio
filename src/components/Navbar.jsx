import { NavLink, Link } from "react-router-dom";
import Arrow from "./Arrow";
export default function Navbar() {
  return (
    <header className="site-header container">
      <Link className="wordmark" to="/" aria-label="Sahil Litt home">
        Sahil Litt<span aria-hidden="true">.</span>
      </Link>
      <nav aria-label="Main navigation">
        <NavLink to="/projects">Work</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/contact">Contact</NavLink>
        <a
          className="resume-link"
          href="/sahil-litt-resume.pdf"
          target="_blank"
          rel="noreferrer"
        >
          Résumé <Arrow />
        </a>
      </nav>
    </header>
  );
}
