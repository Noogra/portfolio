"use client";

import { useEffect, useRef, useState } from "react";

// ── Module-level: executes at JS parse time, before React/Next.js hydrates ──
//
// This is the earliest point we can intercept the browser + Next.js scroll war.
if (typeof window !== "undefined") {
  // Tell the browser not to auto-restore scroll position on back/forward nav.
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";

  // ROOT CAUSE FIX: Next.js App Router calls window.scrollTo(0, 0) during its
  // internal router initialization / hydration phase. Intercept and drop any
  // scroll-to-top call for 2 seconds if the page loaded with a hash anchor.
  if (window.location.hash) {
    const _nativeScrollTo = window.scrollTo.bind(window);

    window.scrollTo = function (xOrOptions?: number | ScrollToOptions, y?: number): void {
      const top =
        typeof xOrOptions === "object"
          ? (xOrOptions?.top ?? 0)
          : Number(xOrOptions ?? 0);
      // Pass through any scroll that isn't going to the top; drop the rest.
      // Narrow to the matching native overload instead of casting.
      if (top !== 0) {
        if (typeof xOrOptions === "object" && xOrOptions !== null) {
          _nativeScrollTo(xOrOptions);
        } else {
          _nativeScrollTo(Number(xOrOptions ?? 0), Number(y ?? 0));
        }
      }
    } as typeof window.scrollTo;

    // Restore the native scrollTo after Next.js has settled.
    // Note: scrollBehavior override is handled inside useEffect below to avoid
    // touching the DOM before React hydrates (which causes a hydration mismatch).
    setTimeout(() => {
      window.scrollTo = _nativeScrollTo;
    }, 2000);
  }
}

const SECTION_IDS = ["projects", "skills", "contact"] as const;
const LAST_SECTION = SECTION_IDS[SECTION_IDS.length - 1];

/**
 * Tracks which page section is currently visible using IntersectionObserver.
 * Silently updates the URL hash via replaceState (no history entries added).
 * Returns the id string of the active section ("" when at the very top).
 */
export function useScrollSpy(): string {
  const [activeId, setActiveId] = useState("");
  const visible   = useRef<Set<string>>(new Set());
  // Stamped at the top of the effect below rather than during render — calling
  // Date.now() while rendering is impure. Both readers (the IO callback and the
  // scroll listener) are registered inside that same effect, so they can never
  // observe the placeholder 0.
  const mountedAt = useRef(0);

  useEffect(() => {
    mountedAt.current = Date.now();

    // ── scrollBehavior override ──────────────────────────────────────
    // Must live here (not module-level) to avoid SSR/hydration mismatch.
    // Disabling smooth scroll for 2 seconds means any scroll during the
    // hydration window — ours, Next.js's, or the browser's — is instant
    // and invisible. Restored once Next.js has settled.
    if (window.location.hash) {
      document.documentElement.style.scrollBehavior = "auto";
      setTimeout(() => {
        document.documentElement.style.scrollBehavior = "";
      }, 2000);
    }

    // ── Intersection Observer ────────────────────────────────────────
    const observer = new IntersectionObserver(
      (entries) => {
        // 500ms blackout: ignore IO callbacks during initial hydration shifts.
        if (Date.now() - mountedAt.current < 500) return;

        for (const entry of entries) {
          if (entry.isIntersecting) {
            visible.current.add(entry.target.id);
          } else {
            visible.current.delete(entry.target.id);
          }
        }
        // Pick the topmost visible section (document order = array order)
        for (const id of SECTION_IDS) {
          if (visible.current.has(id)) {
            setActiveId(id);
            history.replaceState(null, "", `#${id}`);
            break;
          }
        }
      },
      { rootMargin: "-20% 0px -40% 0px", threshold: 0 }
    );

    for (const id of SECTION_IDS) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    // ── Scroll listener: top reset + bottom fallback ─────────────────
    const handleScroll = () => {
      if (window.scrollY < 50) {
        // COMPOUNDING BUG FIX: if the page loaded with a hash, don't strip it
        // for the first 2 seconds. Any scrollY=0 during this window is a
        // programmatic hydration scroll, not the user at the top of the page.
        if (window.location.hash && Date.now() - mountedAt.current < 2000) return;
        setActiveId("");
        history.replaceState(null, "", window.location.pathname);
        return;
      }
      // Bottom-of-page fallback
      if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 50) {
        setActiveId(LAST_SECTION);
        history.replaceState(null, "", `#${LAST_SECTION}`);
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return activeId;
}
