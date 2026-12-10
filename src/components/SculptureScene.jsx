/* eslint-disable react/no-unknown-property */
import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { MathUtils, PMREMGenerator } from "three";
import { FontLoader } from "three/addons/loaders/FontLoader.js";
import { TextGeometry } from "three/addons/geometries/TextGeometry.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import PropTypes from "prop-types";
import fontData from "../data/monogram-font.json";

function Monogram({ rotation, expanded }) {
  const group = useRef();
  const s = useRef();
  const l = useRef();
  const { invalidate } = useThree();
  const progress = useRef(0);
  const geometries = useMemo(() => {
    const font = new FontLoader().parse(fontData);
    return ["S", "L"].map((letter) => {
      const geometry = new TextGeometry(letter, {
        font,
        size: 2.5,
        depth: 0.55,
        curveSegments: 16,
        bevelEnabled: true,
        bevelThickness: 0.04,
        bevelSize: 0.025,
        bevelSegments: 5,
      });
      geometry.center();
      return geometry;
    });
  }, []);
  useEffect(
    () => () => geometries.forEach((geometry) => geometry.dispose()),
    [geometries],
  );
  useEffect(() => {
    invalidate();
  }, [rotation, expanded, invalidate]);
  useFrame((state, elapsed) => {
    // Only interaction schedules frames. Stop once the requested pose settles.
    const dt = Math.min(elapsed, 0.05);
    const target = expanded ? 1 : 0;
    group.current.rotation.x = MathUtils.damp(
      group.current.rotation.x,
      rotation[0],
      8,
      dt,
    );
    group.current.rotation.y = MathUtils.damp(
      group.current.rotation.y,
      rotation[1],
      8,
      dt,
    );
    progress.current = MathUtils.damp(progress.current, target, 8, dt);
    const t = progress.current;
    s.current.position.set(-0.72 - t * 0.22, 0.2 + t * 0.12, 0.2 + t * 0.5);
    l.current.position.set(0.72 + t * 0.22, -0.2 - t * 0.12, -0.15 - t * 0.35);
    s.current.rotation.y = -t * 0.12;
    l.current.rotation.y = t * 0.15;
    const unsettled =
      Math.abs(progress.current - target) +
      Math.abs(group.current.rotation.x - rotation[0]) +
      Math.abs(group.current.rotation.y - rotation[1]);
    if (unsettled > 0.001) invalidate();
  });
  return (
    <group ref={group} rotation={[rotation[0], rotation[1], 0]}>
      <mesh
        ref={s}
        geometry={geometries[0]}
        position={[-0.72, 0.2, 0.2]}
        castShadow
      >
        <meshPhysicalMaterial
          attach="material-0"
          color="#3159c9"
          metalness={0.5}
          roughness={0.23}
          clearcoat={0.8}
        />
        <meshStandardMaterial
          attach="material-1"
          color="#c4ccd5"
          metalness={1}
          roughness={0.24}
        />
      </mesh>
      <mesh
        ref={l}
        geometry={geometries[1]}
        position={[0.72, -0.2, -0.15]}
        castShadow
      >
        <meshStandardMaterial
          attach="material-0"
          color="#d3d8df"
          metalness={1}
          roughness={0.22}
        />
        <meshPhysicalMaterial
          attach="material-1"
          color="#2349b1"
          metalness={0.5}
          roughness={0.26}
          clearcoat={0.7}
        />
      </mesh>
    </group>
  );
}
function Studio({ onReady, onFailure }) {
  const { gl, scene, invalidate } = useThree();
  useEffect(() => {
    const generator = new PMREMGenerator(gl);
    const room = new RoomEnvironment();
    const environment = generator.fromScene(room, 0.04);
    scene.environment = environment.texture;
    room.dispose();
    generator.dispose();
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
      scene.environment = null;
      environment.dispose();
    };
  }, [gl, scene, invalidate, onReady, onFailure]);
  return null;
}
export default function SculptureScene({
  rotation,
  expanded,
  onReady,
  onFailure,
}) {
  return (
    <div className="sculpture-canvas" aria-hidden="true">
      <Canvas
        shadows
        dpr={[1, 1.5]}
        frameloop="demand"
        camera={{ position: [0, 0.15, 6.8], fov: 40 }}
        gl={{
          alpha: true,
          antialias: true,
          powerPreference: "low-power",
          preserveDrawingBuffer: true,
        }}
      >
        <ambientLight intensity={0.5} />
        <directionalLight
          position={[3, 5, 4]}
          intensity={3}
          castShadow
          shadow-mapSize={[1024, 1024]}
          shadow-normalBias={0.03}
          shadow-radius={4}
        />
        <Monogram rotation={rotation} expanded={expanded} />
        <mesh
          rotation={[-Math.PI / 2, 0, 0]}
          position={[0, -1.45, 0]}
          receiveShadow
        >
          <planeGeometry args={[20, 20]} />
          <shadowMaterial transparent opacity={0.09} />
        </mesh>
        <Studio onReady={onReady} onFailure={onFailure} />
      </Canvas>
    </div>
  );
}
const poseProps = {
  rotation: PropTypes.arrayOf(PropTypes.number).isRequired,
  expanded: PropTypes.bool.isRequired,
};
const lifecycleProps = {
  onReady: PropTypes.func.isRequired,
  onFailure: PropTypes.func.isRequired,
};
Monogram.propTypes = poseProps;
Studio.propTypes = lifecycleProps;
SculptureScene.propTypes = { ...poseProps, ...lifecycleProps };
