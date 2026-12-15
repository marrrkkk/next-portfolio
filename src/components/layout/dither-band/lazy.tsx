"use client";

import dynamic from "next/dynamic";
import { useNearViewport } from "@/lib/hooks/use-near-viewport";

const DitherBand = dynamic(
  () => import("@/components/layout/dither-band/index").then((m) => m.DitherBand),
  { ssr: false },
);

function DitherBandFallback() {
  return <div aria-hidden className="block h-[250px] w-full sm:h-[340px]" />;
}

/** Canvas footer art, deferred until the footer is near the viewport. */
export function LazyDitherBand() {
  const [ref, near] = useNearViewport<HTMLDivElement>();
  return <div ref={ref}>{near ? <DitherBand /> : <DitherBandFallback />}</div>;
}
