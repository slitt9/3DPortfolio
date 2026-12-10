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
      "/about": "About",
      "/contact": "Contact",
    };
    document.title = `${titles[pathname] || "Page not found"} — Sahil Litt`;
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
