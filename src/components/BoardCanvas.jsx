import { useEffect, useRef } from "react";
import p5 from "p5";

const CANVAS_WIDTH = 700;
const CANVAS_HEIGHT = 410;
const POINT_RADIUS = 18;

function isInsideCanvas(p) {
  return p.mouseX >= 0 && p.mouseX <= CANVAS_WIDTH && p.mouseY >= 0 && p.mouseY <= CANVAS_HEIGHT;
}

function hasMovedEnough(current, previous) {
  if (!previous) {
    return true;
  }

  const dx = current.x - previous.x;
  const dy = current.y - previous.y;
  return Math.hypot(dx, dy) >= 6;
}

export default function BoardCanvas({ session, strokesRef, onDrawPointRef }) {
  const containerRef = useRef(null);
  const sketchRef = useRef(null);
  const lastPointRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current) {
      return undefined;
    }

    const sketch = (p) => {
      p.setup = () => {
        p.createCanvas(CANVAS_WIDTH, CANVAS_HEIGHT);
      };

      p.draw = () => {
        p.background(252, 252, 250);

        for (const point of strokesRef.current) {
          p.noStroke();
          p.fill(point.color);
          p.circle(point.x, point.y, point.radius);
        }

        if (!session || !p.mouseIsPressed || !isInsideCanvas(p)) {
          lastPointRef.current = null;
          return;
        }

        const nextPoint = {
          userId: session.userId,
          x: Math.round(p.mouseX),
          y: Math.round(p.mouseY),
          radius: POINT_RADIUS,
          color: session.color,
        };

        if (!hasMovedEnough(nextPoint, lastPointRef.current)) {
          return;
        }

        lastPointRef.current = nextPoint;
        onDrawPointRef.current?.(nextPoint);
      };
    };

    sketchRef.current = new p5(sketch, containerRef.current);

    return () => {
      sketchRef.current?.remove();
      sketchRef.current = null;
    };
  }, [onDrawPointRef, session, strokesRef]);

  return <div className="board-shell" ref={containerRef} />;
}
