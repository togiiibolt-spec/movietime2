"use client";

import { useEffect } from "react";

export default function DevToolsKill() {
  useEffect(() => {
    // ── 1. Block right-click context menu ────────────────────────────────
    const blockContext = (e: MouseEvent) => e.preventDefault();
    document.addEventListener("contextmenu", blockContext);

    // ── 2. Block common devtools keyboard shortcuts ───────────────────────
    const blockKeys = (e: KeyboardEvent) => {
      const k = e.key.toUpperCase();
      // F12
      if (e.key === "F12") { e.preventDefault(); return; }
      // Ctrl+Shift+I / Ctrl+Shift+J / Ctrl+Shift+C / Ctrl+U (view-source)
      if (e.ctrlKey && e.shiftKey && (k === "I" || k === "J" || k === "C")) {
        e.preventDefault();
        return;
      }
      if (e.ctrlKey && k === "U") { e.preventDefault(); return; }
      // Cmd variants on macOS
      if (e.metaKey && e.altKey && (k === "I" || k === "J" || k === "C")) {
        e.preventDefault();
      }
    };
    document.addEventListener("keydown", blockKeys);

    // ── 3. Window-size devtools detection ────────────────────────────────
    // When devtools is undocked it shrinks the window; docked it shrinks
    // the viewport. We poll both dimensions and close when the gap is large.
    const THRESHOLD = 160;
    let closed = false;

    const checkSize = () => {
      if (closed) return;
      const widthGap  = window.outerWidth  - window.innerWidth;
      const heightGap = window.outerHeight - window.innerHeight;
      if (widthGap > THRESHOLD || heightGap > THRESHOLD) {
        closed = true;
        window.location.replace("about:blank");
      }
    };

    // ── 4. debugger-based timing detection ───────────────────────────────
    // Evaluating a getter in devtools pauses JS long enough to measure.
    let devtoolsOpen = false;
    const timingCheck = () => {
      if (closed) return;
      const before = performance.now();
      // The getter trick: devtools formats the object, which takes >>10 ms
      const dummy = /./;
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      (dummy as any).toString = function () {
        devtoolsOpen = true;
        return "";
      };
      console.log("%c", dummy);  // triggers toString only when devtools is open
      console.clear();
      const after = performance.now();

      if (devtoolsOpen || after - before > 50) {
        closed = true;
        window.location.replace("about:blank");
      }
      devtoolsOpen = false;
    };

    const sizeInterval   = setInterval(checkSize,   800);
    const timingInterval = setInterval(timingCheck, 1200);

    // ── 5. disable text selection (makes source harder to copy) ──────────
    document.documentElement.style.userSelect    = "none";
    document.documentElement.style.webkitUserSelect = "none";

    return () => {
      document.removeEventListener("contextmenu", blockContext);
      document.removeEventListener("keydown", blockKeys);
      clearInterval(sizeInterval);
      clearInterval(timingInterval);
    };
  }, []);

  return null;
}
