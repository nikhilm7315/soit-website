"use client";

import React, { useState, useRef, useEffect } from "react";
import { StandardPhotoHotspot } from "@data/virtual-tour/types";
import { ArrowUp, Info, AlertTriangle, Crosshair } from "lucide-react";

interface HotspotMarkerProps {
  hotspot: StandardPhotoHotspot;
  onNavigate?: (targetSceneId: string) => void;
  isCalibrationMode?: boolean;
}

export function HotspotMarker({
  hotspot,
  onNavigate,
  isCalibrationMode = false,
}: HotspotMarkerProps) {
  const [showInfoToast, setShowInfoToast] = useState(false);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  if (!hotspot.coordinates) {
    return null;
  }

  const { x, y } = hotspot.coordinates;
  const isInfo = hotspot.type === "info";

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();

    if (isInfo) {
      setShowInfoToast(true);
      if (toastTimerRef.current !== null) {
        clearTimeout(toastTimerRef.current);
      }
      toastTimerRef.current = setTimeout(() => setShowInfoToast(false), 3500);
      return;
    }

    if (hotspot.type === "scene" && hotspot.targetSceneId) {
      onNavigate?.(hotspot.targetSceneId);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      handleClick(e as unknown as React.MouseEvent);
    }
  };

  return (
    <div
      className="
        group pointer-events-auto absolute z-20 flex min-h-[44px] min-w-[44px]
        -translate-1/2 items-center justify-center rounded-full
        focus:outline-none
        focus-visible:ring-2 focus-visible:ring-slate-900
        focus-visible:ring-offset-2
      "
      style={{ left: `${x}%`, top: `${y}%` }}
      onClick={handleClick}
      onPointerDown={(e) => e.stopPropagation()}
      onKeyDown={handleKeyDown}
      role="button"
      tabIndex={0}
      aria-label={hotspot.tooltipText || hotspot.title}
    >
      <div className="relative flex flex-col items-center">
        {/* Pulsing Outer Halo - only for informational markers */}
        {isInfo && (
          <div
            className="
              pointer-events-none absolute size-9 animate-ping rounded-full
              bg-amber-500/30
            "
          />
        )}

        {/* Central Marker Button */}
        <div
          className={`
            relative flex size-[38px] items-center justify-center rounded-full
            transition-all duration-200
            ${
            isInfo
              ? `
                size-8 border-2 border-amber-400 bg-slate-900/95 text-amber-300
                shadow-2xl
                group-hover:scale-110 group-hover:bg-amber-500
                group-hover:text-slate-950
              `
              : `
                border border-black/10 bg-white text-[#1f2937]
                shadow-[0_2px_8px_rgba(0,0,0,0.18),0_1px_2px_rgba(0,0,0,0.08)]
                group-hover:scale-110 group-hover:bg-slate-50
                group-hover:shadow-[0_4px_14px_rgba(0,0,0,0.25)]
              `
          }
          `}
        >
          {isInfo ? (
            <Info className="size-4 shrink-0" />
          ) : (
            <ArrowUp className="size-4 shrink-0 stroke-[2.5]" />
          )}
        </div>

        {/* Label Badge Tooltip */}
        <div
          className={`
            pointer-events-none absolute top-full mt-1.5 rounded-md border
            px-2.5 py-1 text-[11px] font-medium whitespace-nowrap shadow-xl
            transition-all duration-200
            ${
            isInfo
              ? `
                border-amber-500/40 bg-amber-950/90 text-amber-200 opacity-90
                group-hover:opacity-100
              `
              : `
                border-slate-700/80 bg-slate-900/90 text-slate-100 opacity-90
                group-hover:opacity-100
              `
          }
          `}
        >
          <span>{hotspot.tooltipText || hotspot.title}</span>
          {isCalibrationMode && (
            <span className="ml-1 font-mono text-[9px] opacity-70">
              ({x}%, {y}%)
            </span>
          )}
        </div>

        {/* Informational Toast Notice (for Unavailable Markers) */}
        {showInfoToast && (
          <div className="
            absolute bottom-full z-30 mb-2 flex animate-bounce items-center
            gap-2 rounded-lg border border-amber-500 bg-amber-900/95 px-3 py-1.5
            text-xs whitespace-nowrap text-amber-100 shadow-2xl
          ">
            <AlertTriangle className="size-3.5 shrink-0 text-amber-400" />
            <span>
              {hotspot.description ||
                "This location is restricted or currently unavailable."}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

interface PhotoPreviewMarkerProps {
  x: number;
  y: number;
}

export function PhotoPreviewMarker({ x, y }: PhotoPreviewMarkerProps) {
  return (
    <div
      className="
        pointer-events-none absolute z-30 flex -translate-1/2 flex-col
        items-center
      "
      style={{ left: `${x}%`, top: `${y}%` }}
    >
      <div className="relative flex items-center justify-center">
        <div className="
          absolute size-10 animate-ping rounded-full bg-cyan-400/40
        " />
        <div className="
          flex size-8 items-center justify-center rounded-full border-2
          border-cyan-400 bg-cyan-950/90 text-cyan-300 shadow-2xl
        ">
          <Crosshair className="size-5 animate-spin text-cyan-300" />
        </div>
      </div>
      <div className="
        mt-1 rounded-sm border border-cyan-400 bg-cyan-950/90 px-2 py-0.5
        font-mono text-[10px] font-medium text-cyan-200 shadow-xl
      ">
        X: {x}%, Y: {y}%
      </div>
    </div>
  );
}
