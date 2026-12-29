import { useEffect, useRef } from "react";
import { MathUtils } from "three";

export function useHeroPointer(sectionId: string, enabled: boolean) {
  const target = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const section = document.getElementById(sectionId);
    const reset = () => {
      target.current.x = 0;
      target.current.y = 0;
    };

    if (!enabled || !section) {
      reset();
      return;
    }

    const onMove = (event: PointerEvent) => {
      const rect = section.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const inside =
        event.clientX >= rect.left &&
        event.clientX <= rect.right &&
        event.clientY >= rect.top &&
        event.clientY <= rect.bottom;
      if (!inside) {
        reset();
        return;
      }
      const x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      const y = -(((event.clientY - rect.top) / rect.height) * 2 - 1);
      target.current.x = MathUtils.clamp(x, -1, 1);
      target.current.y = MathUtils.clamp(y, -1, 1);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("blur", reset);
    document.documentElement.addEventListener("pointerleave", reset);

    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("blur", reset);
      document.documentElement.removeEventListener("pointerleave", reset);
      reset();
    };
  }, [sectionId, enabled]);

  return target;
}
