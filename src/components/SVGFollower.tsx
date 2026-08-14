import { useEffect, useRef, useState } from "react";

/**
 * SVGFollower — brand-colored ribbon trail that chases the pointer, with
 * occasional circle/square/triangle bursts peeling off the path.
 *
 * Adapted from a standalone demo component: dropped the fixed 1400x1200
 * canvas and the click-to-record debug feature, and wired it to the full
 * viewport instead so it works as a site-wide effect like its siblings.
 * Default colors are the site's --gradient-accent stops (indigo, purple,
 * cyan) rather than the demo's rainbow palette, so the trail reads as brand.
 *
 * Gated the same way as CustomCursor/PointerFX: fine pointer + hover only,
 * and off entirely under prefers-reduced-motion, since this effect has no
 * meaningful static fallback.
 */

interface Position {
  x: number;
  y: number;
}

interface Point {
  position: Position;
  time: number;
  drift: Position;
  age: number;
  direction: Position;
}

interface SVGFollowerProps {
  colors?: string[];
  removeDelay?: number;
  className?: string;
}

const FINE_POINTER = "(hover: hover) and (pointer: fine)";

/** --gradient-accent stops: indigo/violet -> purple -> cyan. */
const BRAND_COLORS = ["hsl(244 90% 68%)", "hsl(270 85% 65%)", "hsl(189 94% 60%)"];

class Follower {
  private points: Point[] = [];
  private line: SVGPathElement;
  private color: string;
  private stage: SVGSVGElement;
  private removeDelay: number;

  constructor(stage: SVGSVGElement, color: string, removeDelay: number) {
    this.stage = stage;
    this.color = color;
    this.removeDelay = removeDelay;
    this.line = document.createElementNS("http://www.w3.org/2000/svg", "path");
    this.line.style.fill = color;
    this.line.style.stroke = color;
    this.line.style.strokeWidth = "1";
    this.stage.appendChild(this.line);
  }

  private getDrift(): number {
    return (Math.random() - 0.5) * 3;
  }

  add(position: Position) {
    const direction = { x: 0, y: 0 };
    if (this.points[0]) {
      direction.x = (position.x - this.points[0].position.x) * 0.25;
      direction.y = (position.y - this.points[0].position.y) * 0.25;
    }

    const point: Point = {
      position,
      time: Date.now(),
      drift: {
        x: this.getDrift() + direction.x / 2,
        y: this.getDrift() + direction.y / 2,
      },
      age: 0,
      direction,
    };

    const shapeChance = Math.random();
    const chance = 0.1;
    if (shapeChance < chance) this.makeCircle(point);
    else if (shapeChance < chance * 2) this.makeSquare(point);
    else if (shapeChance < chance * 3) this.makeTriangle(point);

    this.points.unshift(point);
  }

  private createLine(points: Point[]): string {
    const path: string[] = [points.length ? "M" : ""];

    if (points.length > 0) {
      let forward = true;
      let i = 0;

      while (i >= 0) {
        const point = points[i];
        const offsetX = point.direction.x * ((i - points.length) / points.length) * 0.6;
        const offsetY = point.direction.y * ((i - points.length) / points.length) * 0.6;
        const x = point.position.x + (forward ? offsetY : -offsetY);
        const y = point.position.y + (forward ? offsetX : -offsetX);
        point.age += 0.2;

        path.push(String(x + point.drift.x * point.age));
        path.push(String(y + point.drift.y * point.age));

        i += forward ? 1 : -1;
        if (i === points.length) {
          i--;
          forward = false;
        }
      }
    }

    return path.join(" ");
  }

  trim() {
    if (this.points.length > 0) {
      const last = this.points[this.points.length - 1];
      const now = Date.now();
      if (last.time < now - this.removeDelay) {
        this.points.pop();
      }
    }
    this.line.setAttribute("d", this.createLine(this.points));
  }

  private makeCircle(point: Point) {
    const circle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    const radius = (Math.abs(point.direction.x) + Math.abs(point.direction.y)) * 1;
    circle.setAttribute("r", String(radius));
    circle.style.fill = this.color;
    circle.setAttribute("cx", "0");
    circle.setAttribute("cy", "0");
    this.moveShape(circle, point);
  }

  private makeSquare(point: Point) {
    const size = (Math.abs(point.direction.x) + Math.abs(point.direction.y)) * 1.5;
    const square = document.createElementNS("http://www.w3.org/2000/svg", "rect");
    square.setAttribute("width", String(size));
    square.setAttribute("height", String(size));
    square.style.fill = this.color;
    this.moveShape(square, point);
  }

  private makeTriangle(point: Point) {
    const size = (Math.abs(point.direction.x) + Math.abs(point.direction.y)) * 1.5;
    const triangle = document.createElementNS("http://www.w3.org/2000/svg", "polygon");
    triangle.setAttribute("points", `0,0 ${size},${size / 2} 0,${size}`);
    triangle.style.fill = this.color;
    this.moveShape(triangle, point);
  }

  private moveShape(shape: SVGElement, point: Point) {
    this.stage.appendChild(shape);
    const driftX = point.position.x + point.direction.x * (Math.random() * 20) + point.drift.x * (Math.random() * 10);
    const driftY = point.position.y + point.direction.y * (Math.random() * 20) + point.drift.y * (Math.random() * 10);

    shape.style.transform = `translate(${point.position.x}px, ${point.position.y}px)`;
    shape.style.transition = "all 0.5s ease-out";

    setTimeout(() => {
      shape.style.transform = `translate(${driftX}px, ${driftY}px) scale(0) rotate(${Math.random() * 360}deg)`;
      setTimeout(() => {
        if (this.stage.contains(shape)) {
          this.stage.removeChild(shape);
        }
      }, 500);
    }, 10);
  }

  /** Removes the ribbon path itself. Called on unmount / capability change. */
  destroy() {
    if (this.stage.contains(this.line)) {
      this.stage.removeChild(this.line);
    }
  }
}

const SVGFollower = ({ colors = BRAND_COLORS, removeDelay = 400, className = "" }: SVGFollowerProps) => {
  const [enabled, setEnabled] = useState(false);
  const svgRef = useRef<SVGSVGElement>(null);
  const followersRef = useRef<Follower[]>([]);
  const animationRef = useRef<number | undefined>(undefined);

  // Fine pointer + hover only, and off under reduced motion — matches
  // CustomCursor/PointerFX so all three flip together if capability changes.
  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const fine = window.matchMedia(FINE_POINTER);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setEnabled(fine.matches && !reduced.matches);
    sync();
    fine.addEventListener("change", sync);
    reduced.addEventListener("change", sync);
    return () => {
      fine.removeEventListener("change", sync);
      reduced.removeEventListener("change", sync);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const svg = svgRef.current;
    if (!svg) return;

    followersRef.current = colors.map((color) => new Follower(svg, color, removeDelay));

    const animate = () => {
      followersRef.current.forEach((follower) => follower.trim());
      animationRef.current = requestAnimationFrame(animate);
    };
    animationRef.current = requestAnimationFrame(animate);

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const position: Position = { x: e.clientX, y: e.clientY };
      followersRef.current.forEach((follower) => follower.add(position));
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
      window.removeEventListener("pointermove", onMove);
      followersRef.current.forEach((follower) => follower.destroy());
      followersRef.current = [];
    };
  }, [enabled, colors, removeDelay]);

  if (!enabled) return null;

  return (
    <svg
      ref={svgRef}
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-40 h-full w-full ${className}`}
      xmlns="http://www.w3.org/2000/svg"
    />
  );
};

export default SVGFollower;
