"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useScrollSpy } from "@/hooks/useScrollSpy";

const NAV_LINKS = [
  { label: "Projects", href: "#projects" },
  { label: "Skills",   href: "#skills" },
  { label: "Contact",  href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const activeId = useScrollSpy();

  // Navbar background on scroll
  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  // Hydration guard: snap to the hash element immediately on mount, then listen
  // for any scroll that moves us away and correct it once. Using a scroll event
  // instead of setInterval avoids continuous re-snapping that can cause its own
  // micro-flickers. scroll-behavior is already overridden to 'auto' at module
  // level in useScrollSpy, so all corrections here are visually instant.
  useEffect(() => {
    const hash = window.location.hash;
    if (!hash) return;
    const el = document.querySelector(hash);
    if (!el) return;

    el.scrollIntoView({ behavior: "instant" });

    const onUnwantedScroll = () => {
      if (window.scrollY < 200) el.scrollIntoView({ behavior: "instant" });
    };
    window.addEventListener("scroll", onUnwantedScroll, { passive: true });
    setTimeout(() => window.removeEventListener("scroll", onUnwantedScroll), 2000);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const id = href.replace("#", "");
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    closeMenu();
  };

  const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
    history.replaceState(null, "", "/");
    closeMenu();
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || menuOpen
          ? "border-b border-(--border-subtle) bg-(--bg-base)/80 backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">

        {/* Logo */}
        <Link
          href="/"
          onClick={handleLogoClick}
          className="font-mono text-sm font-semibold tracking-widest text-(--cyan) uppercase hover:opacity-75 transition-opacity"
        >
          &lt;Nir /&gt;
        </Link>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map(({ label, href }) => {
            const isActive = href === `#${activeId}`;
            return (
              <li key={href}>
                <a
                  href={href}
                  onClick={(e) => handleNavClick(e, href)}
                  className={`font-mono text-sm transition-colors duration-200 cursor-pointer ${
                    isActive
                      ? "text-(--cyan)"
                      : "text-(--text-muted) hover:text-(--cyan)"
                  }`}
                >
                  {label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Hamburger — mobile only */}
        <button
          onClick={() => setMenuOpen((o) => !o)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          className="md:hidden relative h-8 w-8 text-(--text-muted) hover:text-(--cyan) transition-colors"
        >
          <span
            className={`absolute left-1 right-1 h-px bg-current origin-center transition-all duration-300 ${
              menuOpen ? "top-1/2 rotate-45" : "top-2"
            }`}
          />
          <span
            className={`absolute left-1 right-1 h-px bg-current top-1/2 transition-opacity duration-200 ${
              menuOpen ? "opacity-0" : "opacity-100"
            }`}
          />
          <span
            className={`absolute left-1 right-1 h-px bg-current origin-center transition-all duration-300 ${
              menuOpen ? "top-1/2 -rotate-45" : "bottom-2"
            }`}
          />
        </button>
      </nav>

      {/* Mobile drawer */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          menuOpen ? "max-h-64 opacity-100" : "max-h-0 opacity-0"
        } border-b border-(--border-subtle) bg-(--bg-base)/95 backdrop-blur-xl`}
      >
        <ul className="flex flex-col px-4 py-3">
          {NAV_LINKS.map(({ label, href }) => {
            const isActive = href === `#${activeId}`;
            return (
              <li key={href}>
                <a
                  href={href}
                  onClick={(e) => handleNavClick(e, href)}
                  className={`block font-mono text-sm transition-colors duration-200 py-3 border-b border-(--border-subtle) last:border-0 cursor-pointer ${
                    isActive
                      ? "text-(--cyan)"
                      : "text-(--text-muted) hover:text-(--cyan)"
                  }`}
                >
                  {label}
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </header>
  );
}
