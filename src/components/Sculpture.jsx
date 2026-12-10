import { Component, lazy, Suspense, useEffect, useRef, useState } from "react";
import PropTypes from "prop-types";

const Scene = lazy(() => import("./SculptureScene"));

function useMedia(query) {
  const [matches, setMatches] = useState(
    () => window.matchMedia(query).matches,
  );
  useEffect(() => {
    const media = window.matchMedia(query);
    const update = () => setMatches(media.matches);
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, [query]);
  return matches;
}

class SceneBoundary extends Component {
  static propTypes = {
    children: PropTypes.node,
    onFailure: PropTypes.func.isRequired,
  };
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.onFailure();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

export default function Sculpture() {
  const host = useRef(null);
  const reducedMotion = useMedia("(prefers-reduced-motion: reduce)");
  const smallScreen = useMedia("(max-width: 700px)");
  const [enabled, setEnabled] = useState(false);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(true);
  const [failed, setFailed] = useState(false);
  const [ready, setReady] = useState(false);
  const [pageVisible, setPageVisible] = useState(!document.hidden);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0.05 },
    );
    observer.observe(host.current);
    const onVisibility = () => setPageVisible(!document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);
  const showScene = !reducedMotion && !failed && (!smallScreen || enabled);
  return (
    <figure
      className="sculpture"
      ref={host}
      aria-label="A blue interwoven knot sculpture"
    >
      <div className="sculpture-stage">
        <img
          className={`sculpture-poster ${showScene && ready ? "poster-hidden" : ""}`}
          src="/sculpture.png"
          alt=""
          width="800"
          height="800"
          fetchPriority="high"
        />
        {showScene && (
          <SceneBoundary onFailure={() => setFailed(true)}>
            <Suspense fallback={null}>
              <Scene
                playing={!paused && visible && pageVisible}
                onReady={() => setReady(true)}
                onFailure={() => setFailed(true)}
              />
            </Suspense>
          </SceneBoundary>
        )}
      </div>
      <figcaption>
        <span>Interconnected, by design.</span>
        {reducedMotion || failed ? (
          <span className="sculpture-static">Still study</span>
        ) : smallScreen && !enabled ? (
          <button onClick={() => setEnabled(true)}>Explore in 3D</button>
        ) : (
          <button
            onClick={() => setPaused(!paused)}
            aria-pressed={paused}
            disabled={!ready}
          >
            {ready
              ? paused
                ? "Resume motion"
                : "Pause motion"
              : "Loading 3D…"}
          </button>
        )}
      </figcaption>
    </figure>
  );
}
