"use client";

import { useState, useCallback } from "react";
import { getSceneById, INITIAL_SCENE_ID } from "@data/virtual-tour/scenes";
import { TourScene } from "@data/virtual-tour/types";

export interface CalibrationPoint {
  pitch?: number;
  yaw?: number;
  x?: number;
  y?: number;
}

export interface TourNavigationState {
  activeSceneId: string;
  activeScene: TourScene;
  history: string[];
  canGoBack: boolean;
  navigateToScene: (targetSceneId: string) => boolean;
  goBack: () => boolean;
  goHome: () => void;
  // Development Calibration Mode
  isCalibrationMode: boolean;
  toggleCalibrationMode: () => void;
  activeCalibrationTarget: string | null;
  setActiveCalibrationTarget: (hotspotId: string | null) => void;
  previewCoords: CalibrationPoint | null;
  setPreviewCoords: (coords: CalibrationPoint | null) => void;
  nudgeCoords: (delta: { pitch?: number; yaw?: number; x?: number; y?: number }) => void;
}

export function useTourNavigation(
  initialSceneId: string = INITIAL_SCENE_ID
): TourNavigationState {
  const [activeSceneId, setActiveSceneId] = useState<string>(initialSceneId);
  const [history, setHistory] = useState<string[]>([]);

  // Development-only calibration states
  const [isCalibrationMode, setIsCalibrationMode] = useState<boolean>(false);
  const [activeCalibrationTarget, setActiveCalibrationTarget] = useState<
    string | null
  >(null);
  const [previewCoords, setPreviewCoords] =
    useState<CalibrationPoint | null>(null);

  const activeScene: TourScene =
    getSceneById(activeSceneId) || getSceneById(INITIAL_SCENE_ID)!;

  const navigateToScene = useCallback(
    (targetSceneId: string): boolean => {
      // Prevent navigation to current scene or missing scene
      if (targetSceneId === activeSceneId) return false;

      const target = getSceneById(targetSceneId);
      if (!target) {
        console.warn(`[VirtualTour] Invalid destination scene ID: "${targetSceneId}"`);
        return false;
      }

      // Reset calibration preview when navigating scenes
      setPreviewCoords(null);
      setActiveCalibrationTarget(null);

      // Append to navigation history
      setHistory((prev) => [...prev, activeSceneId]);
      setActiveSceneId(targetSceneId);
      return true;
    },
    [activeSceneId]
  );

  const goBack = useCallback((): boolean => {
    if (history.length === 0) return false;

    const previousSceneId = history[history.length - 1];
    if (!previousSceneId) return false;

    setHistory((prev) => prev.slice(0, -1));
    setActiveSceneId(previousSceneId);
    setPreviewCoords(null);
    setActiveCalibrationTarget(null);
    return true;
  }, [history]);

  const goHome = useCallback((): void => {
    if (activeSceneId === INITIAL_SCENE_ID) return;
    setHistory([]);
    setActiveSceneId(INITIAL_SCENE_ID);
    setPreviewCoords(null);
    setActiveCalibrationTarget(null);
  }, [activeSceneId]);

  const toggleCalibrationMode = useCallback(() => {
    setIsCalibrationMode((prev) => {
      const next = !prev;
      if (!next) {
        setPreviewCoords(null);
        setActiveCalibrationTarget(null);
      }
      return next;
    });
  }, []);

  const nudgeCoords = useCallback(
    (delta: { pitch?: number; yaw?: number; x?: number; y?: number }) => {
      setPreviewCoords((prev) => {
        if (!prev) return prev;
        const next: CalibrationPoint = { ...prev };
        if (typeof delta.pitch === "number" && typeof prev.pitch === "number") {
          next.pitch = +(prev.pitch + delta.pitch).toFixed(2);
        }
        if (typeof delta.yaw === "number" && typeof prev.yaw === "number") {
          next.yaw = +(prev.yaw + delta.yaw).toFixed(2);
        }
        if (typeof delta.x === "number" && typeof prev.x === "number") {
          next.x = Math.max(0, Math.min(100, +(prev.x + delta.x).toFixed(2)));
        }
        if (typeof delta.y === "number" && typeof prev.y === "number") {
          next.y = Math.max(0, Math.min(100, +(prev.y + delta.y).toFixed(2)));
        }
        return next;
      });
    },
    []
  );

  return {
    activeSceneId,
    activeScene,
    history,
    canGoBack: history.length > 0,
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
  };
}
