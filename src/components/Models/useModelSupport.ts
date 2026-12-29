import { RefObject, useEffect, useRef, useState } from "react";
import { MathUtils } from "three";

export function useReducedMotion() {
  const [reduced, setReduced] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
      : false
  );

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(query.matches);
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  return reduced;
}

export function useSectionVisibility(
  ref: RefObject<HTMLElement | null>,
  rootMargin = 200
) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let frame = 0;
    let current = false;

    const update = () => {
      const element = ref.current;
      if (element) {
        const rect = element.getBoundingClientRect();
        const next =
          rect.bottom >= -rootMargin &&
          rect.top <= window.innerHeight + rootMargin;
        if (next !== current) {
          current = next;
          setVisible(next);
        }
      }
      frame = requestAnimationFrame(update);
    };

    frame = requestAnimationFrame(update);
    return () => cancelAnimationFrame(frame);
  }, [ref, rootMargin]);

  return visible;
}

export function usePointerTarget(
  scope: "window" | "element",
  elementRef?: RefObject<HTMLElement | null>,
  enabled = true
) {
  const target = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const reset = () => {
      target.current.x = 0;
      target.current.y = 0;
    };

    if (!enabled) {
      reset();
      return;
    }

    const update = (x: number, y: number) => {
      target.current.x = MathUtils.clamp(x, -1, 1);
      target.current.y = MathUtils.clamp(y, -1, 1);
    };

    const onWindowMove = (event: PointerEvent) => {
      update(
        (event.clientX / window.innerWidth) * 2 - 1,
        -((event.clientY / window.innerHeight) * 2 - 1)
      );
    };

    const onElementMove = (event: PointerEvent) => {
      const element = elementRef?.current;
      if (!element) return;
      const rect = element.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      update(
        ((event.clientX - rect.left) / rect.width) * 2 - 1,
        -((event.clientY - rect.top) / rect.height) * 2 - 1
      );
    };

    const element = elementRef?.current ?? null;
    const moveHandler = scope === "window" ? onWindowMove : onElementMove;
    window.addEventListener("pointermove", moveHandler, { passive: true });
    window.addEventListener("blur", reset);
    document.documentElement.addEventListener("pointerleave", reset);
    if (scope === "element" && element) {
      element.addEventListener("pointerleave", reset);
    }

    return () => {
      window.removeEventListener("pointermove", moveHandler);
      window.removeEventListener("blur", reset);
      document.documentElement.removeEventListener("pointerleave", reset);
      if (element) {
        element.removeEventListener("pointerleave", reset);
      }
      reset();
    };
  }, [enabled, elementRef, scope, target]);

  return target;
}
