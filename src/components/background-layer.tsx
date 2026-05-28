"use client";

import dynamic from "next/dynamic";

const ThreeBackground = dynamic(() => import("@/components/three-background").then((mod) => mod.ThreeBackground), {
  ssr: false,
});

export function BackgroundLayer() {
  return <ThreeBackground />;
}
