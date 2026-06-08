"use client";

import { type ReactNode, useLayoutEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { gsap } from "gsap";

const TRANSITION_COMPLETE_EVENT = "arctic:route-transition-complete";

function heroEase(progress: number) {
  const inverse = 1 - progress;

  return 3 * inverse * inverse * progress * 0.8 + 3 * inverse * progress * progress + progress ** 3;
}

type HomeEntranceProps = {
  children: ReactNode;
};

function getOffset(direction: string) {
  switch (direction) {
    case "left":
      return { xPercent: -112, yPercent: 0 };
    case "right":
      return { xPercent: 112, yPercent: 0 };
    case "top":
      return { xPercent: 0, yPercent: -112 };
    default:
      return { xPercent: 0, yPercent: 112 };
  }
}

export function HomeEntrance({ children }: HomeEntranceProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const pathname = usePathname();

  useLayoutEffect(() => {
    const root = rootRef.current;

    if (!root || pathname !== "/") {
      return;
    }

    const letters = Array.from(root.querySelectorAll<HTMLElement>("[data-hero-letter]"));
    const secondary = Array.from(
      root.querySelectorAll<HTMLElement>(".drop-hero__notes, .product-grid")
    );
    const registered = root.querySelector<HTMLElement>(".drop-hero__registered");

    letters.forEach((letter) => {
      const mask = letter.closest<HTMLElement>("[data-hero-letter-mask]");
      const offset = getOffset(mask?.dataset.direction ?? "bottom");

      gsap.set(letter, { ...offset, force3D: true });
    });

    gsap.set(secondary, { autoAlpha: 0, y: 18 });
    gsap.set(registered, { autoAlpha: 0, scale: 0.72 });

    let timeline: gsap.core.Timeline | null = null;
    let frame = 0;

    const start = () => {
      timeline?.kill();
      timeline = gsap.timeline({
        defaults: {
          ease: heroEase
        },
        onComplete: () => {
          root.dataset.animated = "true";
        }
      });

      timeline
        .to(letters, {
          xPercent: 0,
          yPercent: 0,
          duration: 0.56,
          stagger: 0.035
        })
        .to(
          registered,
          {
            autoAlpha: 1,
            scale: 1,
            duration: 0.22
          },
          "-=0.2"
        )
        .to(secondary, {
          autoAlpha: 1,
          y: 0,
          duration: 0.34,
          ease: "power2.out"
        });
    };

    if (document.documentElement.dataset.routeTransition === "active") {
      window.addEventListener(TRANSITION_COMPLETE_EVENT, start, { once: true });
    } else {
      frame = window.requestAnimationFrame(start);
    }

    return () => {
      window.removeEventListener(TRANSITION_COMPLETE_EVENT, start);
      window.cancelAnimationFrame(frame);
      timeline?.kill();
    };
  }, [pathname]);

  return (
    <div className="home-entrance" ref={rootRef} data-animated="false">
      {children}
    </div>
  );
}
