export default function Footer() {
  return (
    <footer className="site-footer container">
      <div>
        <strong>Sahil Litt</strong>
        <p>Software Developer · Vancouver, Canada</p>
      </div>
      <nav className="links" aria-label="Contact and profiles">
        <a href="mailto:sahillitt@hotmail.com">Email</a>
        <a href="https://github.com/slitt9">GitHub</a>
        <a href="https://www.linkedin.com/in/sahil-litt">LinkedIn</a>
        <a href="/sahil-litt-resume.pdf" download>
          Résumé
        </a>
      </nav>
    </footer>
  );
}
