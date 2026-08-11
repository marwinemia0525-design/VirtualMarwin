import { useEffect, useRef } from "react";
import rough from "roughjs";

interface WireDiagramProps {
  steps: string[];
}

const NODE_UNIT = 100;
const NODE_MARGIN = 11;
const NODE_WIDTH = 78;
const NODE_HEIGHT = 56;
const NODE_Y = 22;
const VIEW_HEIGHT = 100;

const STROKE = "hsl(var(--accent) / 0.55)";
const STROKE_STRONG = "hsl(var(--accent))";
const FILL_STRONG = "hsl(var(--accent) / 0.14)";

const WireDiagram = ({ steps }: WireDiagramProps) => {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    svg.innerHTML = "";

    const rc = rough.svg(svg);

    steps.forEach((_, i) => {
      const x = i * NODE_UNIT + NODE_MARGIN;
      const isLast = i === steps.length - 1;

      svg.appendChild(
        rc.rectangle(x, NODE_Y, NODE_WIDTH, NODE_HEIGHT, {
          roughness: 1.8,
          bowing: 1,
          strokeWidth: 1.6,
          stroke: isLast ? STROKE_STRONG : STROKE,
          fill: isLast ? FILL_STRONG : undefined,
          fillStyle: "solid",
        })
      );

      if (!isLast) {
        const startX = x + NODE_WIDTH;
        const endX = (i + 1) * NODE_UNIT + NODE_MARGIN;
        const y = NODE_Y + NODE_HEIGHT / 2;

        svg.appendChild(
          rc.line(startX, y, endX, y, {
            roughness: 2.2,
            strokeWidth: 1.4,
            stroke: STROKE,
          })
        );

        svg.appendChild(
          rc.linearPath(
            [
              [endX - 7, y - 5],
              [endX, y],
              [endX - 7, y + 5],
            ],
            { roughness: 2, strokeWidth: 1.4, stroke: STROKE }
          )
        );
      }
    });

    return () => {
      svg.innerHTML = "";
    };
  }, [steps]);

  return (
    <div className="relative w-full h-24 sm:h-28">
      <svg
        ref={svgRef}
        viewBox={`0 0 ${steps.length * NODE_UNIT} ${VIEW_HEIGHT}`}
        preserveAspectRatio="none"
        className="absolute inset-0 w-full h-full"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 grid"
        style={{ gridTemplateColumns: `repeat(${steps.length}, 1fr)` }}
      >
        {steps.map((step, i) => (
          <div key={step} className="flex items-center justify-center px-1.5 text-center">
            <span
              className={
                i === steps.length - 1
                  ? "text-[9px] sm:text-[10px] leading-tight text-accent font-semibold"
                  : "text-[9px] sm:text-[10px] leading-tight text-muted-foreground"
              }
              style={{ fontFamily: "'Kalam', cursive" }}
            >
              {step}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WireDiagram;
