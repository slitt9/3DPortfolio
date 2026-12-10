/* React Three Fiber maps these JSX properties to Three.js, not DOM elements. */
/* eslint-disable react/no-unknown-property */
import { useEffect, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { MathUtils } from "three";
import PropTypes from "prop-types";

function Knot({ playing }) {
  const mesh = useRef();
  const time = useRef(0);
  useFrame((state, delta) => {
    if (!playing) return;
    time.current += Math.min(delta, 0.05);
    const t = time.current;
    mesh.current.rotation.x = MathUtils.damp(
      mesh.current.rotation.x,
      0.2 + state.pointer.y * 0.12,
      3,
      delta,
    );
    mesh.current.rotation.y = MathUtils.damp(
      mesh.current.rotation.y,
      -0.45 + Math.sin(t * 0.15) * 0.16 + state.pointer.x * 0.22,
      3,
      delta,
    );
    mesh.current.rotation.z = MathUtils.damp(
      mesh.current.rotation.z,
      -0.2 + Math.sin(t * 0.12) * 0.06,
      3,
      delta,
    );
  });
  return (
    <mesh
      ref={mesh}
      rotation={[0.2, -0.45, -0.2]}
      castShadow
      position={[0, 0.15, 0]}
    >
      <torusKnotGeometry args={[1.1, 0.34, 192, 32, 2, 3]} />
      <meshPhysicalMaterial
        color="#315bc7"
        metalness={0.28}
        roughness={0.25}
        clearcoat={0.7}
        clearcoatRoughness={0.2}
      />
    </mesh>
  );
}

function Lifecycle({ onReady, onFailure }) {
  const { gl, invalidate } = useThree();
  useEffect(() => {
    const canvas = gl.domElement;
    const lost = (event) => {
      event.preventDefault();
      onFailure();
    };
    canvas.addEventListener("webglcontextlost", lost);
    const frame = requestAnimationFrame(() => {
      invalidate();
      onReady();
    });
    return () => {
      cancelAnimationFrame(frame);
      canvas.removeEventListener("webglcontextlost", lost);
    };
  }, [gl, invalidate, onReady, onFailure]);
  return null;
}
Knot.propTypes = { playing: PropTypes.bool.isRequired };
Lifecycle.propTypes = {
  onReady: PropTypes.func.isRequired,
  onFailure: PropTypes.func.isRequired,
};

export default function SculptureScene({ playing, onReady, onFailure }) {
  return (
    <div className="sculpture-canvas" aria-hidden="true">
      <Canvas
        shadows
        dpr={[1, 1.5]}
        frameloop={playing ? "always" : "demand"}
        camera={{ position: [0, 0.3, 6.2], fov: 42 }}
        gl={{
          alpha: true,
          antialias: true,
          powerPreference: "low-power",
          preserveDrawingBuffer: true,
        }}
      >
        <ambientLight intensity={1.2} />
        <hemisphereLight args={["#e7efff", "#b8afa0", 2.1]} />
        <directionalLight
          position={[3, 5, 4]}
          intensity={4}
          castShadow
          shadow-mapSize={[1024, 1024]}
          shadow-normalBias={0.03}
        />
        <directionalLight position={[-4, 1, 2]} intensity={2} color="#afc5ff" />
        <directionalLight position={[0, 2, -3]} intensity={3} color="#ffffff" />
        <Knot playing={playing} />
        <mesh
          rotation={[-Math.PI / 2, 0, 0]}
          position={[0, -1.65, 0]}
          receiveShadow
        >
          <planeGeometry args={[20, 20]} />
          <shadowMaterial transparent opacity={0.09} />
        </mesh>
        <Lifecycle onReady={onReady} onFailure={onFailure} />
      </Canvas>
    </div>
  );
}
SculptureScene.propTypes = {
  playing: PropTypes.bool.isRequired,
  onReady: PropTypes.func.isRequired,
  onFailure: PropTypes.func.isRequired,
};
