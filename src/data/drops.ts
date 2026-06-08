import type { Drop } from "@/types/commerce";

export const drops: Drop[] = [
  {
    id: "drop-04",
    title: "DROP 04 / COLD START",
    status: "live",
    releaseAt: "2026-06-01T10:00:00+05:30",
    closeAt: "2026-06-10T23:59:00+05:30",
    heroProductId: "shell-jacket",
    summary: "Live technical shell capsule with limited cobalt-accent hardware."
  },
  {
    id: "drop-03",
    title: "DROP 03 / NIGHT SHIFT",
    status: "sold-out",
    releaseAt: "2026-03-28T10:00:00+05:30",
    closeAt: "2026-04-04T23:59:00+05:30",
    heroProductId: "oversized-hoodie",
    summary: "Heavy fleece and utility accessories. Cleared in 31 hours."
  },
  {
    id: "drop-02",
    title: "DROP 02 / DUST CODE",
    status: "closed",
    releaseAt: "2026-01-16T10:00:00+05:30",
    closeAt: "2026-01-23T23:59:00+05:30",
    heroProductId: "cargo-trousers",
    summary: "Cargo silhouettes, washed jersey, and hardware tests."
  },
  {
    id: "drop-05",
    title: "DROP 05 / SIGNAL RUN",
    status: "upcoming",
    releaseAt: "2026-06-20T10:00:00+05:30",
    closeAt: "2026-06-27T23:59:00+05:30",
    heroProductId: "sling-bag",
    summary: "Next release window. Early access opens 24 hours before launch."
  }
];

export const currentDrop = drops.find((drop) => drop.status === "live") ?? drops[0];
