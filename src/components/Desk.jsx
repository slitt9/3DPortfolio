import { Link, useNavigate } from "react-router-dom";
import { Component, lazy, Suspense, useCallback, useState } from "react";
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
const destinations = {
  work: "/projects",
  markets: "/research",
  about: "/about",
};
export default function Desk() {
  const navigate = useNavigate();
  const [failed, fail] = useState(false),
    [ready, setReady] = useState(false);
  const onFailure = useCallback(() => fail(true), []),
    onReady = useCallback(() => setReady(true), []);
  return (
    <div
      className="desk-stage"
      data-ready={ready && !failed}
      role="group"
      aria-label="Interactive desk. Drag horizontally to rotate or select an object."
    >
      {(!ready || failed) && (
        <img
          src="/desk-poster.jpg"
          className="desk-poster"
          alt="Laptop, notebook and personal note"
        />
      )}
      {!failed && (
        <Boundary onFailure={onFailure}>
          <Suspense fallback={null}>
            <Scene
              onSelect={(id) => navigate(destinations[id])}
              onReady={onReady}
              onFailure={onFailure}
            />
          </Suspense>
        </Boundary>
      )}
      <nav
        className={ready && !failed ? "object-nav" : "object-nav fallback"}
        aria-label="Desk objects"
      >
        {Object.entries(destinations).map(([id, url], i) => (
          <Link key={id} to={url} className={id}>
            {["Laptop · Work", "Notebook · Research", "Note · About"][i]}
          </Link>
        ))}
      </nav>
    </div>
  );
}
