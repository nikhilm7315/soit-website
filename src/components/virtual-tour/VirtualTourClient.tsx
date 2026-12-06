"use client";

import React from "react";
import dynamic from "next/dynamic";

function TourLoadingSkeleton() {
  return (
    <div className="
      relative flex h-[calc(100dvh-5rem)] w-full flex-col items-center
      justify-center bg-slate-950 text-slate-300
    ">
      <div className="relative mb-4 size-14">
        <div className="absolute inset-0 rounded-full border-4 border-slate-800" />
        <div className="
          absolute inset-0 animate-spin rounded-full border-4 border-transparent
          border-t-indigo-500
        " />
      </div>
      <h2 className="text-base font-medium text-slate-100">
        Initializing Virtual Tour
      </h2>
      <p className="mt-1 text-xs text-slate-400">
        Preparing 3D campus viewer...
      </p>
    </div>
  );
}

// Dynamic import with ssr: false declared safely inside a Client Component
const SceneRenderer = dynamic(() => import("./SceneRenderer"), {
  ssr: false,
  loading: () => <TourLoadingSkeleton />,
});

export default function VirtualTourClient() {
  return (
    <div className="size-full overflow-hidden bg-slate-950">
      <SceneRenderer />
    </div>
  );
}
