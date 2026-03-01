"use client";

import { useEffect, useRef, useState } from "react";

// Kill browser scroll restoration at module load time — the earliest possible
// moment on the client — so it cannot fight our custom hash-restore logic.
if (typeof window !== "undefined" && "scrollRestoration" in history) {
  history.scrollRestoration = "manual";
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
  const visible  = useRef<Set<string>>(new Set());
  const mountedAt = useRef(0);

  useEffect(() => {
    mountedAt.current = Date.now();

    // ── Intersection Observer ──────────────────────────────────────
    const observer = new IntersectionObserver(
      (entries) => {
        // Blackout period: ignore IO callbacks for the first 500ms after
        // mount. Next.js hydration can cause layout shifts that make the
        // observer fire spuriously and corrupt the active section / URL.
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

    // ── Scroll listener: top reset + bottom fallback ───────────────
    const handleScroll = () => {
      // Top-of-page reset: clear active state and strip the hash
      if (window.scrollY < 50) {
        setActiveId("");
        history.replaceState(null, "", window.location.pathname);
        return;
      }
      // Bottom-of-page fallback: IO can miss the last section when its
      // top has already scrolled past the observation band.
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
