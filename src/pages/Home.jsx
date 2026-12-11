import { useState } from "react";
import { Link } from "react-router-dom";
import Desk from "../components/Desk";
import { projects } from "../data/projects";
export default function Home() {
  const [selected, setSelected] = useState("work");
  const select = (id) => {
    setSelected(id);
    document.querySelector(".desk-index")?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
      block: "start",
    });
  };
  return (
    <div className="desk-home">
      <header className="desk-intro container">
        <div>
          <h1>Sahil Litt.</h1>
          <p>Software developer. Curious individual.</p>
        </div>
        <p>
          I spend a lot of time building software and researching stocks. This
          is a little space for both.
          <span>Vancouver, BC · Cognitive Systems at UBC</span>
        </p>
      </header>
      <Desk selected={selected} onSelect={select} />
      <section
        id="desk-detail"
        className="desk-detail container"
        aria-live="polite"
        aria-atomic="true"
      >
        {selected === "work" && (
          <>
            <div className="desk-detail-heading">
              <h2>On the laptop</h2>
              <Link className="text-link" to="/projects">
                View selected work
              </Link>
            </div>
            <div className="desk-projects">
              {[projects[0], projects[1], projects[4]].map((p) => (
                <Link key={p.id} to={`/projects#${p.id}`}>
                  <h3>{p.name}</h3>
                  <p>{p.summary}</p>
                  <span>{p.category}</span>
                </Link>
              ))}
            </div>
          </>
        )}
        {selected === "markets" && (
          <div className="desk-personal">
            <h2>Usually down a rabbit hole.</h2>
            <div>
              <p>
                Most of my free time goes into researching stocks and
                investments. I’m interested in equity markets and data analysis,
                and I like having something new to figure out.
              </p>
              <p>
                That interest also shows up in what I build. InvestorRadar is a
                project for exploring stock data and trends.
              </p>
              <Link className="text-link" to="/projects#investorradar">
                Explore InvestorRadar
              </Link>
            </div>
          </div>
        )}
        {selected === "about" && (
          <div className="desk-personal">
            <h2>A bit about me.</h2>
            <div>
              <p>
                I’m Sahil, a curious individual studying Cognitive Systems at
                UBC, with a minor in Data Science. I build across the stack,
                from multiplayer games to development tools.
              </p>
              <p>
                I’m based in Vancouver. Most recently, I worked on development
                environments, Python automation, and CiviCRM extensions at
                Vancouver Community Network.
              </p>
              <Link className="text-link" to="/about">
                More about me
              </Link>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
