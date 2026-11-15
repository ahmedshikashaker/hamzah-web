"use client";

import dynamic from "next/dynamic";

const GlobalEcosystemCanvas = dynamic(
  () => import("@/components/three/GlobalEcosystemCanvas"),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center bg-[#120c19]">
        <div className="relative h-64 w-64 rounded-full border border-[#3b2852] bg-[#180e24]">
          <div className="absolute inset-6 rounded-full border border-[#2a1b3d]" />
          <div className="absolute inset-x-0 top-1/2 h-px bg-[#2a1b3d]" />
          <div className="absolute inset-y-0 left-1/2 w-px bg-[#2a1b3d]" />
        </div>
      </div>
    ),
  },
);

export function HeroEcosystemLoader() {
  return <GlobalEcosystemCanvas />;
}
