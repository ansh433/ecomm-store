"use client";

import { useEffect, useRef } from "react";
import Matter from "matter-js";

const objectLabels = ["TAG", "RECEIPT", "SIZE M", "PACK SLIP", "LACE", "CARD", "DROP 04"];

export function EmptyBagPhysics() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;

    if (!container) {
      return;
    }

    const setup = () => {
      const rect = container.getBoundingClientRect();
      const width = Math.max(rect.width, 320);
      const height = Math.max(rect.height, 420);
      const engine = Matter.Engine.create();
      const runner = Matter.Runner.create();
      const render = Matter.Render.create({
        element: container,
        engine,
        options: {
          width,
          height,
          background: "transparent",
          wireframes: false,
          pixelRatio: Math.min(window.devicePixelRatio, 2)
        }
      });

      engine.gravity.y = 0.18;

      const walls = [
        Matter.Bodies.rectangle(width / 2, height + 24, width, 48, { isStatic: true }),
        Matter.Bodies.rectangle(width / 2, -24, width, 48, { isStatic: true }),
        Matter.Bodies.rectangle(-24, height / 2, 48, height, { isStatic: true }),
        Matter.Bodies.rectangle(width + 24, height / 2, 48, height, { isStatic: true })
      ];

      const bodies = objectLabels.map((label, index) => {
        const x = 80 + ((index * 137) % Math.max(width - 160, 160));
        const y = 80 + ((index * 91) % Math.max(height - 180, 160));
        const isRound = label === "LACE";
        const body = isRound
          ? Matter.Bodies.circle(x, y, 44, {
              restitution: 0.9,
              frictionAir: 0.035,
              render: { fillStyle: "#004DFF", strokeStyle: "#000000", lineWidth: 2 }
            })
          : Matter.Bodies.rectangle(x, y, label.length > 5 ? 138 : 104, 58, {
              chamfer: { radius: 8 },
              restitution: 0.82,
              frictionAir: 0.035,
              angle: index * 0.24,
              render: {
                fillStyle: index % 2 === 0 ? "#F4F0E7" : "#004DFF",
                strokeStyle: "#000000",
                lineWidth: 2
              }
            });

        body.label = label;
        Matter.Body.setVelocity(body, {
          x: index % 2 === 0 ? 1.4 : -1.2,
          y: index % 3 === 0 ? -1 : 1
        });

        return body;
      });

      const cursorBody = Matter.Bodies.circle(width / 2, height / 2, 62, {
        isStatic: true,
        render: {
          fillStyle: "rgba(0, 77, 255, 0.12)",
          strokeStyle: "rgba(0, 77, 255, 0)",
          lineWidth: 0
        }
      });

      Matter.Composite.add(engine.world, [...walls, ...bodies, cursorBody]);

      const mouse = Matter.Mouse.create(render.canvas);
      const mouseConstraint = Matter.MouseConstraint.create(engine, {
        mouse,
        constraint: {
          stiffness: 0.14,
          render: { visible: false }
        }
      });
      Matter.Composite.add(engine.world, mouseConstraint);
      render.mouse = mouse;

      const onPointerMove = (event: PointerEvent) => {
        const bounds = render.canvas.getBoundingClientRect();
        Matter.Body.setPosition(cursorBody, {
          x: event.clientX - bounds.left,
          y: event.clientY - bounds.top
        });
      };

      Matter.Events.on(render, "afterRender", () => {
        const context = render.context;
        context.font = "700 14px Arial, sans-serif";
        context.textAlign = "center";
        context.textBaseline = "middle";

        bodies.forEach((body) => {
          context.save();
          context.translate(body.position.x, body.position.y);
          context.rotate(body.angle);
          context.fillStyle = body.render.fillStyle === "#004DFF" ? "#FFFFFF" : "#000000";
          context.fillText(body.label, 0, 0);
          context.restore();
        });
      });

      container.addEventListener("pointermove", onPointerMove);
      Matter.Render.run(render);
      Matter.Runner.run(runner, engine);

      return () => {
        container.removeEventListener("pointermove", onPointerMove);
        Matter.Render.stop(render);
        Matter.Runner.stop(runner);
        Matter.World.clear(engine.world, false);
        Matter.Engine.clear(engine);
        render.canvas.remove();
        render.textures = {};
      };
    };

    let cleanup = setup();
    let resizeFrame = 0;
    const onResize = () => {
      window.cancelAnimationFrame(resizeFrame);
      resizeFrame = window.requestAnimationFrame(() => {
        cleanup?.();
        cleanup = setup();
      });
    };

    window.addEventListener("resize", onResize);

    return () => {
      window.cancelAnimationFrame(resizeFrame);
      window.removeEventListener("resize", onResize);
      cleanup?.();
    };
  }, []);

  return <div className="empty-physics" ref={containerRef} aria-hidden="true" />;
}
