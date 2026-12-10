import {
  Component,
  lazy,
  Suspense,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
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
const initialRotation = [-0.16, -0.38];
export default function Sculpture() {
  const reducedMotion = useMedia("(prefers-reduced-motion: reduce)");
  const smallScreen = useMedia("(max-width: 700px)");
  const [enabled, setEnabled] = useState(false);
  const [failed, setFailed] = useState(false);
  const [ready, setReady] = useState(false);
  const [rotation, setRotation] = useState(initialRotation);
  const [expanded, setExpanded] = useState(false);
  const drag = useRef(null);
  const moved = useRef(false);
  const onReady = useCallback(() => setReady(true), []);
  const onFailure = useCallback(() => setFailed(true), []);
  const interactive = !reducedMotion && !failed;
  const showScene = interactive && (!smallScreen || enabled);
  const activate = () => {
    if (moved.current) {
      moved.current = false;
      return;
    }
    if (!showScene) {
      setEnabled(true);
      return;
    }
    if (ready) setExpanded((value) => !value);
  };
  function pointerDown(event) {
    if (!showScene || !ready) return;
    moved.current = false;
    drag.current = { x: event.clientX, y: event.clientY, rotation };
    event.currentTarget.setPointerCapture(event.pointerId);
  }
  function pointerMove(event) {
    if (!drag.current) return;
    const dx = event.clientX - drag.current.x;
    const dy = event.clientY - drag.current.y;
    if (Math.abs(dx) + Math.abs(dy) > 5) moved.current = true;
    setRotation([
      Math.max(-0.7, Math.min(0.7, drag.current.rotation[0] + dy * 0.006)),
      Math.max(-1.1, Math.min(1.1, drag.current.rotation[1] + dx * 0.008)),
    ]);
  }
  function pointerUp(event) {
    drag.current = null;
    if (event.currentTarget.hasPointerCapture(event.pointerId))
      event.currentTarget.releasePointerCapture(event.pointerId);
  }
  function keyDown(event) {
    if (["Enter", " "].includes(event.key)) {
      event.preventDefault();
      activate();
    } else if (event.key === "Escape") {
      setExpanded(false);
      setRotation(initialRotation);
    } else if (
      ["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(event.key)
    ) {
      event.preventDefault();
      setRotation(([x, y]) => [
        Math.max(
          -0.7,
          Math.min(
            0.7,
            x +
              (event.key === "ArrowUp"
                ? -0.15
                : event.key === "ArrowDown"
                  ? 0.15
                  : 0),
          ),
        ),
        Math.max(
          -1.1,
          Math.min(
            1.1,
            y +
              (event.key === "ArrowLeft"
                ? -0.15
                : event.key === "ArrowRight"
                  ? 0.15
                  : 0),
          ),
        ),
      ]);
    }
  }
  return (
    <figure className="sculpture" aria-label="Sahil Litt dimensional monogram">
      <div
        className="sculpture-stage monogram-stage"
        role={interactive ? "button" : undefined}
        tabIndex={interactive ? 0 : undefined}
        aria-label={
          showScene
            ? "Interactive SL monogram"
            : interactive
              ? "Activate interactive SL monogram"
              : undefined
        }
        aria-describedby={interactive ? "monogram-instructions" : undefined}
        aria-pressed={interactive ? expanded : undefined}
        data-ready={ready && showScene}
        onPointerDown={interactive ? pointerDown : undefined}
        onPointerMove={interactive ? pointerMove : undefined}
        onPointerUp={interactive ? pointerUp : undefined}
        onPointerCancel={() => {
          drag.current = null;
          moved.current = false;
        }}
        onClick={interactive ? activate : undefined}
        onKeyDown={interactive ? keyDown : undefined}
      >
        <img
          className={`sculpture-poster ${showScene && ready ? "poster-hidden" : ""}`}
          src="/sculpture.png"
          alt=""
          width="800"
          height="800"
          fetchPriority="high"
          draggable="false"
        />
        {showScene && (
          <SceneBoundary onFailure={onFailure}>
            <Suspense fallback={null}>
              <Scene
                rotation={rotation}
                expanded={expanded}
                onReady={onReady}
                onFailure={onFailure}
              />
            </Suspense>
          </SceneBoundary>
        )}
      </div>
      <span id="monogram-instructions" className="sr-only">
        Drag or use arrow keys to rotate. Click or press Enter to separate the
        letters. Escape resets the view.
      </span>
    </figure>
  );
}
