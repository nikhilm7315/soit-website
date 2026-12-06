"use client";

import React, { useState, useRef, useEffect } from "react";
import { TourScene } from "@data/virtual-tour/types";
import { CalibrationPoint } from "./useTourNavigation";
import {
  Crosshair,
  Copy,
  Check,
  ChevronDown,
  ChevronUp,
  Target,
  AlertCircle,
} from "lucide-react";

interface CalibrationPanelProps {
  scene: TourScene;
  isCalibrationMode: boolean;
  onToggleMode: () => void;
  activeTargetId: string | null;
  onSelectTarget: (id: string | null) => void;
  previewCoords: CalibrationPoint | null;
  onNudge: (delta: { pitch?: number; yaw?: number; x?: number; y?: number }) => void;
}

export default function CalibrationPanel({
  scene,
  isCalibrationMode,
  onToggleMode,
  activeTargetId,
  onSelectTarget,
  previewCoords,
  onNudge,
}: CalibrationPanelProps) {
  const [isCollapsed, setIsCollapsed] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  // Completely omitted from production builds
  if (process.env.NODE_ENV === "production") {
    return null;
  }

  const isPanorama = scene.viewerType === "panorama";
  const activeHotspot = scene.hotspots.find((h) => h.id === activeTargetId);

  // Generate code snippet to paste into scenes.ts
  const generateSnippet = () => {
    if (!previewCoords) return "";
    if (isPanorama) {
      return JSON.stringify(
        {
          pitch: previewCoords.pitch ?? 0,
          yaw: previewCoords.yaw ?? 0,
        },
        null,
        2
      );
    } else {
      return JSON.stringify(
        {
          x: previewCoords.x ?? 50,
          y: previewCoords.y ?? 50,
        },
        null,
        2
      );
    }
  };

  const handleCopy = () => {
    const text = generateSnippet();
    if (!text) return;
    navigator.clipboard.writeText(text);
    setCopied(true);
    if (copyTimerRef.current !== null) {
      clearTimeout(copyTimerRef.current);
    }
    copyTimerRef.current = setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="
      absolute top-16 left-4 z-40 max-w-xs
      sm:max-w-sm
    ">
      <div className="
        overflow-hidden rounded-xl border border-cyan-500/50 bg-slate-900/95
        text-xs shadow-2xl backdrop-blur-md
      ">
        {/* Header Bar */}
        <div className="
          flex items-center justify-between gap-2 border-b border-cyan-900/50
          bg-cyan-950/40 px-3 py-2
        ">
          <button
            type="button"
            onClick={onToggleMode}
            className={`
              flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs
              font-medium transition-colors
              ${isCalibrationMode
                ? "bg-cyan-500 font-semibold text-slate-950 shadow-md"
                : `
                  border border-cyan-500/30 bg-slate-800 text-cyan-300
                  hover:bg-slate-700
                `
              }
            `}
          >
            <Crosshair className="size-3.5" />
            <span>{isCalibrationMode ? "Calibration Mode: ON" : "Calibrate Hotspots"}</span>
          </button>

          {isCalibrationMode && (
            <button
              type="button"
              onClick={() => setIsCollapsed((prev) => !prev)}
              aria-label={isCollapsed ? "Expand panel" : "Collapse panel"}
              className="
                p-1 text-cyan-400
                hover:text-cyan-200
              "
            >
              {isCollapsed ? (
                <ChevronDown className="size-4" />
              ) : (
                <ChevronUp className="size-4" />
              )}
            </button>
          )}
        </div>

        {/* Panel Body */}
        {isCalibrationMode && !isCollapsed && (
          <div className="space-y-3 p-3">
            {/* Scene Info */}
            <div className="
              flex items-center justify-between border-b border-slate-800 pb-2
              text-[11px] text-slate-400
            ">
              <span className="truncate">Scene: <strong className="
                text-slate-200
              ">{scene.title}</strong></span>
              <span className="
                shrink-0 rounded-sm bg-slate-800 px-1.5 py-0.5 font-mono
                text-[10px] text-slate-300
              ">
                {isPanorama ? "Panorama" : "Photograph"}
              </span>
            </div>

            {/* Target Hotspot Selector */}
            <div className="space-y-1">
              <label className="
                flex items-center gap-1 text-[11px] font-medium text-slate-300
              ">
                <Target className="size-3 text-cyan-400" />
                <span>Select Target to Position:</span>
              </label>
              <select
                value={activeTargetId || ""}
                onChange={(e) => onSelectTarget(e.target.value || null)}
                className="
                  w-full rounded-lg border border-slate-700 bg-slate-800 px-2
                  py-1.5 text-xs text-slate-200
                  focus:ring-1 focus:ring-cyan-400 focus:outline-none
                "
              >
                <option value="">-- Choose destination hotspot --</option>
                {scene.hotspots.map((h) => (
                  <option key={h.id} value={h.id}>
                    {h.isCalibrated ? "✓" : "⚠"} {h.title} (
                    {h.isCalibrated ? "Calibrated" : "Uncalibrated"})
                  </option>
                ))}
              </select>
            </div>

            {/* Calibration Instructions & Coordinates */}
            {activeTargetId ? (
              <div className="space-y-2.5 border-t border-slate-800 pt-1">
                <div className="
                  flex items-start gap-1.5 rounded-lg border border-cyan-800/40
                  bg-cyan-950/30 p-2 text-[11px] text-cyan-200
                ">
                  <AlertCircle className="
                    mt-0.5 size-3.5 shrink-0 text-cyan-400
                  " />
                  <span>
                    Click anywhere on the {isPanorama ? "panorama" : "photo"} to
                    set the marker position.
                  </span>
                </div>

                {previewCoords ? (
                  <div className="space-y-2">
                    {/* Live Coordinates Display */}
                    <div className="
                      flex items-center justify-between rounded-lg border
                      border-slate-800 bg-slate-950 p-2 font-mono text-[11px]
                      text-cyan-300
                    ">
                      {isPanorama ? (
                        <span>
                          Pitch: <strong>{previewCoords.pitch}°</strong>, Yaw:{" "}
                          <strong>{previewCoords.yaw}°</strong>
                        </span>
                      ) : (
                        <span>
                          X: <strong>{previewCoords.x}%</strong>, Y:{" "}
                          <strong>{previewCoords.y}%</strong>
                        </span>
                      )}
                      <button
                        type="button"
                        onClick={handleCopy}
                        className="
                          flex items-center gap-1 rounded-sm bg-cyan-900/50 px-2
                          py-1 text-[10px] text-cyan-200 transition-colors
                          hover:bg-cyan-800/60
                        "
                        title="Copy coordinate JSON"
                      >
                        {copied ? (
                          <>
                            <Check className="size-3 text-emerald-400" />
                            <span>Copied!</span>
                          </>
                        ) : (
                          <>
                            <Copy className="size-3" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>

                    {/* Fine-Tuning Nudge Controls */}
                    <div className="space-y-1">
                      <span className="
                        text-[10px] font-semibold tracking-wider text-slate-400
                        uppercase
                      ">
                        Fine-Tune Position:
                      </span>
                      {isPanorama ? (
                        <div className="grid grid-cols-2 gap-1.5">
                          <div className="
                            flex items-center gap-1 rounded-sm bg-slate-800/60
                            p-1
                          ">
                            <span className="w-10 text-[10px] text-slate-400">Pitch:</span>
                            <button
                              type="button"
                              onClick={() => onNudge({ pitch: -0.5 })}
                              className="
                                rounded-sm bg-slate-700 px-1.5 py-0.5
                                text-[10px]
                                hover:bg-slate-600
                              "
                            >
                              -0.5°
                            </button>
                            <button
                              type="button"
                              onClick={() => onNudge({ pitch: +0.5 })}
                              className="
                                rounded-sm bg-slate-700 px-1.5 py-0.5
                                text-[10px]
                                hover:bg-slate-600
                              "
                            >
                              +0.5°
                            </button>
                          </div>
                          <div className="
                            flex items-center gap-1 rounded-sm bg-slate-800/60
                            p-1
                          ">
                            <span className="w-10 text-[10px] text-slate-400">Yaw:</span>
                            <button
                              type="button"
                              onClick={() => onNudge({ yaw: -1.0 })}
                              className="
                                rounded-sm bg-slate-700 px-1.5 py-0.5
                                text-[10px]
                                hover:bg-slate-600
                              "
                            >
                              -1°
                            </button>
                            <button
                              type="button"
                              onClick={() => onNudge({ yaw: +1.0 })}
                              className="
                                rounded-sm bg-slate-700 px-1.5 py-0.5
                                text-[10px]
                                hover:bg-slate-600
                              "
                            >
                              +1°
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div className="grid grid-cols-2 gap-1.5">
                          <div className="
                            flex items-center gap-1 rounded-sm bg-slate-800/60
                            p-1
                          ">
                            <span className="w-6 text-[10px] text-slate-400">X:</span>
                            <button
                              type="button"
                              onClick={() => onNudge({ x: -0.5 })}
                              className="
                                rounded-sm bg-slate-700 px-1.5 py-0.5
                                text-[10px]
                                hover:bg-slate-600
                              "
                            >
                              -0.5%
                            </button>
                            <button
                              type="button"
                              onClick={() => onNudge({ x: +0.5 })}
                              className="
                                rounded-sm bg-slate-700 px-1.5 py-0.5
                                text-[10px]
                                hover:bg-slate-600
                              "
                            >
                              +0.5%
                            </button>
                          </div>
                          <div className="
                            flex items-center gap-1 rounded-sm bg-slate-800/60
                            p-1
                          ">
                            <span className="w-6 text-[10px] text-slate-400">Y:</span>
                            <button
                              type="button"
                              onClick={() => onNudge({ y: -0.5 })}
                              className="
                                rounded-sm bg-slate-700 px-1.5 py-0.5
                                text-[10px]
                                hover:bg-slate-600
                              "
                            >
                              -0.5%
                            </button>
                            <button
                              type="button"
                              onClick={() => onNudge({ y: +0.5 })}
                              className="
                                rounded-sm bg-slate-700 px-1.5 py-0.5
                                text-[10px]
                                hover:bg-slate-600
                              "
                            >
                              +0.5%
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                ) : (
                  <p className="text-[11px] text-slate-400 italic">
                    {activeHotspot?.isCalibrated && activeHotspot.coordinates
                      ? "pitch" in activeHotspot.coordinates
                        ? `Current: Pitch ${activeHotspot.coordinates.pitch}°, Yaw ${activeHotspot.coordinates.yaw}°`
                        : `Current: X ${activeHotspot.coordinates.x}%, Y ${activeHotspot.coordinates.y}%`
                      : "No coordinates currently recorded."}
                  </p>
                )}
              </div>
            ) : (
              <p className="text-[10px] text-slate-400 italic">
                Select a hotspot above to start positioning.
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
