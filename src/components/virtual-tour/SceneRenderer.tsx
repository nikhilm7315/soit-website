"use client";

import React, { useRef, useEffect, useState, Suspense } from "react";
import { INITIAL_SCENE_ID, LOCATION_CATEGORIES } from "@data/virtual-tour/scenes";
import PanoramaViewer from "./PanoramaViewer";
import StandardPhotoViewer from "./StandardPhotoViewer";
import LocationExplorer from "./LocationExplorer";
import SceneInfoModal from "./SceneInfoModal";
import { useTourNavigation } from "./useTourNavigation";
import {
  Compass,
  ArrowLeft,
  Home,
  Info,
  Maximize,
  Minimize,
} from "lucide-react";

// Development-only unified Dev Tools menu (lazy-loaded & excluded from production builds)
const DevToolsMenu =
  process.env.NODE_ENV !== "production"
    ? React.lazy(() => import("./DevToolsMenu"))
    : null;

interface SceneRendererProps {
  initialSceneId?: string;
  className?: string;
}

export default function SceneRenderer({
  initialSceneId = INITIAL_SCENE_ID,
  className = "",
}: SceneRendererProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [isExplorerOpen, setIsExplorerOpen] = useState<boolean>(false);
  const [isInfoOpen, setIsInfoOpen] = useState<boolean>(false);
  const [isAutoRotateDisabled, setIsAutoRotateDisabled] =
    useState<boolean>(false);

  const {
    activeSceneId,
    activeScene,
    canGoBack,
    navigateToScene,
    goBack,
    goHome,
    isCalibrationMode,
    toggleCalibrationMode,
    activeCalibrationTarget,
    setActiveCalibrationTarget,
    previewCoords,
    setPreviewCoords,
    nudgeCoords,
  } = useTourNavigation(initialSceneId);

  // Handle Fullscreen toggle
  const toggleFullscreen = async () => {
    if (!rootRef.current) return;
    try {
      if (!document.fullscreenElement) {
        await rootRef.current.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Suppress browser fullscreen policy errors
    }
  };

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };

    document.addEventListener("fullscreenchange", handleFullscreenChange);
    return () => {
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
    };
  }, []);

  const categoryMeta = LOCATION_CATEGORIES.find(
    (c) => c.id === activeScene.category
  );

  const isAtHome = activeSceneId === INITIAL_SCENE_ID;

  return (
    <div
      ref={rootRef}
      className={`
        relative w-full
        ${isFullscreen ? "h-screen" : "h-[calc(100dvh-5rem)]"
        }
        overflow-hidden bg-slate-950 select-none
        ${className}
      `}
    >
      {/* Active Viewer Engine: WebGL Panorama or High-Res Standard Photo */}
      {activeScene.viewerType === "panorama" ? (
        <PanoramaViewer
          key={activeScene.id}
          scene={activeScene}
          onNavigate={navigateToScene}
          isCalibrationMode={isCalibrationMode}
          previewCoords={previewCoords}
          onCalibratePoint={(point) => setPreviewCoords(point)}
          onOpenInfo={() => setIsInfoOpen(true)}
          isPaused={isExplorerOpen || isInfoOpen}
          isAutoRotateDisabled={isAutoRotateDisabled}
          onToggleAutoRotate={(enabled) => setIsAutoRotateDisabled(!enabled)}
        />
      ) : (
        <StandardPhotoViewer
          key={activeScene.id}
          scene={activeScene}
          onNavigate={navigateToScene}
          isCalibrationMode={isCalibrationMode}
          previewCoords={previewCoords}
          onCalibratePoint={(point) => setPreviewCoords(point)}
          onOpenInfo={() => setIsInfoOpen(true)}
        />
      )}

      {/* Top Floating Navigation Bar (Unified Header HUD) */}
      <div className="
        pointer-events-none absolute inset-x-3 top-3 z-30 flex items-center
        justify-between gap-2
        sm:inset-x-4 sm:top-4
      ">
        {/* Left Controls: Explore Drawer, Smart Back, Home */}
        <div className="
          pointer-events-auto flex items-center gap-1.5
          sm:gap-2
        ">
          {/* Location Explorer Toggle Button */}
          <button
            type="button"
            onClick={() => setIsExplorerOpen(true)}
            aria-label="Open Location Explorer"
            className="
              flex items-center gap-2 rounded-xl border border-slate-700/60
              bg-slate-900/85 px-3 py-2 text-xs font-medium text-slate-100
              shadow-xl backdrop-blur-md transition-all
              hover:border-slate-500 hover:bg-slate-800 hover:text-white
              focus:ring-2 focus:ring-[#0a0080]/40 focus:outline-none
              active:scale-95
              sm:px-3.5 sm:py-2.5
            "
            title="Explore 29 Campus Locations"
          >
            <Compass className="size-4 shrink-0 text-white" />
            <span className="
              hidden
              sm:inline
            ">Explore</span>
            <span className="
              rounded-full bg-slate-800 px-1.5 py-0.5 font-mono text-[10px]
              text-slate-300 tabular-nums
            ">
              29
            </span>
          </button>

          {/* Smart Back Button */}
          <button
            type="button"
            onClick={goBack}
            disabled={!canGoBack}
            aria-label="Go to previous scene"
            className={`
              flex items-center gap-1.5 rounded-xl border border-slate-700/60
              bg-slate-900/85 p-2 text-xs font-medium shadow-xl backdrop-blur-md
              transition-all
              focus:ring-2 focus:ring-[#0a0080]/40 focus:outline-none
              sm:px-3 sm:py-2.5
              ${canGoBack
                ? `
                  text-slate-100
                  hover:border-slate-500 hover:bg-slate-800 hover:text-white
                  active:scale-95
                `
                : "cursor-not-allowed text-slate-500 opacity-40"
              }
            `}
            title={canGoBack ? "Go to previous scene" : "No previous scene"}
          >
            <ArrowLeft className="size-4 shrink-0" />
            <span className="
              hidden
              md:inline
            ">Back</span>
          </button>

          {/* Home Button (Campus Entrance) */}
          <button
            type="button"
            onClick={goHome}
            disabled={isAtHome}
            aria-label="Return to Campus Entrance"
            className={`
              flex items-center gap-1.5 rounded-xl border border-slate-700/60
              bg-slate-900/85 p-2 text-xs font-medium shadow-xl backdrop-blur-md
              transition-all
              focus:ring-2 focus:ring-[#0a0080]/40 focus:outline-none
              sm:px-3 sm:py-2.5
              ${!isAtHome
                ? `
                  text-slate-100
                  hover:border-slate-500 hover:bg-slate-800 hover:text-white
                  active:scale-95
                `
                : "cursor-default text-slate-500 opacity-40"
              }
            `}
            title={isAtHome ? "Currently at Campus Entrance" : "Return to Campus Entrance"}
          >
            <Home className="size-4 shrink-0 text-white" />
            <span className="
              hidden
              md:inline
            ">Home</span>
          </button>
        </div>

        {/* Right Controls: Desktop Scene Title Card & Fullscreen Toggle */}
        <div className="
          pointer-events-auto flex items-center gap-1.5
          sm:gap-2
        ">
          {/* Desktop Scene Title Card (on mobile, title is placed above bottom controls to eliminate overlap) */}
          <div className="
            hidden items-center gap-2 rounded-xl border border-slate-700/60
            bg-slate-900/85 px-3.5 py-2 text-slate-100 shadow-xl
            backdrop-blur-md
            sm:flex
          ">
            <div className="flex flex-col text-right">
              <span className="
                max-w-[260px] truncate text-xs font-semibold text-white
              ">
                {activeScene.title}
              </span>
              <span className="
                max-w-[260px] truncate text-[10px] text-slate-400
              ">
                {categoryMeta?.label || "SOIT Campus"}
              </span>
            </div>

            {/* Info Trigger Button */}
            <button
              type="button"
              onClick={() => setIsInfoOpen(true)}
              aria-label={`About ${activeScene.title}`}
              className="
                flex size-11 items-center justify-center rounded-lg
                text-slate-400 transition-colors
                hover:bg-slate-800 hover:text-white
                focus:ring-2 focus:ring-[#0a0080]/40 focus:outline-none
              "
              title="Location Details"
            >
              <Info className="size-4 shrink-0 text-white" />
            </button>
          </div>

          {/* Fullscreen Toggle */}
          <button
            type="button"
            onClick={toggleFullscreen}
            aria-label={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
            className="
              rounded-xl border border-slate-700/60 bg-slate-900/85 p-2
              text-slate-300 shadow-xl backdrop-blur-md transition-all
              hover:border-slate-500 hover:bg-slate-800 hover:text-white
              focus:ring-2 focus:ring-[#0a0080]/40 focus:outline-none
              active:scale-95
              sm:p-2.5
            "
            title={isFullscreen ? "Exit fullscreen" : "Fullscreen"}
          >
            {isFullscreen ? (
              <Minimize className="size-4" />
            ) : (
              <Maximize className="size-4" />
            )}
          </button>
        </div>
      </div>

      {/* Location Explorer Drawer */}
      <LocationExplorer
        isOpen={isExplorerOpen}
        onClose={() => setIsExplorerOpen(false)}
        currentSceneId={activeSceneId}
        onSelectScene={navigateToScene}
      />

      {/* Location Information Modal */}
      <SceneInfoModal
        isOpen={isInfoOpen}
        onClose={() => setIsInfoOpen(false)}
        scene={activeScene}
        onNavigate={navigateToScene}
      />

      {/* Development-Only Tools Menu (Scene Switcher & Hotspot Calibration Studio) */}
      {process.env.NODE_ENV !== "production" && DevToolsMenu && (
        <Suspense fallback={null}>
          <DevToolsMenu
            currentSceneId={activeSceneId}
            onSelectScene={navigateToScene}
            scene={activeScene}
            isCalibrationMode={isCalibrationMode}
            onToggleMode={toggleCalibrationMode}
            activeTargetId={activeCalibrationTarget}
            onSelectTarget={setActiveCalibrationTarget}
            previewCoords={previewCoords}
            onNudge={nudgeCoords}
          />
        </Suspense>
      )}
    </div>
  );
}
