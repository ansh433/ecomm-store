"use client";

import { type ReactNode } from "react";
import { BagProvider } from "@/components/providers/BagProvider";
import { CustomCursor } from "@/components/shared/CustomCursor";
import { SmoothScroll } from "@/components/shared/SmoothScroll";
import { TransitionOverlay } from "@/components/shared/TransitionOverlay";

type AppProvidersProps = {
  children: ReactNode;
};

export function AppProviders({ children }: AppProvidersProps) {
  return (
    <BagProvider>
      <SmoothScroll />
      <CustomCursor />
      <TransitionOverlay />
      {children}
    </BagProvider>
  );
}
