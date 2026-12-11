import { Link } from "react-router-dom";
export default function Footer() {
  return (
    <footer className="site-footer container">
      <div className="footer-invitation">
        <h2>Say hello.</h2>
        <Link className="text-link" to="/contact">
          Let’s talk
        </Link>
      </div>
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Sahil Litt</p>
        <nav aria-label="Social links">
          <a href="https://github.com/slitt9" target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/sahil-litt"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
          <a href="mailto:sahillitt@hotmail.com">
            Email
          </a>
        </nav>
        <p>Vancouver, BC</p>
      </div>
    </footer>
  );
}
