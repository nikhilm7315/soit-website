"use client";

import React, { useState, useEffect, useRef, useMemo, useCallback } from "react";
import Image from "next/image";
import {
  getAllScenes,
  LOCATION_CATEGORIES,
} from "@data/virtual-tour/scenes";
import { LocationCategory, TourScene } from "@data/virtual-tour/types";
import { X, Search, ChevronRight, MapPin } from "lucide-react";

interface LocationExplorerProps {
  isOpen: boolean;
  onClose: () => void;
  currentSceneId: string;
  onSelectScene: (sceneId: string) => void;
}

export default function LocationExplorer({
  isOpen,
  onClose,
  currentSceneId,
  onSelectScene,
}: LocationExplorerProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<LocationCategory | "all">("all");
  const searchInputRef = useRef<HTMLInputElement | null>(null);
  const panelRef = useRef<HTMLDivElement | null>(null);

  const allScenes = useMemo(() => getAllScenes(), []);

  const handleClose = useCallback(() => {
    setSearchQuery("");
    setSelectedCategory("all");
    onClose();
  }, [onClose]);

  // Keyboard shortcut: Escape to close
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        handleClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, handleClose]);

  // Auto-focus search input when opening
  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => {
        searchInputRef.current?.focus();
      }, 150);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  // Filter scenes by category and search query
  const filteredCategories = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return LOCATION_CATEGORIES.map((cat) => {
      // Check category match
      const isCatSelected = selectedCategory === "all" || selectedCategory === cat.id;
      if (!isCatSelected) return { ...cat, scenes: [] as TourScene[] };

      const scenesInCat = allScenes.filter((scene) => scene.category === cat.id);
      if (!query) {
        return { ...cat, scenes: scenesInCat };
      }

      const matchingScenes = scenesInCat.filter((scene) => {
        const titleMatch = scene.title.toLowerCase().includes(query);
        const descMatch = (scene.description || "").toLowerCase().includes(query);
        const catMatch = cat.label.toLowerCase().includes(query);
        return titleMatch || descMatch || catMatch;
      });

      return { ...cat, scenes: matchingScenes };
    }).filter((group) => group.scenes.length > 0);
  }, [allScenes, searchQuery, selectedCategory]);

  const totalMatchingScenes = useMemo(
    () => filteredCategories.reduce((acc, cat) => acc + cat.scenes.length, 0),
    [filteredCategories]
  );

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex overflow-hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Campus Location Explorer"
    >
      {/* Semi-transparent Backdrop */}
      <div
        className="
          fixed inset-0 bg-slate-950/60 backdrop-blur-sm transition-opacity
          duration-300
        "
        onClick={handleClose}
        aria-hidden="true"
      />

      {/* Sliding Drawer Panel — Clean light panel matching website identity */}
      <div
        ref={panelRef}
        className="
          relative z-10 flex size-full max-w-md flex-col border-r
          border-slate-200 bg-white text-slate-800 shadow-2xl
          transition-transform duration-300 ease-out
          sm:max-w-md
        "
      >
        {/* Drawer Header — Clean minimal title without decorative icon */}
        <div className="
          flex items-center justify-between border-b border-slate-100 px-4
          py-3.5
        ">
          <div>
            <h2 className="text-base font-semibold text-[#0d2d4e]">
              Location Explorer
            </h2>
            <p className="text-xs text-slate-500">
              {allScenes.length} Campus Locations
            </p>
          </div>

          <button
            type="button"
            onClick={handleClose}
            aria-label="Close Location Explorer"
            className="
              rounded-lg p-1.5 text-slate-400 transition-colors
              hover:bg-slate-100 hover:text-slate-700
              focus:ring-2 focus:ring-[#0a0080]/30 focus:outline-none
            "
          >
            <X className="size-5" />
          </button>
        </div>

        {/* Search Bar & Category Filters */}
        <div className="border-b border-slate-100 bg-slate-50/60 p-3">
          <div className="relative flex items-center">
            <Search className="
              pointer-events-none absolute left-3 size-4 text-slate-400
            " />
            <input
              ref={searchInputRef}
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search locations, departments, labs..."
              className="
                w-full rounded-lg border border-slate-200 bg-white py-2 pr-8
                pl-9 text-xs text-slate-900 transition-all
                placeholder:text-slate-400
                focus:border-[#0a0080] focus:ring-2 focus:ring-[#0a0080]/15
                focus:outline-none
              "
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search query"
                className="
                  absolute right-2.5 text-slate-400
                  hover:text-slate-600
                "
              >
                <X className="size-3.5" />
              </button>
            )}
          </div>

          {/* Category Filter Pills */}
          <div className="
            mt-2.5 flex items-center gap-1.5 overflow-x-auto pb-1
            [-ms-overflow-style:none] [scrollbar-width:none]
            [&::-webkit-scrollbar]:hidden
          ">
            <button
              type="button"
              onClick={() => setSelectedCategory("all")}
              className={`
                shrink-0 rounded-full px-2.5 py-1 text-[11px] font-medium
                transition-colors
                ${
                selectedCategory === "all"
                  ? `
                    border border-[#0a0080] bg-[#0a0080] font-semibold
                    text-white shadow-sm
                  `
                  : `
                    border border-slate-200 bg-white text-slate-600
                    hover:bg-slate-100 hover:text-slate-900
                  `
              }
              `}
            >
              All ({allScenes.length})
            </button>
            {LOCATION_CATEGORIES.map((cat) => {
              const count = allScenes.filter((s) => s.category === cat.id).length;
              const isSelected = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`
                    shrink-0 rounded-full px-2.5 py-1 text-[11px] font-medium
                    transition-colors
                    ${
                    isSelected
                      ? `
                        border border-[#0a0080] bg-[#0a0080] font-semibold
                        text-white shadow-sm
                      `
                      : `
                        border border-slate-200 bg-white text-slate-600
                        hover:bg-slate-100 hover:text-slate-900
                      `
                  }
                  `}
                >
                  {cat.label} ({count})
                </button>
              );
            })}
          </div>
        </div>

        {/* Scrollable Location List */}
        <div className="flex-1 space-y-4 overflow-y-auto p-3">
          {totalMatchingScenes === 0 ? (
            <div className="
              flex flex-col items-center justify-center py-12 text-center
            ">
              <MapPin className="mb-2 size-8 text-slate-300" />
              <p className="text-xs font-medium text-slate-700">
                No locations match &quot;{searchQuery}&quot;
              </p>
              <p className="mt-1 text-[11px] text-slate-500">
                Try searching for another department, lab, or area.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setSelectedCategory("all");
                }}
                className="
                  mt-3 text-[11px] font-medium text-[#0a0080] underline
                  hover:text-[#1a1a9d]
                "
              >
                Clear all filters
              </button>
            </div>
          ) : (
            filteredCategories.map((group) => (
              <div key={group.id} className="space-y-1.5">
                <div className="flex items-center justify-between px-1">
                  <span className="
                    text-[11px] font-semibold tracking-wider text-slate-500
                    uppercase
                  ">
                    {group.label}
                  </span>
                  <span className="
                    font-mono text-[10px] text-slate-400 tabular-nums
                  ">
                    {group.scenes.length}
                  </span>
                </div>

                <div className="space-y-1">
                  {group.scenes.map((scene) => {
                    const isActive = scene.id === currentSceneId;
                    return (
                      <button
                        key={scene.id}
                        type="button"
                        onClick={() => {
                          onSelectScene(scene.id);
                          handleClose();
                        }}
                        className={`
                          group flex w-full items-center gap-3 rounded-xl border
                          p-2 text-left transition-all duration-150
                          focus:ring-2 focus:ring-[#0a0080]/30
                          focus:outline-none
                          ${
                          isActive
                            ? `
                              border-[#0a0080] bg-blue-50/70 text-[#0d2d4e]
                              shadow-sm ring-1 ring-[#0a0080]/20
                            `
                            : `
                              border-slate-200 bg-white text-slate-700
                              hover:border-slate-300 hover:bg-slate-50/80
                              active:bg-slate-100
                            `
                        }
                        `}
                      >
                        {/* Thumbnail Image */}
                        <div className="
                          relative h-12 w-16 shrink-0 overflow-hidden rounded-lg
                          border border-slate-200 bg-slate-100
                        ">
                          <Image
                            src={scene.thumbnailPath}
                            alt={`${scene.title} thumbnail`}
                            fill
                            sizes="64px"
                            loading="lazy"
                            unoptimized
                            className="
                              object-cover transition-transform duration-300
                              group-hover:scale-105
                            "
                          />
                        </div>

                        {/* Title and Category */}
                        <div className="min-w-0 flex-1">
                          <p
                            className={`
                              truncate text-xs
                              ${
                              isActive
                                ? "font-semibold text-[#0a0080]"
                                : `
                                  font-medium text-slate-900
                                  group-hover:text-[#0a0080]
                                `
                            }
                            `}
                          >
                            {scene.title}
                          </p>
                          <p className="
                            mt-0.5 truncate text-[10px] text-slate-500
                          ">
                            {group.label}
                          </p>
                        </div>

                        {/* Chevron */}
                        <ChevronRight
                          className={`
                            size-4 shrink-0 transition-transform
                            group-hover:translate-x-0.5
                            ${
                            isActive ? "text-[#0a0080]" : `
                              text-slate-300
                              group-hover:text-slate-500
                            `
                          }
                          `}
                        />
                      </button>
                    );
                  })}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
