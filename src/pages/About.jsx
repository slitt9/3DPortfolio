export default function About() {
  return (
    <div className="page container">
      <header className="about-heading">
        <h1>
          A little more about me.
        </h1>
        <div className="about-intro">
          <p>
            I’m Sahil, a software developer based in Vancouver. I study
            Cognitive Systems at the University of British Columbia, with a
            minor in Data Science.
          </p>
          <p>
            My work spans interfaces, APIs, databases, and development tooling.
            I’m interested in how people use software, and in building the
            systems that make those experiences reliable.
          </p>
          <p>
            I’m curious by nature. Outside of building software, I spend most of
            my time researching stocks and investments. I’m especially interested
            in data analysis and equity markets.
          </p>
          <a
            className="text-link"
            href="/sahil-litt-resume.pdf"
            target="_blank"
            rel="noreferrer"
          >
            View my résumé
          </a>
        </div>
      </header>
      <section className="resume-section">
        <h2>Experience</h2>
        <div>
          <div className="resume-row-heading">
            <h3>Software Developer</h3>
            <p>May — August 2026</p>
          </div>
          <p className="organization">
            Vancouver Community Network · Vancouver, BC
          </p>
          <ul className="experience-list">
            <li>
              Designed a reproducible CiviCRM development environment using
              multi-stage Dockerfiles, Docker Compose, and pinned base image
              digests.
            </li>
            <li>
              Built Python automation for data seeding and environment setup to
              eliminate manual configuration steps.
            </li>
            <li>
              Extended CiviCRM through custom PHP extensions and introduced a
              token-based CSS theming system verified with static-analysis
              scripts.
            </li>
          </ul>
        </div>
      </section>
      <section className="resume-section">
        <h2>Education</h2>
        <div>
          <div className="resume-row-heading">
            <h3>University of British Columbia</h3>
            <p>Expected May 2027</p>
          </div>
          <p className="organization">Bachelor of Arts · Cognitive Systems</p>
          <p>
            Mind, Language, and Computation
            <br />
            Minor in Data Science · GPA 3.50 / 4.33
          </p>
          <p className="muted">
            Coursework in software construction, data structures and algorithms,
            computer systems, statistics, and symbolic logic.
          </p>
        </div>
      </section>
      <section className="resume-section">
        <h2>Technical skills</h2>
        <dl className="skill-list">
          <div>
            <dt>Languages</dt>
            <dd>
              JavaScript, TypeScript, Python, Java, PHP, SQL, C/C++, R, Assembly
            </dd>
          </div>
          <div>
            <dt>Web & applications</dt>
            <dd>
              React, Next.js, Node.js, Express, NestJS, Socket.IO, Tailwind CSS
            </dd>
          </div>
          <div>
            <dt>Data & infrastructure</dt>
            <dd>
              PostgreSQL, Oracle, MongoDB, Docker, Docker Compose, AWS Cognito,
              Git, Vercel, Render
            </dd>
          </div>
        </dl>
      </section>
    </div>
  );
}
