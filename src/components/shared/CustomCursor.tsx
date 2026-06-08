"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { siteConfig } from "@/config/site";

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement | null>(null);
  const labelRef = useRef<HTMLSpanElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const dot = dotRef.current;
    const label = labelRef.current;

    if (!dot || !label || window.matchMedia("(pointer: coarse)").matches) {
      return;
    }

    const xTo = gsap.quickTo(dot, "x", { duration: 0.24, ease: "power3" });
    const yTo = gsap.quickTo(dot, "y", { duration: 0.24, ease: "power3" });

    const setHoverState = (target: EventTarget | null) => {
      const element = target instanceof Element ? target.closest<HTMLElement>("[data-cursor]") : null;
      const text = element?.dataset.cursor ?? siteConfig.cursorLabel;

      label.textContent = text;

      gsap.to(dot, {
        width: element ? 112 : 14,
        height: element ? 112 : 14,
        duration: 0.22,
        ease: "power3.out"
      });

      gsap.to(label, {
        autoAlpha: element ? 1 : 0,
        duration: 0.14
      });
    };

    const onPointerMove = (event: PointerEvent) => {
      setVisible(true);
      xTo(event.clientX);
      yTo(event.clientY);
      setHoverState(event.target);
    };

    const onPointerLeave = () => {
      setVisible(false);
    };

    window.addEventListener("pointermove", onPointerMove);
    document.documentElement.addEventListener("mouseleave", onPointerLeave);

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      document.documentElement.removeEventListener("mouseleave", onPointerLeave);
    };
  }, []);

  return (
    <div className={`custom-cursor ${visible ? "is-visible" : ""}`} ref={dotRef} aria-hidden="true">
      <span ref={labelRef}>{siteConfig.cursorLabel}</span>
    </div>
  );
}
