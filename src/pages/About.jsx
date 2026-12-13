export default function About() {
  return (
    <div className="page container">
      <header className="about-heading">
        <h1>About</h1>
        <div className="about-intro">
          <p>
            I’m a software developer in Vancouver studying Cognitive Systems at
            the University of British Columbia, with a minor in Data Science.
          </p>
          <p>
            Computational cognition gives me a way to think about what people
            know when they make a decision. That matters in software. When an AI
            system suggests a change to a booking, what evidence does a
            dispatcher need before accepting it?
          </p>
          <p>
            My interest in entrepreneurship comes from questions like that. I
            look at how a business handles everyday work and where automation
            would help. Outside of software, I spend much of my time researching
            stocks, analyzing company data and following equity markets.
          </p>
          <a
            className="text-link"
            href="/sahil-litt-resume.pdf"
            download
            rel="noreferrer"
          >
            Download résumé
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
