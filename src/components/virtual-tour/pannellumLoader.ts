/**
 * Controlled asynchronous loader for Pannellum library and stylesheet.
 * Avoids setInterval polling, handles timeouts, and deduplicates script injections.
 */

const PANNELLUM_JS_URL =
  "https://cdn.jsdelivr.net/npm/pannellum@2.5.6/build/pannellum.js";
const PANNELLUM_CSS_URL =
  "https://cdn.jsdelivr.net/npm/pannellum@2.5.6/build/pannellum.css";

let loadPromise: Promise<void> | null = null;

export function loadPannellum(timeoutMs: number = 10000): Promise<void> {
  if (typeof window === "undefined") {
    return Promise.reject(
      new Error("Pannellum can only be loaded in the browser environment.")
    );
  }

  // If already available on the global window object, resolve immediately
  const win = window as unknown as { pannellum?: unknown };
  if (win.pannellum) {
    return Promise.resolve();
  }

  // If a load operation is already in progress, return the existing promise
  if (loadPromise) {
    return loadPromise;
  }

  loadPromise = new Promise<void>((resolve, reject) => {
    let timerId: ReturnType<typeof setTimeout> | null = null;

    // Inject stylesheet if not already present
    if (!document.getElementById("pannellum-css")) {
      const link = document.createElement("link");
      link.id = "pannellum-css";
      link.rel = "stylesheet";
      link.href = PANNELLUM_CSS_URL;
      document.head.appendChild(link);
    }

    const cleanup = () => {
      if (timerId !== null) {
        clearTimeout(timerId);
        timerId = null;
      }
    };

    const handleSuccess = () => {
      cleanup();
      if (win.pannellum) {
        resolve();
      } else {
        loadPromise = null;
        reject(
          new Error("Pannellum script loaded but window.pannellum is undefined.")
        );
      }
    };

    const handleError = (error?: Event | string | Error) => {
      cleanup();
      loadPromise = null;
      const message =
        typeof error === "string"
          ? error
          : error instanceof Error
          ? error.message
          : "Failed to load Pannellum viewer script from CDN.";
      reject(new Error(message));
    };

    // Timeout guard to prevent hanging states
    timerId = setTimeout(() => {
      cleanup();
      loadPromise = null;
      reject(
        new Error(
          `Pannellum script loading timed out after ${timeoutMs}ms. Please check your network connection.`
        )
      );
    }, timeoutMs);

    const existingScript = document.getElementById(
      "pannellum-script"
    ) as HTMLScriptElement | null;

    if (existingScript) {
      if (win.pannellum) {
        handleSuccess();
      } else {
        existingScript.addEventListener("load", handleSuccess, { once: true });
        existingScript.addEventListener("error", handleError, { once: true });
      }
      return;
    }

    const script = document.createElement("script");
    script.id = "pannellum-script";
    script.src = PANNELLUM_JS_URL;
    script.async = true;
    script.crossOrigin = "anonymous";
    script.onload = handleSuccess;
    script.onerror = handleError;
    document.head.appendChild(script);
  });

  return loadPromise;
}
