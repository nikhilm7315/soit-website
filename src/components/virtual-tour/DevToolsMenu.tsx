"use client";

import React, { useState } from "react";
import { TourScene } from "@data/virtual-tour/types";
import { getAllScenes, LOCATION_CATEGORIES } from "@data/virtual-tour/scenes";
import { CalibrationPoint } from "./useTourNavigation";
import CalibrationPanel from "./CalibrationPanel";
import {
  Wrench,
  X,
  Eye,
  Crosshair,
  Layers,
  ChevronDown,
  ChevronUp,
} from "lucide-react";

interface DevSceneSelectorProps {
  currentSceneId: string;
  onSelectScene: (sceneId: string) => void;
}

function DevSceneSelector({
  currentSceneId,
  onSelectScene,
}: DevSceneSelectorProps) {
  const [isOpen, setIsOpen] = useState(false);
  const allScenes = getAllScenes();

  return (
    <div className="
      absolute top-4 left-4 z-40 max-w-xs
      sm:max-w-sm
    ">
      <div className="
        overflow-hidden rounded-xl border border-amber-500/40 bg-slate-900/90
        text-xs shadow-2xl backdrop-blur-md
      ">
        {/* Toggle Header */}
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          className="
            flex w-full items-center justify-between gap-2 bg-amber-500/10 px-3
            py-2 text-left font-medium text-amber-300 transition-colors
            hover:bg-amber-500/20
          "
        >
          <span className="flex items-center gap-1.5 truncate">
            <Layers className="size-3.5 shrink-0 text-amber-400" />
            <span className="truncate">Dev Scene Switcher ({allScenes.length})</span>
          </span>
          {isOpen ? (
            <ChevronUp className="size-3.5 shrink-0 text-amber-400" />
          ) : (
            <ChevronDown className="size-3.5 shrink-0 text-amber-400" />
          )}
        </button>

        {/* Dropdown Content */}
        {isOpen && (
          <div className="
            max-h-72 space-y-2 overflow-y-auto border-t border-slate-800 p-2.5
          ">
            <p className="text-[10px] leading-tight text-slate-400">
              Temporary test selector for Phase 3 (dev only). Replaced by Location
              Explorer in Phase 5.
            </p>

            <select
              value={currentSceneId}
              onChange={(e) => {
                onSelectScene(e.target.value);
                setIsOpen(false);
              }}
              className="
                w-full rounded-lg border border-slate-700 bg-slate-800 px-2
                py-1.5 text-xs text-slate-200
                focus:ring-1 focus:ring-amber-400 focus:outline-none
              "
            >
              {LOCATION_CATEGORIES.map((cat) => {
                const catScenes = allScenes.filter(
                  (s) => s.category === cat.id
                );
                if (catScenes.length === 0) return null;
                return (
                  <optgroup key={cat.id} label={cat.label}>
                    {catScenes.map((scene) => (
                      <option key={scene.id} value={scene.id}>
                        {scene.viewerType === "panorama" ? "🌐 360°" : "📷 Photo"} —{" "}
                        {scene.title}
                      </option>
                    ))}
                  </optgroup>
                );
              })}
            </select>
          </div>
        )}
      </div>
    </div>
  );
}

interface DevToolsMenuProps {
  currentSceneId: string;
  onSelectScene: (sceneId: string) => void;
  scene: TourScene;
  isCalibrationMode: boolean;
  onToggleMode: () => void;
  activeTargetId: string | null;
  onSelectTarget: (id: string | null) => void;
  previewCoords: CalibrationPoint | null;
  onNudge: (delta: { pitch?: number; yaw?: number; x?: number; y?: number }) => void;
}

export default function DevToolsMenu({
  currentSceneId,
  onSelectScene,
  scene,
  isCalibrationMode,
  onToggleMode,
  activeTargetId,
  onSelectTarget,
  previewCoords,
  onNudge,
}: DevToolsMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [showSceneSwitcher, setShowSceneSwitcher] = useState(false);
  const [showCalibration, setShowCalibration] = useState(false);

  // Strictly omit from production builds
  if (process.env.NODE_ENV === "production") {
    return null;
  }

  return (
    <>
      {/* Compact Dev Tools Floating Menu Trigger */}
      <div className="
        absolute top-16 left-3 z-40
        sm:left-4
      ">
        <div className="relative">
          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            className={`
              flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5
              font-mono text-xs font-medium shadow-xl backdrop-blur-md
              transition-all
              ${
              isCalibrationMode
                ? `
                  border-cyan-500 bg-cyan-950/90 text-cyan-300 ring-2
                  ring-cyan-400/30
                `
                : isOpen
                ? "border-slate-600 bg-slate-800 text-white"
                : `
                  border-slate-700/80 bg-slate-900/85 text-slate-300
                  hover:bg-slate-800 hover:text-white
                `
            }
            `}
            title="Toggle Developer Tools"
          >
            <Wrench className="size-3.5" />
            <span>Dev Tools</span>
            {isCalibrationMode && (
              <span className="
                rounded-sm bg-cyan-500/20 px-1 py-0.5 text-[9px] font-semibold
                text-cyan-300
              ">
                CALIBRATING
              </span>
            )}
          </button>

          {/* Expanded Menu Dropdown */}
          {isOpen && (
            <div className="
              absolute top-full left-0 mt-1.5 w-52 rounded-xl border
              border-slate-700 bg-slate-900/95 p-1.5 shadow-2xl backdrop-blur-md
            ">
              <div className="
                flex items-center justify-between border-b border-slate-800 px-2
                py-1
              ">
                <span className="
                  font-mono text-[10px] font-semibold tracking-wider
                  text-slate-400 uppercase
                ">
                  Dev Controls
                </span>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="
                    rounded-sm p-0.5 text-slate-400
                    hover:text-white
                  "
                >
                  <X className="size-3" />
                </button>
              </div>

              <div className="mt-1 space-y-1">
                {/* Scene Switcher Toggle */}
                <button
                  type="button"
                  onClick={() => {
                    setShowSceneSwitcher((prev) => !prev);
                  }}
                  className={`
                    flex w-full items-center justify-between rounded-lg px-2
                    py-1.5 text-left text-xs transition-colors
                    ${
                    showSceneSwitcher
                      ? "bg-slate-800 font-medium text-white"
                      : `
                        text-slate-300
                        hover:bg-slate-800/60 hover:text-white
                      `
                  }
                  `}
                >
                  <span className="flex items-center gap-1.5">
                    <Eye className="size-3.5 text-slate-400" />
                    <span>Scene Switcher</span>
                  </span>
                  <span
                    className={`
                      size-2 rounded-full
                      ${
                      showSceneSwitcher ? "bg-emerald-400" : "bg-slate-600"
                    }
                    `}
                  />
                </button>

                {/* Hotspot Calibration Toggle */}
                <button
                  type="button"
                  onClick={() => {
                    setShowCalibration((prev) => !prev);
                    if (!isCalibrationMode) {
                      onToggleMode();
                    }
                  }}
                  className={`
                    flex w-full items-center justify-between rounded-lg px-2
                    py-1.5 text-left text-xs transition-colors
                    ${
                    showCalibration || isCalibrationMode
                      ? `
                        border border-cyan-800/40 bg-cyan-950/80 font-medium
                        text-cyan-300
                      `
                      : `
                        text-slate-300
                        hover:bg-slate-800/60 hover:text-white
                      `
                  }
                  `}
                >
                  <span className="flex items-center gap-1.5">
                    <Crosshair className="size-3.5 text-cyan-400" />
                    <span>Calibrate Hotspots</span>
                  </span>
                  <span
                    className={`
                      size-2 rounded-full
                      ${
                      isCalibrationMode ? "animate-pulse bg-cyan-400" : `
                        bg-slate-600
                      `
                    }
                    `}
                  />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Renders DevSceneSelector when enabled */}
      {showSceneSwitcher && (
        <div className="
          absolute top-28 left-3 z-40
          sm:left-4
        ">
          <DevSceneSelector
            currentSceneId={currentSceneId}
            onSelectScene={(id) => {
              onSelectScene(id);
            }}
          />
        </div>
      )}

      {/* Renders CalibrationPanel when enabled or in calibration mode */}
      {(showCalibration || isCalibrationMode) && (
        <div className="
          absolute top-28 left-3 z-40
          sm:left-4
        ">
          <CalibrationPanel
            scene={scene}
            isCalibrationMode={isCalibrationMode}
            onToggleMode={() => {
              onToggleMode();
              if (isCalibrationMode) setShowCalibration(false);
            }}
            activeTargetId={activeTargetId}
            onSelectTarget={onSelectTarget}
            previewCoords={previewCoords}
            onNudge={onNudge}
          />
        </div>
      )}
    </>
  );
}
