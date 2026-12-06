"use client";

import React, { useEffect } from "react";
import { TourScene } from "@data/virtual-tour/types";
import { getSceneById } from "@data/virtual-tour/scenes";
import { Info, X, MapPin, ArrowRight } from "lucide-react";

interface SceneInfoModalProps {
  isOpen: boolean;
  onClose: () => void;
  scene: TourScene;
  onNavigate?: (sceneId: string) => void;
}

export default function SceneInfoModal({
  isOpen,
  onClose,
  scene,
  onNavigate,
}: SceneInfoModalProps) {
  // Keyboard shortcut: Escape to close
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const connectedScenes = (scene.connections || [])
    .map((id) => getSceneById(id))
    .filter(Boolean) as TourScene[];

  // Fallback description without fabricating institutional details or exposing internal status
  const displayDescription =
    scene.description && scene.description.trim().length > 0
      ? scene.description
      : "A dedicated academic and campus facility at the School of Information Technology, Rajiv Gandhi Proudyogiki Vishwavidyalaya (RGPV), Bhopal.";

  return (
    <div
      className="
        fixed inset-0 z-50 flex items-center justify-center overflow-y-auto p-4
      "
      role="dialog"
      aria-modal="true"
      aria-label={`About ${scene.title}`}
    >
      {/* Backdrop */}
      <div
        className="
          fixed inset-0 bg-slate-950/60 backdrop-blur-sm transition-opacity
          duration-200
        "
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal Dialog Card — Clean light surface matching SoIT identity */}
      <div className="
        relative z-10 w-full max-w-lg rounded-2xl border border-slate-200
        bg-white p-5 text-slate-800 shadow-2xl transition-all duration-200
        sm:p-6
      ">
        {/* Header */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="
              flex size-9 items-center justify-center rounded-xl border
              border-blue-100 bg-blue-50 text-[#0a0080]
            ">
              <Info className="size-5" />
            </div>
            <div>
              <h2 className="
                text-base font-semibold text-[#0d2d4e]
                sm:text-lg
              ">
                {scene.title}
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close location information"
            className="
              rounded-lg p-1.5 text-slate-400 transition-colors
              hover:bg-slate-100 hover:text-slate-700
              focus:ring-2 focus:ring-[#0a0080]/30 focus:outline-none
            "
          >
            <X className="size-5" />
          </button>
        </div>

        {/* Description Body */}
        <div className="mt-4 border-t border-slate-100 pt-4">
          <p className="
            text-xs/relaxed text-slate-600
            sm:text-sm
          ">
            {displayDescription}
          </p>
        </div>

        {/* Connected Destinations */}
        {connectedScenes.length > 0 && (
          <div className="mt-5 border-t border-slate-100 pt-4">
            <h3 className="
              flex items-center gap-1.5 text-xs font-semibold tracking-wider
              text-slate-500 uppercase
            ">
              <MapPin className="size-3.5 text-slate-400" />
              Connected Locations ({connectedScenes.length})
            </h3>

            <div className="mt-2.5 flex flex-wrap gap-2">
              {connectedScenes.map((conn) => (
                <button
                  key={conn.id}
                  type="button"
                  onClick={() => {
                    onNavigate?.(conn.id);
                    onClose();
                  }}
                  className="
                    group flex items-center gap-1.5 rounded-lg border
                    border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium
                    text-slate-700 transition-colors
                    hover:border-[#0a0080]/30 hover:bg-blue-50
                    hover:text-[#0a0080]
                    focus:ring-2 focus:ring-[#0a0080]/20 focus:outline-none
                  "
                >
                  <span>{conn.title}</span>
                  <ArrowRight className="
                    size-3 text-slate-400 transition-transform
                    group-hover:translate-x-0.5 group-hover:text-[#0a0080]
                  " />
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Footer Dismiss Button */}
        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="
              rounded-lg bg-[#0a0080] px-4 py-2 text-xs font-medium text-white
              shadow-sm transition-colors
              hover:bg-[#1a1a9d]
              focus:ring-2 focus:ring-[#0a0080]/30 focus:outline-none
            "
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
