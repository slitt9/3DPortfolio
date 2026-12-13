/* eslint-disable react/no-unknown-property */
import { useEffect, useMemo } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import { CanvasTexture, SRGBColorSpace, PMREMGenerator } from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import PropTypes from "prop-types";

function usePaper(draw, width = 1024, height = 768) {
  const texture = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    draw(canvas.getContext("2d"), width, height);
    const result = new CanvasTexture(canvas);
    result.colorSpace = SRGBColorSpace;
    result.anisotropy = 4;
    return result;
  }, [draw, width, height]);
  useEffect(() => () => texture.dispose(), [texture]);
  return texture;
}
const screenDrawing = (c, w, h) => {
  c.fillStyle = "#182c29";
  c.fillRect(0, 0, w, h);
  c.fillStyle = "#a5b7ac";
  c.font = "24px sans-serif";
  c.fillText("SAHIL / PROJECTS", 60, 65);
  c.fillStyle = "#f5f2e6";
  c.font = "500 62px sans-serif";
  c.fillText("Selected work", 60, 170);
  ["Game of Liars", "Dispatch & Fleet", "Sikhya Punjab"].forEach((name, i) => {
    const y = 285 + i * 130;
    c.strokeStyle = "#44605a";
    c.beginPath();
    c.moveTo(60, y - 45);
    c.lineTo(960, y - 45);
    c.stroke();
    c.fillStyle = "#eff1e7";
    c.font = "38px sans-serif";
    c.fillText(name, 60, y + 10);
    c.fillStyle = "#a5b7ac";
    c.font = "22px sans-serif";
    c.fillText(
      ["Real-time multiplayer", "Business automation", "Punjabi literacy"][i],
      60,
      y + 49,
    );
  });
  c.fillStyle = "#c6db8c";
  c.font = "24px sans-serif";
  c.fillText("Select the laptop to explore", 60, 710);
};
const notebookDrawing = (c, w, h) => {
  c.fillStyle = "#ede8d7";
  c.fillRect(0, 0, w, h);
  c.fillStyle = "#23483d";
  c.font = "600 62px sans-serif";
  c.fillText("Notes &", 76, 130);
  c.fillText("Research", 76, 205);
  c.font = "30px sans-serif";
  c.fillStyle = "#516054";
  ["Equity markets", "Data analysis", "Stocks & investments"].forEach((v, i) =>
    c.fillText(v, 76, 330 + i * 70),
  );
  c.strokeStyle = "#b7b8a7";
  c.lineWidth = 2;
  for (let y = 520; y < h - 55; y += 52) {
    c.beginPath();
    c.moveTo(70, y);
    c.lineTo(w - 60, y);
    c.stroke();
  }
};
const noteDrawing = (c, w, h) => {
  c.fillStyle = "#eee2ad";
  c.fillRect(0, 0, w, h);
  c.fillStyle = "#3c4435";
  c.font = "600 68px sans-serif";
  c.fillText("Sahil Litt", 50, 115);
  c.font = "38px sans-serif";
  c.fillText("Cognitive Systems", 50, 205);
  c.fillText("Software Developer", 50, 268);
  c.fillText("Vancouver / UBC", 50, 365);
};
const ballDrawing = (c) => {
  c.fillStyle = "#fffdf2";
  c.beginPath();
  c.arc(128, 128, 122, 0, Math.PI * 2);
  c.fill();
  c.strokeStyle = "#172820";
  c.lineWidth = 6;
  c.stroke();
  const polygon = (x, y, r) => {
    c.beginPath();
    for (let i = 0; i < 5; i++) {
      const a = -Math.PI / 2 + (i * Math.PI * 2) / 5;
      const px = x + Math.cos(a) * r,
        py = y + Math.sin(a) * r;
      if (i === 0) c.moveTo(px, py);
      else c.lineTo(px, py);
    }
    c.closePath();
    c.fillStyle = "#172820";
    c.fill();
  };
  polygon(128, 128, 43);
  for (let i = 0; i < 5; i++) {
    const a = -Math.PI / 2 + (i * Math.PI * 2) / 5;
    const x = 128 + Math.cos(a) * 104,
      y = 128 + Math.sin(a) * 104;
    polygon(x, y, 30);
    c.beginPath();
    c.moveTo(128 + Math.cos(a) * 43, 128 + Math.sin(a) * 43);
    c.lineTo(x, y);
    c.stroke();
  }
};
function Surface({ map, position, rotation, size }) {
  return (
    <mesh position={position} rotation={rotation}>
      <planeGeometry args={size} />
      <meshStandardMaterial
        map={map}
        roughness={0.8}
        transparent
        polygonOffset
        polygonOffsetFactor={-1}
      />
    </mesh>
  );
}
Surface.propTypes = {
  map: PropTypes.object.isRequired,
  position: PropTypes.array,
  rotation: PropTypes.array,
  size: PropTypes.array.isRequired,
};
function DeskObjects({ onSelect }) {
  const screen = usePaper(screenDrawing),
    notebook = usePaper(notebookDrawing, 768, 1024),
    note = usePaper(noteDrawing, 700, 460),
    ball = usePaper(ballDrawing, 256, 256);
  const { invalidate, gl } = useThree();
  const photo = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 256;
    canvas.height = 320;
    const c = canvas.getContext("2d");
    c.fillStyle = "#f5f2e6";
    c.fillRect(0, 0, 256, 320);
    const t = new CanvasTexture(canvas);
    t.colorSpace = SRGBColorSpace;
    return t;
  }, []);
  useEffect(() => {
    let alive = true;
    const img = new Image();
    img.onload = () => {
      if (!alive) return;
      const c = photo.image.getContext("2d");
      c.drawImage(img, 315, 145, 225, 405, 12, 12, 232, 270);
      c.fillStyle = "#182c29";
      c.font = "bold 22px sans-serif";
      c.fillText("ZYZZ", 93, 307);
      photo.needsUpdate = true;
      invalidate();
    };
    img.src = "/zyzz-sticker.jpg";
    return () => {
      alive = false;
      photo.dispose();
    };
  }, [photo, invalidate]);
  const events = (id) => ({
    onClick: (e) => {
      if (e.delta > 5) return;
      e.stopPropagation();
      onSelect(id);
    },
    onPointerOver: (e) => {
      e.stopPropagation();
      gl.domElement.style.cursor = "pointer";
    },
    onPointerOut: () => {
      gl.domElement.style.cursor = "";
    },
  });
  return (
    <>
      <group
        position={[-1.15, 0.12, 0.05]}
        rotation={[0, 0.1, 0]}
        {...events("work")}
      >
        <RoundedBox
          args={[4.15, 0.14, 2.7]}
          radius={0.045}
          smoothness={4}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial
            color="#999f9d"
            metalness={0.75}
            roughness={0.33}
          />
        </RoundedBox>
        <RoundedBox
          args={[3.55, 0.025, 1.05]}
          position={[0, 0.085, -0.37]}
          radius={0.01}
          smoothness={3}
        >
          <meshStandardMaterial color="#333a39" />
        </RoundedBox>
        {Array.from({ length: 5 }, (_, r) =>
          Array.from({ length: 13 }, (_, col) => (
            <mesh
              key={`${r}-${col}`}
              position={[-1.58 + col * 0.263, 0.106, -0.76 + r * 0.195]}
            >
              <boxGeometry args={[0.225, 0.018, 0.15]} />
              <meshStandardMaterial color="#202827" roughness={0.7} />
            </mesh>
          )),
        )}
        <RoundedBox
          args={[1.38, 0.009, 0.69]}
          position={[0, 0.079, 0.73]}
          radius={0.004}
          smoothness={3}
        >
          <meshStandardMaterial
            color="#89938e"
            metalness={0.65}
            roughness={0.4}
          />
        </RoundedBox>
        <Surface
          map={ball}
          position={[-1.39, 0.09, 0.69]}
          rotation={[-Math.PI / 2, 0, -0.19]}
          size={[0.58, 0.58]}
        />
        <Surface
          map={photo}
          position={[1.34, 0.09, 0.64]}
          rotation={[-Math.PI / 2, 0, 0.17]}
          size={[0.55, 0.69]}
        />
        <group position={[0, 0.08, -1.22]} rotation={[-0.22, 0, 0]}>
          <RoundedBox
            args={[4.15, 2.68, 0.12]}
            position={[0, 1.34, 0]}
            radius={0.045}
            smoothness={4}
            castShadow
          >
            <meshStandardMaterial
              color="#777f7a"
              metalness={0.8}
              roughness={0.25}
            />
          </RoundedBox>
          <mesh position={[0, 1.34, 0.069]}>
            <planeGeometry args={[3.96, 2.49]} />
            <meshBasicMaterial color="#121c19" />
          </mesh>
          <mesh position={[0, 1.36, 0.075]}>
            <planeGeometry args={[3.78, 2.28]} />
            <meshBasicMaterial map={screen} />
          </mesh>
          <mesh position={[0, 2.61, 0.079]}>
            <circleGeometry args={[0.018, 12]} />
            <meshStandardMaterial color="#030907" />
          </mesh>
        </group>
      </group>
      <group
        position={[2.35, 0.07, 0.45]}
        rotation={[0, -0.22, 0]}
        {...events("markets")}
      >
        <RoundedBox
          args={[2.08, 0.15, 2.8]}
          radius={0.045}
          smoothness={3}
          castShadow
        >
          <meshStandardMaterial color={"#244537"} roughness={0.9} />
        </RoundedBox>
        <mesh position={[0, 0.088, 0]}>
          <boxGeometry args={[1.98, 0.045, 2.68]} />
          <meshStandardMaterial color="#d4ceb9" />
        </mesh>
        <Surface
          map={notebook}
          position={[0, 0.12, 0]}
          rotation={[-Math.PI / 2, 0, 0]}
          size={[1.94, 2.62]}
        />
        <mesh position={[-0.84, 0.13, 0]}>
          <boxGeometry args={[0.015, 0.005, 2.62]} />
          <meshStandardMaterial color="#b8b298" />
        </mesh>
        <group position={[0.91, 0.21, 0.3]} rotation={[0, 0, -0.08]}>
          <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
            <cylinderGeometry args={[0.035, 0.035, 1.9, 16]} />
            <meshStandardMaterial
              color="#233529"
              metalness={0.4}
              roughness={0.3}
            />
          </mesh>
          <mesh position={[0, 0, 1]} rotation={[Math.PI / 2, 0, 0]}>
            <coneGeometry args={[0.035, 0.13, 16]} />
            <meshStandardMaterial
              color="#c8b385"
              metalness={0.7}
              roughness={0.3}
            />
          </mesh>
        </group>
      </group>
      <group
        position={[-1.85, 0.028, 2.26]}
        rotation={[0, -0.1, 0]}
        {...events("about")}
      >
        <mesh castShadow>
          <boxGeometry args={[2.12, 0.02, 1.4]} />
          <meshStandardMaterial color="#d6c582" />
        </mesh>
        <Surface
          map={note}
          position={[0, 0.013, 0]}
          rotation={[-Math.PI / 2, 0, 0]}
          size={[2.12, 1.4]}
        />
      </group>
      <mesh position={[0, -0.12, 0]} receiveShadow>
        <boxGeometry args={[200, 0.2, 200]} />
        <shadowMaterial transparent opacity={0.12} />
      </mesh>
    </>
  );
}
DeskObjects.propTypes = {
  onSelect: PropTypes.func.isRequired,
};
function Studio({ onReady, onFailure }) {
  const { gl, scene, invalidate, camera, size } = useThree();
  useEffect(() => {
    const canvas = gl.domElement;
    canvas.setAttribute("aria-hidden", "true");
    let start = null,
      angle = 0.39;
    const draw = () => {
      camera.position.set(
        Math.sin(angle) * 11.85,
        8,
        0.3 + Math.cos(angle) * 11.85,
      );
      camera.lookAt(0, 0.65, 0.3);
      camera.zoom = Math.min(1.44, (1.14 * size.width) / size.height);
      camera.updateProjectionMatrix();
      invalidate();
    };
    const down = (e) => {
      if (e.isPrimary) {
        start = { x: e.clientX, a: angle };
        canvas.setPointerCapture(e.pointerId);
      }
    };
    const move = (e) => {
      if (!start || !e.isPrimary) return;
      angle = Math.max(
        -0.63,
        Math.min(0.72, start.a - (e.clientX - start.x) * 0.007),
      );
      draw();
    };
    const stop = () => {
      start = null;
    };
    const events = {
      pointerdown: down,
      pointermove: move,
      pointerup: stop,
      pointercancel: stop,
      lostpointercapture: stop,
    };
    draw();
    for (const [event, fn] of Object.entries(events))
      canvas.addEventListener(event, fn);
    return () => {
      for (const [event, fn] of Object.entries(events))
        canvas.removeEventListener(event, fn);
    };
  }, [camera, gl, size.width, size.height, invalidate]);
  useEffect(() => {
    const generator = new PMREMGenerator(gl),
      room = new RoomEnvironment();
    const environment = generator.fromScene(room, 0.04);
    scene.environment = environment.texture;
    scene.environmentIntensity = 0.4;
    room.dispose();
    generator.dispose();
    const lost = (e) => {
      e.preventDefault();
      onFailure();
    };
    gl.domElement.addEventListener("webglcontextlost", lost);
    const frame = requestAnimationFrame(() => {
      invalidate();
      onReady();
    });
    return () => {
      cancelAnimationFrame(frame);
      gl.domElement.removeEventListener("webglcontextlost", lost);
      scene.environment = null;
      environment.dispose();
    };
  }, [gl, scene, invalidate, onReady, onFailure]);
  return null;
}
Studio.propTypes = {
  onReady: PropTypes.func.isRequired,
  onFailure: PropTypes.func.isRequired,
};
export default function DeskScene({
  onSelect,

  onReady,
  onFailure,
}) {
  return (
    <Canvas
      shadows
      dpr={[1, 1.5]}
      frameloop="demand"
      camera={{ position: [5.7, 8, 10.4], fov: 40 }}
      gl={{
        antialias: true,
        powerPreference: "low-power",
        preserveDrawingBuffer: false,
      }}
    >
      <color attach="background" args={["#f7f7f2"]} />
      <ambientLight intensity={0.6} />
      <directionalLight
        position={[-5, 9, 4]}
        intensity={1.8}
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-left={-8}
        shadow-camera-right={8}
        shadow-camera-top={8}
        shadow-camera-bottom={-8}
        shadow-normalBias={0.025}
        shadow-radius={4}
      />
      <DeskObjects onSelect={onSelect} />
      <Studio onReady={onReady} onFailure={onFailure} />
    </Canvas>
  );
}
DeskScene.propTypes = { ...DeskObjects.propTypes, ...Studio.propTypes };
