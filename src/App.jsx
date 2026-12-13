import Research from "./pages/Research";
import { Navigate } from "react-router-dom";
import { projects } from "./data/projects";
import { useEffect, useRef } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
  Link,
} from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Projects from "./pages/Projects";
import About from "./pages/About";
import Contact from "./pages/Contact";

function RouteEffects() {
  const { pathname, hash } = useLocation();
  const previousPath = useRef(pathname);
  useEffect(() => {
    const titles = {
      "/": "Software Developer",
      "/projects": "Selected Work",
      "/research": "Notes & Research",
      "/about": "About",
      "/contact": "Contact",
    };
    const project = projects.find((p) => pathname === "/projects/" + p.id);
    document.title =
      (project?.name || titles[pathname] || "Page not found") + " — Sahil Litt";
    const description =
      project?.summary ||
      {
        "/research":
          "Open questions in cognition, AI, software and financial markets.",
        "/about":
          "Sahil Litt studies Cognitive Systems and Data Science at UBC in Vancouver.",
        "/projects":
          "Software projects, technical contributions and implementation details.",
        "/contact": "Contact Sahil Litt by email.",
      }[pathname] ||
      "Sahil Litt builds full-stack applications and automates business operations in Vancouver.";
    for (const [key, value] of Object.entries({
      title: document.title,
      description,
      url: location.origin + pathname,
    }))
      document.querySelector('meta[property="og:' + key + '"]').content = value;
    document.querySelector('meta[name="description"]').content = description;
    if (previousPath.current !== pathname && !hash)
      document.getElementById("main-content")?.focus({ preventScroll: true });
    previousPath.current = pathname;
    if (!hash) window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}
export default function App() {
  return (
    <BrowserRouter>
      <RouteEffects />
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/research" element={<Research />} />
          {projects.map((p) => (
            <Route
              key={p.id}
              path={"/projects/" + p.id}
              element={<Navigate replace to={"/projects#" + p.id} />}
            />
          ))}
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route
            path="*"
            element={
              <section className="page container">
                <h1>Page not found.</h1>
                <p className="page-intro">
                  That page may have moved. You can find my work below.
                </p>
                <Link className="button" to="/projects">
                  Explore projects
                </Link>
              </section>
            }
          />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  );
}
