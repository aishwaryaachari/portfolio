import { Suspense, useEffect, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { Environment, useGLTF } from "@react-three/drei";
import FittedModel from "./FittedModel";
import ModelErrorBoundary from "./ModelErrorBoundary";
import {
  usePointerTarget,
  useReducedMotion,
  useSectionVisibility,
} from "./useModelSupport";

const WORKSTATION_MODEL = "/models/aishu-workstation.opt.glb";

type WorkstationSceneProps = {
  containerRef: React.RefObject<HTMLDivElement | null>;
  active: boolean;
  animate: boolean;
};

const WorkstationScene = ({
  containerRef,
  active,
  animate,
}: WorkstationSceneProps) => {
  const gltf = useGLTF(WORKSTATION_MODEL, false, true);
  const pointer = usePointerTarget("element", containerRef, animate && active);

  return (
    <Canvas
      frameloop={active ? (animate ? "always" : "demand") : "never"}
      dpr={[1, 1.5]}
      gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
      camera={{ position: [0, 0.85, 4.8], fov: 32, near: 0.1, far: 50 }}
      className="workstation-canvas-inner"
    >
      <ambientLight intensity={0.7} color="#d8bcff" />
      <directionalLight
        position={[-2.5, 3, 3.5]}
        intensity={1.35}
        color="#c7a9ff"
      />
      <pointLight
        position={[2, 2, 2.5]}
        intensity={5}
        distance={12}
        color="#fb8dff"
      />
      <Environment
        files="/models/char_enviorment.hdr"
        environmentIntensity={0.4}
      />
      <FittedModel
        object={gltf.scene}
        targetHeight={2}
        position={[0, -1.02, 0]}
        pointer={pointer}
        rotateX={0.08}
        rotateY={0.2}
        animate={animate && active}
      />
    </Canvas>
  );
};

const WorkstationModel = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const visible = useSectionVisibility(containerRef, 250);
  const reducedMotion = useReducedMotion();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    if (visible) {
      useGLTF.preload(WORKSTATION_MODEL, false, true);
      setMounted(true);
    }
  }, [visible]);

  return (
    <div className="workstation-canvas" ref={containerRef}>
      {mounted && (
        <ModelErrorBoundary>
          <Suspense fallback={null}>
            <WorkstationScene
              containerRef={containerRef}
              active={visible}
              animate={!reducedMotion}
            />
          </Suspense>
        </ModelErrorBoundary>
      )}
    </div>
  );
};

export default WorkstationModel;
