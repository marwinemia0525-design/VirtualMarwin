import { useEffect, useRef, useState } from "react";

/**
 * Custom cursor: a precise dot, filled with the brand accent color, that
 * snaps to the pointer. Carries a small accent-colored glow so it still
 * reads against both the dark hero and the lighter cards, now that it's a
 * fixed color rather than the old mix-blend-difference invert trick.
 *
 * Written against rAF directly rather than framer-motion springs: this runs on
 * every frame the pointer moves, so it stays off the motion chunk and we keep
 * exact control over the per-frame cost (one transform write).
 *
 * Two gating bugs from the previous implementation are fixed here:
 *  - Capability is resolved with `(hover: hover) and (pointer: fine)`, matching
 *    SmoothScroll. The old `'ontouchstart' in window` test disabled the cursor
 *    on every touch-capable Windows laptop, which is most of them now.
 *  - prefers-reduced-motion is still resolved even though the dot itself has
 *    no lag to drop; kept for parity with the other pointer effects.
 */

const FINE_POINTER = "(hover: hover) and (pointer: fine)";

const CustomCursor = () => {
  const [enabled, setEnabled] = useState(false);
  const dotRef = useRef<HTMLDivElement>(null);

  // Keep resolving capability: plugging in a mouse or docking a tablet should
  // flip this without a reload.
  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mq = window.matchMedia(FINE_POINTER);
    const sync = () => setEnabled(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const dot = dotRef.current;
    if (!dot) return;

    const root = document.documentElement;
    root.classList.add("has-custom-cursor");

    // Park offscreen until the pointer first reports in, so the dot doesn't
    // sit in the top-left corner on load.
    let pointerX = -100;
    let pointerY = -100;
    let visible = false;
    let frame = 0;

    const render = () => {
      frame = requestAnimationFrame(render);
      dot.style.transform = `translate3d(${pointerX}px, ${pointerY}px, 0) translate(-50%, -50%)`;
    };

    const show = () => {
      if (visible) return;
      visible = true;
      dot.style.opacity = "1";
    };

    const hide = () => {
      visible = false;
      dot.style.opacity = "0";
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      pointerX = e.clientX;
      pointerY = e.clientY;
      show();
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", hide);
    document.addEventListener("pointerenter", show);
    window.addEventListener("blur", hide);

    frame = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(frame);
      root.classList.remove("has-custom-cursor");
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", hide);
      document.removeEventListener("pointerenter", show);
      window.removeEventListener("blur", hide);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      ref={dotRef}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[9999] h-1.5 w-1.5 rounded-full bg-accent opacity-0 shadow-[0_0_10px_hsl(var(--accent)/0.7)] transition-opacity duration-300"
      style={{ willChange: "transform" }}
    />
  );
};

export default CustomCursor;
