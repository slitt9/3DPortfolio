import { Link } from "react-router-dom";
import Arrow from "./Arrow";
export default function Footer() {
  return (
    <footer className="site-footer container">
      <div className="footer-invitation">
        <h2>Have something in mind?</h2>
        <Link className="text-link" to="/contact">
          Let’s talk <Arrow />
        </Link>
      </div>
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Sahil Litt</p>
        <nav aria-label="Social links">
          <a href="https://github.com/slitt9" target="_blank" rel="noreferrer">
            GitHub <Arrow />
          </a>
          <a
            href="https://www.linkedin.com/in/sahil-litt"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn <Arrow />
          </a>
          <a href="mailto:sahillitt@hotmail.com">
            Email <Arrow />
          </a>
        </nav>
        <p>Vancouver, BC</p>
      </div>
    </footer>
  );
}
