"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/config/site";

const INTERSTITIAL_HOLD_MS = 1000;
const CURTAIN_ENTER_MS = 520;
const CURTAIN_EXIT_MS = 520;
const TRANSITION_COMPLETE_EVENT = "arctic:route-transition-complete";

type TransitionPhase = "idle" | "ready" | "entering" | "holding" | "exiting";

function isModifiedClick(event: MouseEvent) {
  return (
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey ||
    event.button !== 0
  );
}

function isInternalRoute(anchor: HTMLAnchorElement) {
  const target = anchor.getAttribute("target");

  if (target && target !== "_self") {
    return false;
  }

  if (anchor.hasAttribute("download")) {
    return false;
  }

  const destination = new URL(anchor.href);
  const current = new URL(window.location.href);

  if (destination.origin !== current.origin) {
    return false;
  }

  return (
    destination.pathname !== current.pathname ||
    destination.search !== current.search
  );
}

export function TransitionOverlay() {
  const pathname = usePathname();
  const mountedPathnameRef = useRef(pathname);
  const timersRef = useRef<number[]>([]);
  const frameRef = useRef<number | null>(null);
  const visibleRef = useRef(false);
  const [phase, setPhase] = useState<TransitionPhase>("idle");

  const clearTransitionTimers = useCallback(() => {
    timersRef.current.forEach((timer) => window.clearTimeout(timer));
    timersRef.current = [];

    if (frameRef.current) {
      window.cancelAnimationFrame(frameRef.current);
      frameRef.current = null;
    }
  }, []);

  const showInterstitial = useCallback(() => {
    clearTransitionTimers();

    visibleRef.current = true;
    document.documentElement.dataset.routeTransition = "active";
    setPhase("ready");

    frameRef.current = window.requestAnimationFrame(() => {
      setPhase("entering");

      const enterTimer = window.setTimeout(() => {
        setPhase("holding");

        const holdTimer = window.setTimeout(() => {
          setPhase("exiting");

          const exitTimer = window.setTimeout(() => {
            visibleRef.current = false;
            setPhase("idle");
            delete document.documentElement.dataset.routeTransition;

            window.requestAnimationFrame(() => {
              window.dispatchEvent(
                new CustomEvent(TRANSITION_COMPLETE_EVENT, {
                  detail: { pathname: window.location.pathname },
                }),
              );
            });
          }, CURTAIN_EXIT_MS);

          timersRef.current.push(exitTimer);
        }, INTERSTITIAL_HOLD_MS);

        timersRef.current.push(holdTimer);
      }, CURTAIN_ENTER_MS);

      timersRef.current.push(enterTimer);
    });
  }, [clearTransitionTimers]);

  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      if (event.defaultPrevented || isModifiedClick(event)) {
        return;
      }

      const target = event.target;

      if (!(target instanceof Element)) {
        return;
      }

      const anchor = target.closest<HTMLAnchorElement>("a[href]");

      if (!anchor || !isInternalRoute(anchor)) {
        return;
      }

      showInterstitial();
    };

    document.addEventListener("click", handleClick, true);

    return () => {
      document.removeEventListener("click", handleClick, true);
    };
  }, [showInterstitial]);

  useEffect(() => {
    if (mountedPathnameRef.current === pathname) {
      return;
    }

    mountedPathnameRef.current = pathname;

    if (!visibleRef.current) {
      showInterstitial();
    }
  }, [pathname, showInterstitial]);

  useEffect(() => {
    return () => {
      clearTransitionTimers();
      delete document.documentElement.dataset.routeTransition;
    };
  }, [clearTransitionTimers]);

  return (
    <div
      className={`transition-overlay transition-overlay--${phase}`}
      aria-hidden="true"
    >
      <div className="transition-overlay__brand">{siteConfig.brandName}</div>
    </div>
  );
}
