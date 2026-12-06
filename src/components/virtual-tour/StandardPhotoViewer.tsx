"use client";

import React, { useState, useRef, useCallback } from "react";
import {
  ZoomIn,
  ZoomOut,
  RotateCcw,
  AlertCircle,
  RefreshCw,
  Info,
} from "lucide-react";
import { StandardPhotoTourScene } from "@data/virtual-tour/types";
import { HotspotMarker, PhotoPreviewMarker } from "./HotspotMarker";
import { CalibrationPoint } from "./useTourNavigation";
import { preloadNextScene } from "./tourPreloader";

interface StandardPhotoViewerProps {
  scene: StandardPhotoTourScene;
  onNavigate?: (targetSceneId: string) => void;
  onLoaded?: () => void;
  isCalibrationMode?: boolean;
  previewCoords?: CalibrationPoint | null;
  onCalibratePoint?: (coords: { x: number; y: number }) => void;
  className?: string;
  onOpenInfo?: () => void;
}

export default function StandardPhotoViewer({
  scene,
  onNavigate,
  onLoaded,
  isCalibrationMode = false,
  previewCoords = null,
  onCalibratePoint,
  className = "",
  onOpenInfo,
}: StandardPhotoViewerProps) {
  const [zoom, setZoom] = useState<number>(1);
  const [pan, setPan] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [hasError, setHasError] = useState<boolean>(false);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const imageRef = useRef<HTMLImageElement | null>(null);
  const dragStartRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const panStartRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });

  const maxZoom = scene.config?.maxZoom ?? 3;
  const minZoom = scene.config?.minZoom ?? 1;

  const handleZoomIn = useCallback(() => {
    setZoom((prev) => Math.min(maxZoom, +(prev + 0.5).toFixed(1)));
  }, [maxZoom]);

  const handleZoomOut = useCallback(() => {
    setZoom((prev) => {
      const next = Math.max(minZoom, +(prev - 0.5).toFixed(1));
      if (next === 1) {
        setPan({ x: 0, y: 0 });
      }
      return next;
    });
  }, [minZoom]);

  const handleReset = useCallback(() => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  }, []);

  // Pointer drag to pan when zoomed
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (zoom <= 1 || isCalibrationMode) return;
    setIsDragging(true);
    dragStartRef.current = { x: e.clientX, y: e.clientY };
    panStartRef.current = { ...pan };
    (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || zoom <= 1 || isCalibrationMode) return;
    const deltaX = e.clientX - dragStartRef.current.x;
    const deltaY = e.clientY - dragStartRef.current.y;

    const maxPanX = (window.innerWidth * (zoom - 1)) / 1.5;
    const maxPanY = (window.innerHeight * (zoom - 1)) / 1.5;

    const newX = Math.max(
      -maxPanX,
      Math.min(maxPanX, panStartRef.current.x + deltaX)
    );
    const newY = Math.max(
      -maxPanY,
      Math.min(maxPanY, panStartRef.current.y + deltaY)
    );

    setPan({ x: newX, y: newY });
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    setIsDragging(false);
    try {
      (e.target as HTMLElement).releasePointerCapture?.(e.pointerId);
    } catch {
      // ignore
    }
  };

  // Click on image in calibration mode
  const handleImageClick = (e: React.MouseEvent<HTMLImageElement>) => {
    if (!isCalibrationMode) return;
    e.stopPropagation();

    const rect = e.currentTarget.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const clickX = e.clientX - rect.left;
    const clickY = e.clientY - rect.top;

    const xPct = Math.max(0, Math.min(100, +((clickX / rect.width) * 100).toFixed(2)));
    const yPct = Math.max(0, Math.min(100, +((clickY / rect.height) * 100).toFixed(2)));

    onCalibratePoint?.({ x: xPct, y: yPct });
  };

  // Only display verified calibrated hotspots
  const calibratedHotspots = scene.hotspots.filter(
    (h) => h.isCalibrated && h.coordinates
  );

  return (
    <div
      ref={containerRef}
      role="region"
      className={`
        relative flex size-full items-center justify-center overflow-hidden
        bg-slate-950 select-none
        ${
        isCalibrationMode
          ? "cursor-crosshair"
          : zoom > 1
          ? isDragging
            ? "cursor-grabbing touch-none"
            : "cursor-grab touch-none"
          : "cursor-default"
      }
        ${className}
      `}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      aria-label={`${scene.title} photograph viewer`}
    >
      {/* Zoomable & Pannable Viewport Wrapper */}
      <div
        className="
          relative inline-flex items-center justify-center transition-transform
        "
        style={{
          transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoom})`,
          transformOrigin: "center center",
          transitionDuration: isDragging ? "0ms" : "200ms",
        }}
      >
        {/*
          Native image with object-contain to strictly preserve aspect ratios.
        */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          ref={imageRef}
          src={scene.productionImagePath}
          alt={scene.title}
          decoding="async"
          draggable={false}
          onClick={handleImageClick}
          onLoad={() => {
            setIsLoading(false);
            setHasError(false);
            onLoaded?.();
            preloadNextScene(scene);
          }}
          onError={() => {
            setIsLoading(false);
            setHasError(true);
          }}
          className={`
            block max-h-[calc(100vh-6rem)] max-w-full rounded-lg object-contain
            shadow-2xl transition-opacity duration-300
            sm:max-h-[calc(100vh-7rem)]
            ${
            isLoading ? "opacity-0" : "opacity-100"
          }
            ${isCalibrationMode ? "cursor-crosshair" : ""}
          `}
        />

        {/* Hotspot Positioning Layer (Exact image-relative overlay) */}
        {!isLoading && !hasError && (
          <div className="pointer-events-none absolute inset-0">
            {calibratedHotspots.map((hotspot) => (
              <HotspotMarker
                key={hotspot.id}
                hotspot={hotspot}
                onNavigate={onNavigate}
                isCalibrationMode={isCalibrationMode}
              />
            ))}

            {/* Live Preview Marker in Calibration Mode */}
            {isCalibrationMode &&
              typeof previewCoords?.x === "number" &&
              typeof previewCoords?.y === "number" && (
                <PhotoPreviewMarker
                  x={previewCoords.x}
                  y={previewCoords.y}
                />
              )}
          </div>
        )}
      </div>

      {/* Loading State */}
      {isLoading && (
        <div className="
          absolute inset-0 z-30 flex flex-col items-center justify-center
          bg-slate-950/80 backdrop-blur-sm transition-opacity duration-300
        ">
          <div className="relative mb-3 size-12">
            <div className="
              absolute inset-0 rounded-full border-4 border-slate-700/60
            " />
            <div className="
              absolute inset-0 animate-spin rounded-full border-4
              border-transparent border-t-indigo-500
            " />
          </div>
          <p className="text-sm font-medium text-slate-200">
            Loading Photograph...
          </p>
          <p className="mt-1 text-xs text-slate-400">{scene.title}</p>
        </div>
      )}

      {/* Error State */}
      {hasError && !isLoading && (
        <div className="
          absolute inset-0 z-30 flex flex-col items-center justify-center
          bg-slate-950/90 p-6 text-center
        ">
          <AlertCircle className="mb-3 size-10 text-rose-400" />
          <h3 className="text-base font-semibold text-slate-100">
            Unable to load photograph
          </h3>
          <p className="mt-1 mb-4 max-w-sm text-xs text-slate-400">
            The image could not be loaded. Please check your network connection.
          </p>
          <button
            onClick={() => {
              setIsLoading(true);
              setHasError(false);
            }}
            className="
              inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2
              text-xs font-medium text-white shadow-lg transition-colors
              hover:bg-indigo-500
            "
          >
            <RefreshCw className="size-3.5" />
            Retry
          </button>
        </div>
      )}

      {/* Controls HUD & Mobile Location Title */}
      {!isLoading && !hasError && (
        <div className="
          pointer-events-none absolute bottom-3 left-3 z-20 flex
          max-w-[calc(100vw-5.5rem)] flex-col items-start gap-2
          pb-[env(safe-area-inset-bottom)] pl-[env(safe-area-inset-left)]
          sm:right-19 sm:bottom-4 sm:left-auto sm:max-w-[calc(100vw-6rem)]
          sm:items-end
        ">
          {/* On mobile: Current authoritative location title placed directly ABOVE the viewer control bar */}
          <div className="
            pointer-events-auto flex max-w-full items-center gap-1.5 rounded-xl
            border border-slate-700/60 bg-slate-900/90 py-1 pr-1 pl-3
            text-slate-100 shadow-xl backdrop-blur-md
            sm:hidden
          ">
            <span className="
              max-w-[170px] truncate text-xs font-semibold text-white
            ">
              {scene.title}
            </span>
            <button
              type="button"
              onClick={onOpenInfo}
              aria-label={`About ${scene.title}`}
              className="
                flex size-8 items-center justify-center rounded-lg
                text-slate-300 transition-colors
                hover:bg-slate-800 hover:text-white
                focus:ring-2 focus:ring-[#0a0080]/40 focus:outline-none
              "
              title="Location Details"
            >
              <Info className="size-3.5 shrink-0" />
            </button>
          </div>

          {/* Controls Bar */}
          <div className="
            pointer-events-auto flex items-center gap-1.5 rounded-xl border
            border-slate-700/60 bg-slate-900/85 p-1.5 shadow-2xl
            backdrop-blur-md
          ">
            <button
              type="button"
              onClick={handleZoomIn}
              disabled={zoom >= maxZoom}
              aria-label="Zoom in photograph"
              className="
                rounded-lg p-2 text-slate-300 transition-colors
                hover:bg-slate-800/80 hover:text-white
                disabled:opacity-40
                disabled:hover:bg-transparent
              "
            >
              <ZoomIn className="size-4" />
            </button>

            <button
              type="button"
              onClick={handleZoomOut}
              disabled={zoom <= minZoom}
              aria-label="Zoom out photograph"
              className="
                rounded-lg p-2 text-slate-300 transition-colors
                hover:bg-slate-800/80 hover:text-white
                disabled:opacity-40
                disabled:hover:bg-transparent
              "
            >
              <ZoomOut className="size-4" />
            </button>

            <div className="my-auto h-5 w-px bg-slate-700/60" />

            <button
              type="button"
              onClick={handleReset}
              disabled={zoom === 1 && pan.x === 0 && pan.y === 0}
              aria-label="Reset photograph zoom and position"
              className="
                rounded-lg p-2 text-slate-300 transition-colors
                hover:bg-slate-800/80 hover:text-white
                disabled:opacity-40
                disabled:hover:bg-transparent
              "
              title="Reset zoom"
            >
              <RotateCcw className="size-4" />
            </button>

            <span className="
              px-1.5 font-mono text-[11px] text-slate-300 tabular-nums
            ">
              {Math.round(zoom * 100)}%
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
