"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import {
  ZoomIn,
  ZoomOut,
  RotateCcw,
  RotateCw,
  Compass,
  AlertCircle,
  RefreshCw,
  Info,
} from "lucide-react";
import { PanoramaTourScene } from "@data/virtual-tour/types";
import { loadPannellum } from "./pannellumLoader";
import { CalibrationPoint } from "./useTourNavigation";
import { preloadNextScene } from "./tourPreloader";

interface PanoramaViewerProps {
  scene: PanoramaTourScene;
  onNavigate?: (targetSceneId: string) => void;
  onLoaded?: () => void;
  isCalibrationMode?: boolean;
  previewCoords?: CalibrationPoint | null;
  onCalibratePoint?: (coords: { pitch: number; yaw: number }) => void;
  className?: string;
  onOpenInfo?: () => void;
  isPaused?: boolean;
  isAutoRotateDisabled?: boolean;
  onToggleAutoRotate?: (enabled: boolean) => void;
}

// Default auto-rotation speed: ~1.8°/second.
// Direction: Right to left.
// In Pannellum, negative autoRotate increases yaw (turns camera right/clockwise),
// causing the visual scenery to pan from Right to Left across the viewport.
const DEFAULT_AUTO_ROTATE_SPEED = -1.8;
const INACTIVITY_RESUME_DELAY_MS = 8000;

function createHotspotDom(
  el: HTMLElement,
  args: { title: string; tooltipText?: string; isInfo?: boolean }
) {
  el.classList.add("soit-hotspot-wrapper");
  el.setAttribute("role", "button");
  el.setAttribute("tabindex", "0");
  el.setAttribute("aria-label", args.tooltipText || args.title);
  el.onkeydown = (e: KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      el.click();
    }
  };
  el.innerHTML = "";

  const container = document.createElement("div");
  container.className = "soit-hotspot-container";

  if (args.isInfo) {
    const pulse = document.createElement("div");
    pulse.className = "soit-hotspot-pulse soit-pulse-info";
    container.appendChild(pulse);
  }

  const core = document.createElement("div");
  core.className = `soit-hotspot-core ${args.isInfo ? "soit-core-info" : "soit-core-nav"}`;
  core.innerHTML = args.isInfo
    ? `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>`
    : `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1f2937" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 7-7 7 7"/><path d="M12 19V5"/></svg>`;
  container.appendChild(core);

  const label = document.createElement("div");
  label.className = "soit-hotspot-label";
  label.textContent = args.tooltipText || args.title;
  container.appendChild(label);

  el.appendChild(container);
}

export default function PanoramaViewer({
  scene,
  onNavigate,
  onLoaded,
  isCalibrationMode = false,
  previewCoords = null,
  onCalibratePoint,
  className = "",
  onOpenInfo,
  isPaused = false,
  isAutoRotateDisabled = false,
  onToggleAutoRotate,
}: PanoramaViewerProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const viewerRef = useRef<PannellumViewer | null>(null);
  const isInitializingRef = useRef(false);
  const activeSceneIdRef = useRef(scene.id);

  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [isAutoRotating, setIsAutoRotating] = useState(false);

  // Inactivity and auto-rotation control refs
  const userDisabledRef = useRef(isAutoRotateDisabled);
  const isPausedRef = useRef(isPaused);
  const prevIsPausedRef = useRef(isPaused);
  const isDraggingRef = useRef(false);
  const inactivityTimerRef = useRef<NodeJS.Timeout | null>(null);
  const wheelTimerRef = useRef<NodeJS.Timeout | null>(null);

  activeSceneIdRef.current = scene.id;

  // Keep preference refs synchronized with incoming props
  useEffect(() => {
    userDisabledRef.current = Boolean(isAutoRotateDisabled);
  }, [isAutoRotateDisabled]);

  const calculateHfov = useCallback(
    (vaov: number = 80) => {
      if (typeof window === "undefined" || !containerRef.current) return 75;
      const rect = containerRef.current.getBoundingClientRect();
      const width =
        rect.width > 50
          ? rect.width
          : window.innerWidth > 50
          ? window.innerWidth
          : 1280;
      const height =
        rect.height > 50
          ? rect.height
          : Math.max((window.innerHeight || 800) - 80, 400);
      const aspect = width / height;

      // Calculate horizontal FOV to match vertical FOV constraint
      const hfovRad =
        2 * Math.atan(Math.tan(((vaov / 2) * Math.PI) / 180) * aspect);
      const hfovDeg = (hfovRad * 180) / Math.PI;

      const minHfov = scene.config?.minHfov ?? 15;
      const maxHfov = scene.config?.maxHfov ?? 120;
      return Math.max(minHfov, Math.min(Math.round(hfovDeg), maxHfov));
    },
    [scene.config]
  );

  const clearInactivityTimer = useCallback(() => {
    if (inactivityTimerRef.current) {
      clearTimeout(inactivityTimerRef.current);
      inactivityTimerRef.current = null;
    }
  }, []);

  const destroyViewer = useCallback(() => {
    clearInactivityTimer();
    if (wheelTimerRef.current) {
      clearTimeout(wheelTimerRef.current);
      wheelTimerRef.current = null;
    }
    if (viewerRef.current) {
      try {
        viewerRef.current.destroy();
      } catch {
        // Suppress Pannellum destruction errors when container is already detached
      }
      viewerRef.current = null;
    }
    if (typeof window !== "undefined") {
      delete (window as unknown as { __pannellumViewer?: unknown }).__pannellumViewer;
    }
    if (containerRef.current) {
      containerRef.current.innerHTML = "";
    }
  }, [clearInactivityTimer]);

  const startRotation = useCallback((speed = DEFAULT_AUTO_ROTATE_SPEED) => {
    if (!viewerRef.current) return;
    if (userDisabledRef.current) return;
    if (isPausedRef.current) return;
    if (isDraggingRef.current) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    if (
      typeof document !== "undefined" &&
      document.visibilityState === "hidden"
    ) {
      return;
    }

    try {
      const cfg = viewerRef.current.getConfig();
      cfg.autoRotate = speed;
      // Set northOffset to its current value to trigger animateInit() without altering pitch, yaw, or hfov
      viewerRef.current.setNorthOffset(viewerRef.current.getNorthOffset());
      setIsAutoRotating(true);
    } catch {
      // ignore
    }
  }, []);

  const stopRotation = useCallback(() => {
    if (!viewerRef.current) return;
    try {
      viewerRef.current.stopAutoRotate();
      viewerRef.current.stopMovement?.();
    } catch {
      // ignore
    }
    setIsAutoRotating(false);
  }, []);

  const scheduleResume = useCallback(() => {
    clearInactivityTimer();
    if (userDisabledRef.current) return;
    if (isPausedRef.current) return;
    if (isDraggingRef.current) return;
    if (
      typeof document !== "undefined" &&
      document.visibilityState === "hidden"
    ) {
      return;
    }

    inactivityTimerRef.current = setTimeout(() => {
      inactivityTimerRef.current = null;
      if (userDisabledRef.current) return;
      if (isPausedRef.current) return;
      if (isDraggingRef.current) return;
      if (
        typeof document !== "undefined" &&
        document.visibilityState === "hidden"
      ) {
        return;
      }
      startRotation();
    }, INACTIVITY_RESUME_DELAY_MS);
  }, [clearInactivityTimer, startRotation]);

  const handleInteractionStart = useCallback(() => {
    clearInactivityTimer();
    stopRotation();
  }, [clearInactivityTimer, stopRotation]);

  const handleInteractionEnd = useCallback(() => {
    scheduleResume();
  }, [scheduleResume]);

  // Sync modal pause state with auto-rotation
  useEffect(() => {
    isPausedRef.current = Boolean(isPaused);
    if (isPaused) {
      clearInactivityTimer();
      stopRotation();
    } else if (prevIsPausedRef.current) {
      // Modal just closed: schedule 8s resume
      scheduleResume();
    }
    prevIsPausedRef.current = Boolean(isPaused);
  }, [isPaused, clearInactivityTimer, stopRotation, scheduleResume]);

  const initViewer = useCallback(async () => {
    if (!containerRef.current) return;
    if (isInitializingRef.current) return;

    isInitializingRef.current = true;
    setIsLoading(true);
    setLoadError(null);

    // Clean up any existing viewer instance before initializing
    destroyViewer();

    try {
      await loadPannellum();

      // Guard against component unmounting or scene changing during async load
      if (!containerRef.current || activeSceneIdRef.current !== scene.id) {
        isInitializingRef.current = false;
        return;
      }

      const isMobile =
        typeof window !== "undefined" && window.innerWidth < 768;
      const panoramaSrc =
        isMobile && scene.mobileImagePath
          ? scene.mobileImagePath
          : scene.productionImagePath;

      const effectiveVaov = scene.config?.vaov ?? 80;
      const initialHfov = calculateHfov(effectiveVaov);

      // Map verified calibrated hotspots to Pannellum format
      const calibratedHotspots = scene.hotspots
        .filter((h) => h.isCalibrated && h.coordinates)
        .map((h) => ({
          id: h.id,
          pitch: h.coordinates!.pitch,
          yaw: h.coordinates!.yaw,
          type: "info",
          text: h.tooltipText || h.title,
          cssClass: "soit-panorama-hotspot",
          createTooltipFunc: createHotspotDom,
          createTooltipArgs: {
            title: h.title,
            tooltipText: h.tooltipText,
            isInfo: h.type === "info",
          },
          clickHandlerFunc: (
            _evt: MouseEvent,
            args: { targetSceneId?: string }
          ) => {
            if (args.targetSceneId) {
              onNavigate?.(args.targetSceneId);
            }
          },
          clickHandlerArgs: {
            targetSceneId: h.type === "scene" ? h.targetSceneId : undefined,
          },
        }));

      const pannellumConfig: Record<string, unknown> = {
        default: {
          firstScene: scene.id,
          autoLoad: true,
          showControls: false,
          compass: false,
          showZoomCtrl: false,
          showFullscreenCtrl: false,
          mouseZoom: true,
          doubleClickZoom: false,
          type: "equirectangular",
          haov: scene.config?.haov ?? 360,
          vaov: effectiveVaov,
          minPitch: scene.config?.minPitch ?? -35,
          maxPitch: scene.config?.maxPitch ?? 35,
          minYaw: scene.config?.minYaw ?? -180,
          maxYaw: scene.config?.maxYaw ?? 180,
          avoidShowingBackground: scene.config?.avoidShowingBackground ?? false,
          pitch: scene.config?.pitch ?? 0,
          yaw: scene.config?.yaw ?? 0,
          vOffset: scene.config?.vOffset ?? 0,
          minHfov: scene.config?.minHfov ?? 15,
          maxHfov: scene.config?.maxHfov ?? 120,
          hfov: scene.config?.hfov ?? initialHfov,
          friction: scene.config?.friction ?? 0.06,
          sceneFadeDuration: scene.config?.sceneFadeDuration ?? 800,
          autoRotate: 0,
          autoRotateInactivityDelay: -1,
        },
        scenes: {
          [scene.id]: {
            title: scene.title,
            panorama: panoramaSrc,
            hotSpots: calibratedHotspots,
          },
        },
      };

      const win = window as unknown as {
        pannellum: {
          viewer: (
            container: HTMLElement,
            config: unknown
          ) => PannellumViewer;
        };
      };

      const viewer = win.pannellum.viewer(
        containerRef.current,
        pannellumConfig
      );

      // Override startAutoRotate so callers preserve current pitch and hfov
      const origStart = viewer.startAutoRotate?.bind(viewer);
      viewer.startAutoRotate = function (speed?: number) {
        const targetSpeed =
          speed !== undefined ? speed : DEFAULT_AUTO_ROTATE_SPEED;
        try {
          const cfg = viewer.getConfig();
          cfg.autoRotate = targetSpeed;
          viewer.setNorthOffset(viewer.getNorthOffset());
        } catch {
          origStart?.(targetSpeed);
        }
        return viewer;
      };

      viewer.on("load", () => {
        if (activeSceneIdRef.current === scene.id) {
          setIsLoading(false);
          onLoaded?.();
          preloadNextScene(scene);
          // Initial auto-rotation begins once the panorama has finished loading
          if (
            !userDisabledRef.current &&
            !isPausedRef.current &&
            document.visibilityState === "visible"
          ) {
            startRotation();
          }
        }
      });

      viewer.on("error", (errMsg: string) => {
        if (activeSceneIdRef.current === scene.id) {
          setIsLoading(false);
          setLoadError(
            typeof errMsg === "string" && errMsg.length > 0
              ? errMsg
              : "Failed to render panorama image."
          );
        }
      });

      viewerRef.current = viewer;
      if (typeof window !== "undefined") {
        (window as unknown as { __pannellumViewer?: PannellumViewer }).__pannellumViewer = viewer;
      }
    } catch (err: unknown) {
      if (activeSceneIdRef.current === scene.id) {
        setIsLoading(false);
        const message =
          err instanceof Error
            ? err.message
            : "Failed to initialize panorama viewer.";
        setLoadError(message);
      }
    } finally {
      isInitializingRef.current = false;
    }
  }, [
    scene,
    calculateHfov,
    destroyViewer,
    onLoaded,
    onNavigate,
    startRotation,
  ]);

  // Initialize viewer on mount or scene change
  useEffect(() => {
    initViewer();

    let resizeRafId: number | null = null;
    const handleResize = () => {
      if (resizeRafId !== null) return;
      resizeRafId = window.requestAnimationFrame(() => {
        resizeRafId = null;
        if (viewerRef.current && containerRef.current) {
          const newHfov = calculateHfov(scene.config?.vaov ?? 80);
          try {
            viewerRef.current.setHfov(newHfov, false);
          } catch {
            // ignore resize errors if viewer is busy
          }
        }
      });
    };

    window.addEventListener("resize", handleResize);

    return () => {
      if (resizeRafId !== null) {
        window.cancelAnimationFrame(resizeRafId);
      }
      window.removeEventListener("resize", handleResize);
      destroyViewer();
    };
  }, [initViewer, calculateHfov, destroyViewer, scene.config?.vaov]);

  // Click-to-calibrate listener in development mode
  useEffect(() => {
    if (!isCalibrationMode || !containerRef.current) return;

    const handleContainerClick = (e: MouseEvent) => {
      if (!viewerRef.current) return;
      if ((e.target as HTMLElement).closest(".soit-hotspot-wrapper")) return;

      try {
        const coords = viewerRef.current.mouseEventToCoords(e);
        if (coords && coords.length >= 2) {
          const pitch = +coords[0].toFixed(2);
          const yaw = +coords[1].toFixed(2);
          onCalibratePoint?.({ pitch, yaw });
        }
      } catch {
        // ignore
      }
    };

    const container = containerRef.current;
    container.addEventListener("click", handleContainerClick);
    return () => {
      container.removeEventListener("click", handleContainerClick);
    };
  }, [isCalibrationMode, onCalibratePoint]);

  // Live preview marker in calibration mode
  useEffect(() => {
    if (!viewerRef.current || !isCalibrationMode) return;
    const v = viewerRef.current;
    if (typeof v.removeHotSpot === "function") {
      try {
        v.removeHotSpot("calib-preview", scene.id);
      } catch {
        // ignore
      }
    }

    if (
      typeof previewCoords?.pitch === "number" &&
      typeof previewCoords?.yaw === "number" &&
      typeof v.addHotSpot === "function"
    ) {
      try {
        v.addHotSpot(
          {
            id: "calib-preview",
            pitch: previewCoords.pitch,
            yaw: previewCoords.yaw,
            type: "info",
            text: `Preview: ${previewCoords.pitch}°, ${previewCoords.yaw}°`,
            cssClass: "soit-calibration-preview",
          },
          scene.id
        );
      } catch {
        // ignore
      }
    }
  }, [previewCoords, isCalibrationMode, scene.id]);

  // User interaction listeners: pause auto-rotation immediately, resume after 8s inactivity
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Pointer, touch, or mouse down on panorama: user starts dragging
    const handleDragStart = (e: Event) => {
      // Ignore clicks on HUD buttons or calibration controls
      if (
        (e.target as HTMLElement)?.closest(
          "button, select, input, .soit-hotspot-wrapper"
        )
      ) {
        return;
      }
      isDraggingRef.current = true;
      handleInteractionStart();
    };

    // Pointer, touch, or mouse up anywhere in window: user released drag
    const handleDragEnd = () => {
      if (isDraggingRef.current) {
        isDraggingRef.current = false;
        handleInteractionEnd();
      }
    };

    // Mouse wheel zoom
    const handleWheel = () => {
      handleInteractionStart();
      if (wheelTimerRef.current) {
        clearTimeout(wheelTimerRef.current);
      }
      wheelTimerRef.current = setTimeout(() => {
        wheelTimerRef.current = null;
        handleInteractionEnd();
      }, 200);
    };

    // Keyboard panorama controls
    const navKeySet = new Set([
      "ArrowUp",
      "ArrowDown",
      "ArrowLeft",
      "ArrowRight",
      "+",
      "=",
      "-",
      "_",
      "w",
      "a",
      "s",
      "d",
      "W",
      "A",
      "S",
      "D",
    ]);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (navKeySet.has(e.key)) {
        handleInteractionStart();
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      if (navKeySet.has(e.key)) {
        handleInteractionEnd();
      }
    };

    // Tab visibility and window focus/blur
    const handleVisibilityChange = () => {
      if (document.visibilityState === "hidden") {
        clearInactivityTimer();
        stopRotation();
      } else {
        handleInteractionEnd();
      }
    };

    const handleWindowBlur = () => {
      clearInactivityTimer();
      stopRotation();
    };

    const handleWindowFocus = () => {
      handleInteractionEnd();
    };

    container.addEventListener("pointerdown", handleDragStart, {
      capture: true,
    });
    container.addEventListener("mousedown", handleDragStart, { capture: true });
    container.addEventListener("touchstart", handleDragStart, {
      capture: true,
      passive: true,
    });
    container.addEventListener("wheel", handleWheel, { passive: true });

    window.addEventListener("pointerup", handleDragEnd, { capture: true });
    window.addEventListener("pointercancel", handleDragEnd, { capture: true });
    window.addEventListener("mouseup", handleDragEnd, { capture: true });
    window.addEventListener("touchend", handleDragEnd, { capture: true });
    window.addEventListener("touchcancel", handleDragEnd, { capture: true });
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);
    document.addEventListener("visibilitychange", handleVisibilityChange);
    window.addEventListener("blur", handleWindowBlur);
    window.addEventListener("focus", handleWindowFocus);

    return () => {
      container.removeEventListener("pointerdown", handleDragStart, {
        capture: true,
      });
      container.removeEventListener("mousedown", handleDragStart, {
        capture: true,
      });
      container.removeEventListener("touchstart", handleDragStart, {
        capture: true,
      } as EventListenerOptions);
      container.removeEventListener("wheel", handleWheel);

      window.removeEventListener("pointerup", handleDragEnd, { capture: true });
      window.removeEventListener("pointercancel", handleDragEnd, {
        capture: true,
      });
      window.removeEventListener("mouseup", handleDragEnd, { capture: true });
      window.removeEventListener("touchend", handleDragEnd, { capture: true });
      window.removeEventListener("touchcancel", handleDragEnd, {
        capture: true,
      });
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      window.removeEventListener("blur", handleWindowBlur);
      window.removeEventListener("focus", handleWindowFocus);
      clearInactivityTimer();
      if (wheelTimerRef.current) {
        clearTimeout(wheelTimerRef.current);
        wheelTimerRef.current = null;
      }
    };
  }, [
    handleInteractionStart,
    handleInteractionEnd,
    clearInactivityTimer,
    stopRotation,
  ]);

  // Viewer controls with interaction pause & 8s resume
  const handleZoomIn = () => {
    if (!viewerRef.current) return;
    handleInteractionStart();
    try {
      const current = viewerRef.current.getHfov();
      const minHfov = scene.config?.minHfov ?? 15;
      viewerRef.current.setHfov(Math.max(minHfov, current - 15), true);
    } catch {
      // ignore
    }
    handleInteractionEnd();
  };

  const handleZoomOut = () => {
    if (!viewerRef.current) return;
    handleInteractionStart();
    try {
      const current = viewerRef.current.getHfov();
      const maxHfov = scene.config?.maxHfov ?? 120;
      viewerRef.current.setHfov(Math.min(maxHfov, current + 15), true);
    } catch {
      // ignore
    }
    handleInteractionEnd();
  };

  const handleResetView = () => {
    if (!viewerRef.current) return;
    handleInteractionStart();
    try {
      const initialHfov =
        scene.config?.hfov ?? calculateHfov(scene.config?.vaov ?? 80);
      viewerRef.current.setHfov(initialHfov, true);
      viewerRef.current.setPitch(scene.config?.pitch ?? 0, true);
      viewerRef.current.setYaw(scene.config?.yaw ?? 0, true);
    } catch {
      // ignore
    }
    handleInteractionEnd();
  };

  const handleRotateLeft = () => {
    if (!viewerRef.current) return;
    handleInteractionStart();
    try {
      const yaw = viewerRef.current.getYaw();
      viewerRef.current.setYaw(yaw - 25, true);
    } catch {
      // ignore
    }
    handleInteractionEnd();
  };

  const handleRotateRight = () => {
    if (!viewerRef.current) return;
    handleInteractionStart();
    try {
      const yaw = viewerRef.current.getYaw();
      viewerRef.current.setYaw(yaw + 25, true);
    } catch {
      // ignore
    }
    handleInteractionEnd();
  };

  const handleToggleAutoRotate = () => {
    if (!viewerRef.current) return;
    try {
      if (isAutoRotating) {
        userDisabledRef.current = true;
        clearInactivityTimer();
        stopRotation();
        onToggleAutoRotate?.(false);
      } else {
        userDisabledRef.current = false;
        clearInactivityTimer();
        startRotation();
        onToggleAutoRotate?.(true);
      }
    } catch {
      setIsAutoRotating((prev) => !prev);
    }
  };

  return (
    <div
      className={`
        relative size-full overflow-hidden bg-slate-950 select-none
        ${className}
      `}
    >
      {/* Scoped CSS for Panorama Hotspots */}
      <style>{`
        /* Suppress Pannellum built-in redundant title box */
        .pnlm-panorama-info,
        .pnlm-title-box,
        .pnlm-author-box {
          display: none !important;
        }
        .soit-hotspot-wrapper {
          position: absolute !important;
          top: 0 !important;
          left: 0 !important;
          width: 44px !important;
          height: 44px !important;
          cursor: pointer !important;
          z-index: 20 !important;
          pointer-events: auto !important;
          background-image: none !important;
          background-color: transparent !important;
          border: none !important;
          display: flex !important;
          align-items: center !important;
          justify-content: center !important;
        }
        .soit-hotspot-container {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          position: relative;
          width: 44px;
          height: 44px;
        }
        .soit-hotspot-pulse {
          position: absolute;
          top: 50%;
          left: 50%;
          width: 44px;
          height: 44px;
          border-radius: 9999px;
          transform: translate(-50%, -50%);
          animation: ping 2s cubic-bezier(0, 0, 0.2, 1) infinite;
          pointer-events: none;
        }
        .soit-pulse-info {
          background: rgba(245, 158, 11, 0.35);
        }
        .soit-hotspot-core {
          position: relative;
          width: 38px;
          height: 38px;
          border-radius: 9999px;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: transform 0.2s ease, background-color 0.2s ease, box-shadow 0.2s ease;
        }
        .soit-core-nav {
          background: #ffffff;
          border: 1.5px solid rgba(0, 0, 0, 0.08);
          color: #1f2937;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.18), 0 1px 2px rgba(0, 0, 0, 0.08);
        }
        .soit-core-info {
          background: rgba(15, 23, 42, 0.95);
          border: 2px solid #fbbf24;
          color: #fde68a;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.5);
        }
        .soit-hotspot-wrapper:hover .soit-core-nav {
          background: #f8fafc;
          transform: scale(1.1);
          box-shadow: 0 4px 14px rgba(0, 0, 0, 0.25);
        }
        .soit-hotspot-wrapper:hover .soit-core-info {
          transform: scale(1.1);
        }
        .soit-hotspot-wrapper:focus-visible {
          outline: none !important;
        }
        .soit-hotspot-wrapper:focus-visible .soit-core-nav {
          outline: none;
          box-shadow: 0 0 0 2px #ffffff, 0 0 0 4px #1f2937, 0 4px 12px rgba(0, 0, 0, 0.25) !important;
          transform: scale(1.1);
        }
        .soit-hotspot-wrapper:focus-visible .soit-core-info {
          outline: none;
          box-shadow: 0 0 0 2px #ffffff, 0 0 0 4px #fbbf24, 0 4px 12px rgba(0, 0, 0, 0.25) !important;
          transform: scale(1.1);
        }
        .soit-hotspot-label {
          position: absolute;
          top: calc(100% + 4px);
          left: 50%;
          transform: translateX(-50%);
          padding: 3px 8px;
          border-radius: 6px;
          background: rgba(15, 23, 42, 0.9);
          color: #f8fafc;
          font-size: 11px;
          font-weight: 500;
          white-space: nowrap;
          border: 1px solid rgba(255, 255, 255, 0.2);
          box-shadow: 0 4px 10px rgba(0, 0, 0, 0.4);
          pointer-events: none;
          transition: opacity 0.2s ease;
        }
        .soit-calibration-preview {
          width: 30px !important;
          height: 30px !important;
          border-radius: 9999px !important;
          background: rgba(6, 182, 212, 0.35) !important;
          border: 2px dashed #22d3ee !important;
          box-shadow: 0 0 15px #06b6d4 !important;
        }
      `}</style>

      {/* Pannellum Mounting Container */}
      <div
        ref={containerRef}
        role="region"
        className={`
          size-full
          ${isCalibrationMode
            ? "cursor-crosshair"
            : `
              cursor-grab
              active:cursor-grabbing
            `
          }
        `}
        aria-label={`${scene.title} 360 panorama viewer`}
      />

      {/* Loading Overlay */}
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
              border-transparent border-t-amber-400
            " />
          </div>
          <p className="text-sm font-medium text-slate-200">
            Loading Panorama...
          </p>
          <p className="mt-1 text-xs text-slate-400">{scene.title}</p>
        </div>
      )}

      {/* Error State */}
      {loadError && !isLoading && (
        <div className="
          absolute inset-0 z-30 flex flex-col items-center justify-center
          bg-slate-950/90 p-6 text-center
        ">
          <AlertCircle className="mb-3 size-10 text-rose-400" />
          <h3 className="text-base font-semibold text-slate-100">
            Unable to load panorama
          </h3>
          <p className="mt-1 mb-4 max-w-sm text-xs text-slate-400">
            {loadError}
          </p>
          <button
            onClick={() => initViewer()}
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

      {/* Responsive On-Screen Controls HUD & Mobile Location Title */}
      {!isLoading && !loadError && (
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

          {/* Responsive Controls Toolbar: 2 compact rows on mobile, 1 row on desktop */}
          <div className="
            pointer-events-auto flex flex-col gap-1.5 rounded-xl border
            border-slate-700/60 bg-slate-900/85 p-1.5 shadow-2xl
            backdrop-blur-md
            sm:flex-row sm:items-center sm:gap-1.5
          ">
            {/* Rotation / Orientation Group */}
            <div className="
              flex items-center gap-1
              sm:gap-1.5
            ">
              <button
                type="button"
                onClick={handleRotateLeft}
                aria-label="Rotate left"
                className="
                  rounded-lg p-2 text-slate-300 transition-colors
                  hover:bg-slate-800/80 hover:text-white
                  active:bg-slate-700
                "
              >
                <RotateCcw className="size-4" />
              </button>

              <button
                type="button"
                onClick={handleRotateRight}
                aria-label="Rotate right"
                className="
                  rounded-lg p-2 text-slate-300 transition-colors
                  hover:bg-slate-800/80 hover:text-white
                  active:bg-slate-700
                "
              >
                <RotateCw className="size-4" />
              </button>

              <button
                type="button"
                onClick={handleResetView}
                aria-label="Reset orientation"
                className="
                  rounded-lg p-2 text-slate-300 transition-colors
                  hover:bg-slate-800/80 hover:text-white
                  active:bg-slate-700
                "
                title="Reset view"
              >
                <Compass className="size-4" />
              </button>
            </div>

            {/* Separator: horizontal on mobile, vertical on desktop */}
            <div className="
              hidden h-5 w-px bg-slate-700/60
              sm:my-auto sm:block
            " />
            <div className="
              h-px w-full bg-slate-700/60
              sm:hidden
            " />

            {/* Zoom / Auto-Rotate Group */}
            <div className="
              flex items-center gap-1
              sm:gap-1.5
            ">
              <button
                type="button"
                onClick={handleZoomIn}
                aria-label="Zoom in"
                className="
                  rounded-lg p-2 text-slate-300 transition-colors
                  hover:bg-slate-800/80 hover:text-white
                  active:bg-slate-700
                "
              >
                <ZoomIn className="size-4" />
              </button>

              <button
                type="button"
                onClick={handleZoomOut}
                aria-label="Zoom out"
                className="
                  rounded-lg p-2 text-slate-300 transition-colors
                  hover:bg-slate-800/80 hover:text-white
                  active:bg-slate-700
                "
              >
                <ZoomOut className="size-4" />
              </button>

              <button
                type="button"
                onClick={handleToggleAutoRotate}
                aria-label={isAutoRotating ? "Pause auto-rotation" : "Start auto-rotation"}
                className={`
                  rounded-lg p-2 transition-colors
                  ${isAutoRotating
                    ? "border border-red-500/40 bg-red-500/20 text-red-300"
                    : `
                      text-slate-300
                      hover:bg-slate-800/80 hover:text-white
                    `
                  }
                `}
                title={isAutoRotating ? "Pause rotation" : "Auto-rotate"}
              >
                <RefreshCw
                  className={`
                    size-4
                    ${isAutoRotating ? "animate-spin" : ""}
                  `}
                />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
