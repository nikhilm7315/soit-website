/**
 * Intelligent Single-Next-Scene Image Preloader.
 * Adheres strictly to Phase 6 Task 4 requirements:
 * - Preloads at most ONE likely next image.
 * - Waits until the active scene is usable and browser is idle.
 * - Respects saveData and slow connection constraints.
 * - Avoids preloading when tab is hidden.
 * - Deduplicates requests and prevents whole-graph preloading.
 */

import { TourScene } from "@data/virtual-tour/types";
import { getSceneById } from "@data/virtual-tour/scenes";

const preloadedUrls = new Set<string>();

interface NetworkInformation {
  saveData?: boolean;
  effectiveType?: string;
}

/**
 * Preload at most ONE adjacent connected scene image during idle browser time.
 */
export function preloadNextScene(currentScene: TourScene): void {
  if (typeof window === "undefined") return;

  // Respect hidden/background tabs
  if (document.visibilityState === "hidden") return;

  // Respect user reduced-data and slow connection constraints
  const nav = navigator as unknown as { connection?: NetworkInformation };
  if (nav.connection?.saveData) return;
  if (
    nav.connection?.effectiveType &&
    ["slow-2g", "2g"].includes(nav.connection.effectiveType)
  ) {
    return;
  }

  // Identify the primary connected scene candidate
  const primaryNextId = currentScene.connections?.[0];
  if (!primaryNextId) return;
  const targetScene = getSceneById(primaryNextId);
  if (!targetScene) return;

  // Choose appropriate mobile or production variant
  const isMobile = window.innerWidth < 768;
  const imageSrc =
    isMobile && targetScene.mobileImagePath
      ? targetScene.mobileImagePath
      : targetScene.productionImagePath;

  // Avoid duplicate downloads
  if (!imageSrc || preloadedUrls.has(imageSrc)) return;

  // Schedule during browser idle time to avoid contending with active frame rendering
  const scheduleIdle =
    typeof window.requestIdleCallback === "function"
      ? (cb: () => void) => window.requestIdleCallback(cb, { timeout: 2500 })
      : (cb: () => void) => window.setTimeout(cb, 1200);

  scheduleIdle(() => {
    // Re-verify visibility state when idle callback fires
    if (document.visibilityState === "hidden") return;

    preloadedUrls.add(imageSrc);
    const img = new Image();
    img.decoding = "async";
    img.src = imageSrc;
  });
}
