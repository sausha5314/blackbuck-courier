"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { NAV_ITEMS } from "@/lib/data";
import { fireConfetti } from "@/lib/confetti";
import { SITE } from "@/lib/site";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>("");
  const [isDark, setIsDark] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("blackbuck-theme");
      if (saved === "dark") {
        setIsDark(true);
        document.documentElement.setAttribute("data-theme", "dark");
      }
    } catch {
      // localStorage unavailable
    }
  }, []);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") {
      return;
    }

    const sectionIds = NAV_ITEMS.map((item) => item.href.slice(1));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );

    sectionIds.forEach((id) => {
      const element = document.getElementById(id);
      if (element) {
        observer.observe(element);
      }
    });

    return () => {
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setMenuOpen(false);
      }
    }

    function handleClickOutside(e: MouseEvent) {
      if (
        headerRef.current &&
        !headerRef.current.contains(e.target as Node)
      ) {
        setMenuOpen(false);
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [menuOpen]);

  function toggleTheme() {
    const nextDark = !isDark;
    setIsDark(nextDark);
    if (nextDark) {
      document.documentElement.setAttribute("data-theme", "dark");
    } else {
      document.documentElement.removeAttribute("data-theme");
    }
    try {
      localStorage.setItem("blackbuck-theme", nextDark ? "dark" : "light");
    } catch {
      // localStorage unavailable
    }
  }

  return (
    <header
      ref={headerRef}
      className="sticky top-[env(safe-area-inset-top,0px)] z-20 bg-[var(--dark2)] text-[var(--on-dark)]"
    >
      <div className="mx-auto flex h-[60px] max-w-[1120px] items-center justify-between px-6">
        <a
          className="flex items-center gap-2.5 font-[family-name:var(--head)] text-[24px] font-extrabold no-underline max-[400px]:gap-2 max-[400px]:text-[20px]"
          href="#top"
        >
          <Image
            src="/logo-mark.png"
            alt={`${SITE.businessName} logo`}
            width={75}
            height={40}
            priority
            className="h-10 w-auto shrink-0 object-contain max-[400px]:h-8"
          />
          {SITE.businessName}
        </a>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            aria-pressed={isDark}
            title={isDark ? "Light mode" : "Dark mode"}
            className="hidden max-[720px]:flex h-9 w-9 cursor-pointer items-center justify-center border border-[#5a5e61] bg-transparent text-white transition-colors hover:border-white"
          >
            {isDark ? "☀" : "☾"}
          </button>

          <button
            id="burger"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="hidden h-9 w-9 cursor-pointer items-center justify-center border border-[#5a5e61] bg-transparent text-white transition-colors hover:border-white max-[720px]:flex"
          >
            {menuOpen ? (
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="square"
                aria-hidden="true"
              >
                <path d="M6 6l12 12M18 6 6 18" />
              </svg>
            ) : (
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="square"
                aria-hidden="true"
              >
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            )}
          </button>
        </div>

        <nav
          id="menu"
          aria-label="Primary"
          className={`flex items-center gap-[22px] text-[14px] font-medium ${
            menuOpen
              ? "max-[720px]:absolute max-[720px]:inset-x-0 max-[720px]:top-full max-[720px]:flex max-[720px]:flex-col max-[720px]:items-stretch max-[720px]:gap-0 max-[720px]:bg-[var(--dark2)] max-[720px]:px-6 max-[720px]:pt-1.5 max-[720px]:pb-5 max-[720px]:shadow-lg"
              : "max-[720px]:hidden"
          }`}
        >
          {NAV_ITEMS.map((item) => {
            const id = item.href.slice(1);
            const isActive = !item.isCta && activeId === id;

            if (item.isCta) {
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => {
                    setMenuOpen(false);
                    fireConfetti(e.currentTarget);
                  }}
                  className="rounded-[2px] bg-white px-4 py-[9px] font-semibold text-[var(--dark)] no-underline transition-colors hover:bg-[var(--red)] hover:text-white max-[720px]:mt-[14px] max-[720px]:text-center"
                >
                  {item.label}
                </a>
              );
            }

            return (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className={`no-underline transition-colors hover:text-[#ff8a85] ${
                  isActive ? "act text-[#ff8a85]" : ""
                } ${
                  menuOpen
                    ? "max-[720px]:block max-[720px]:border-b max-[720px]:border-[#3a3d40] max-[720px]:py-[14px]"
                    : "max-[720px]:hidden"
                }`}
              >
                {item.label}
              </a>
            );
          })}

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            aria-pressed={isDark}
            title={isDark ? "Light mode" : "Dark mode"}
            className="flex h-8 w-8 cursor-pointer items-center justify-center border border-[#5a5e61] bg-transparent text-[13px] text-white transition-colors hover:border-white max-[720px]:hidden"
          >
            {isDark ? "☀" : "☾"}
          </button>
        </nav>
      </div>
    </header>
  );
}
