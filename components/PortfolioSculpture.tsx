"use client";

import dynamic from "next/dynamic";

// Canvas only, so it loads after the page text rather than blocking it.
const InkOrbitSculpture = dynamic(
  () => import("@/components/ui/ink-orbit-hero").then((m) => m.InkOrbitSculpture),
  { ssr: false }
);

export default function PortfolioSculpture() {
  return (
    <InkOrbitSculpture height="100%" theme="dark" ink="#b6f04a" background="#050805" hud={false} maxDpr={1.5} density={0.8} />
  );
}
