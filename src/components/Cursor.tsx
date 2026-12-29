import { useEffect, useRef } from "react";
import "./styles/Cursor.css";

const Cursor = () => {
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dot = dotRef.current;
    if (!dot) return;

    let px = window.innerWidth * 0.33;
    let py = 183;
    let dx = px;
    let dy = py;
    let rafId = 0;

    const onPointerMove = (e: PointerEvent) => {
      px = e.clientX;
      py = e.clientY;
    };

    const follow = () => {
      dx += (px - dx) * 0.18;
      dy += (py - dy) * 0.18;
      dot.style.transform = `translate(${dx}px,${dy}px)`;
      rafId = requestAnimationFrame(follow);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    rafId = requestAnimationFrame(follow);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, []);

  return <div id="dot" className="cursor-dot" ref={dotRef} aria-hidden="true"></div>;
};

export default Cursor;
