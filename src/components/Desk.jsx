import {
  Component,
  lazy,
  Suspense,
  useCallback,
  useEffect,
  useState,
} from "react";
import PropTypes from "prop-types";
const Scene = lazy(() => import("./DeskScene"));
class Boundary extends Component {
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
Boundary.propTypes = {
  onFailure: PropTypes.func.isRequired,
  children: PropTypes.node,
};
export default function Desk({ selected, onSelect }) {
  const [enabled, setEnabled] = useState(
    () =>
      !window.matchMedia("(max-width: 700px), (prefers-reduced-motion: reduce)")
        .matches,
  );
  const [reduced, setReduced] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const [ready, setReady] = useState(false),
    [failed, setFailed] = useState(false),
    [reset, setReset] = useState(0);
  const onReady = useCallback(() => setReady(true), []),
    onFailure = useCallback(() => setFailed(true), []);
  useEffect(() => {
    const m = window.matchMedia("(prefers-reduced-motion: reduce)");
    const change = () => setReduced(m.matches);
    m.addEventListener("change", change);
    return () => m.removeEventListener("change", change);
  }, []);
  const show = enabled && !reduced && !failed;
  return (
    <section className="desk-experience" aria-label="Explore Sahil’s desk">
      <div className="desk-stage" data-ready={show && ready}>
        <img
          className={`desk-poster ${show && ready ? "poster-hidden" : ""}`}
          src="/desk-poster.png"
          alt="Sahil’s desk: a laptop with soccer-ball and Zyzz stickers, an open notebook about markets, and an introductory note."
          width="1440"
          height="680"
          fetchPriority="high"
        />
        {show && (
          <div className="desk-canvas" aria-hidden="true">
            <Boundary onFailure={onFailure}>
              <Suspense fallback={null}>
                <Scene
                  selected={selected}
                  onSelect={onSelect}
                  onReady={onReady}
                  onFailure={onFailure}
                  reset={reset}
                />
              </Suspense>
            </Boundary>
          </div>
        )}
        {show && (
          <button
            className="desk-still"
            onClick={() => {
              setEnabled(false);
              setReady(false);
            }}
          >
            Use still image
          </button>
        )}
        <div className="desk-controls">
          <span>
            {failed
              ? "The desk is available as a still image."
              : show
                ? "Drag to look around. Select an object to explore."
                : "A few things on my desk."}
          </span>
          {show && (
            <button onClick={() => setReset((v) => v + 1)}>Reset view</button>
          )}
          {!enabled && !reduced && !failed && (
            <button onClick={() => setEnabled(true)}>Explore in 3D</button>
          )}
        </div>
      </div>
      <div className="desk-index" aria-label="Desk contents">
        {[
          ["work", "Laptop", "Things I’ve built"],
          ["markets", "Notebook", "What I’m curious about"],
          ["about", "Note", "A bit about me"],
        ].map(([id, object, title]) => (
          <button
            key={id}
            aria-pressed={selected === id}
            aria-controls="desk-detail"
            onClick={() => onSelect(id)}
          >
            <span>{object}</span>
            <strong>{title}</strong>
          </button>
        ))}
      </div>
    </section>
  );
}
Desk.propTypes = {
  selected: PropTypes.string.isRequired,
  onSelect: PropTypes.func.isRequired,
};
