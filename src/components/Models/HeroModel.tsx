import { Suspense, useCallback, useEffect, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { Environment, useGLTF } from "@react-three/drei";
import { gsap } from "gsap";
import { useLoading } from "../../context/LoadingProvider";
import { setAllTimeline, setCharTimeline } from "../utils/GsapScroll";
import { setProgress } from "../Loading";
import FittedModel from "./FittedModel";
import ModelErrorBoundary from "./ModelErrorBoundary";
import { useReducedMotion } from "./useModelSupport";
import { useHeroPointer } from "./useHeroPointer";

const HERO_MODEL = "/models/aishu-hero.opt.glb";
let loadingProgress: ReturnType<typeof setProgress> | null = null;
let scrollTimelinesInitialized = false;

interface HeroSceneProps {
  active: boolean;
  animate: boolean;
  onLoaded: () => void;
}

const HeroScene = ({ active, animate, onLoaded }: HeroSceneProps) => {
  const gltf = useGLTF(HERO_MODEL, false, true);
  const pointer = useHeroPointer("landingDiv", animate && active);

  useEffect(() => {
    onLoaded();
    gsap.to(".character-rim", {
      y: "55%",
      opacity: 1,
      delay: 0.2,
      duration: 2,
      ease: "power2.inOut",
    });
    if (!scrollTimelinesInitialized) {
      setCharTimeline();
      setAllTimeline();
      scrollTimelinesInitialized = true;
    }
  }, [onLoaded]);

  return (
    <Canvas
      frameloop={active ? (animate ? "always" : "demand") : "never"}
      dpr={[1, 1.75]}
      gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
      camera={{ position: [0, 0, 4.2], fov: 32, near: 0.1, far: 50 }}
      className="hero-canvas"
    >
      <ambientLight intensity={0.75} color="#d8bcff" />
      <directionalLight position={[-2.5, 2, 3.5]} intensity={1.5} color="#c7a9ff" />
      <pointLight position={[2.5, 1.5, 2.5]} intensity={6} distance={12} color="#fb8dff" />
      <Environment
        files="/models/char_enviorment.hdr"
        environmentIntensity={0.45}
      />
      <FittedModel
        object={gltf.scene}
        targetHeight={2.05}
        position={[0, -1.02, 0]}
        pointer={pointer}
        rotateX={0.12}
        rotateY={0.28}
        animate={animate && active}
      />
    </Canvas>
  );
};

const HeroModel = () => {
  const { setLoading } = useLoading();
  const reducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [active, setActive] = useState(true);

  if (!loadingProgress) {
    loadingProgress = setProgress(setLoading);
  }

  const handleLoaded = useCallback(() => {
    loadingProgress?.loaded();
  }, []);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      const limit = window.innerHeight * 0.85;
      const progress = Math.min(1, Math.max(0, window.scrollY / limit));
      const opacity = 1 - progress;
      const element = containerRef.current;
      if (element) {
        element.style.opacity = String(opacity);
        element.style.visibility = opacity <= 0.01 ? "hidden" : "visible";
      }
      setActive(opacity > 0.01);
      frame = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    frame = requestAnimationFrame(update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <div className="character-container">
      <div className="character-model" ref={containerRef}>
        <div className="character-rim" />
        <div className="character-hover" />
        <ModelErrorBoundary onError={() => loadingProgress?.clear()}>
          <Suspense fallback={null}>
            <HeroScene
              active={active}
              animate={!reducedMotion}
              onLoaded={handleLoaded}
            />
          </Suspense>
        </ModelErrorBoundary>
      </div>
    </div>
  );
};

useGLTF.preload(HERO_MODEL, false, true);

export default HeroModel;
