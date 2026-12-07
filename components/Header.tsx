"use client";

import { useEffect, useState } from "react";
import { NAV_ITEMS } from "@/lib/data";
import { SITE } from "@/lib/site";
import { CubeIcon } from "./CubeIcon";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>("");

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

  return (
    <header className="sticky top-[env(safe-area-inset-top,0px)] z-20 bg-[var(--dark2)] text-[var(--on-dark)]">
      <div className="mx-auto flex h-[60px] max-w-[1120px] items-center justify-between px-6">
        <a
          className="flex items-center gap-2.5 font-[family-name:var(--head)] text-[24px] font-extrabold no-underline"
          href="#top"
        >
          <CubeIcon className="h-[30px] w-[30px] text-[var(--red)]" />
          {SITE.businessName}
        </a>

        <button
          id="burger"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="menu"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="hidden cursor-pointer border border-[#5a5e61] bg-transparent px-3 py-2 font-[family-name:var(--body)] text-[14px] font-semibold text-white max-[720px]:block"
        >
          {menuOpen ? "Close" : "Menu"}
        </button>

        <nav
          id="menu"
          aria-label="Primary"
          className={`flex items-center gap-[22px] text-[14px] font-medium ${
            menuOpen
              ? "max-[720px]:absolute max-[720px]:inset-x-0 max-[720px]:top-full max-[720px]:flex max-[720px]:flex-col max-[720px]:items-stretch max-[720px]:gap-0 max-[720px]:bg-[var(--dark2)] max-[720px]:px-6 max-[720px]:pt-1.5 max-[720px]:pb-5"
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
                  onClick={() => setMenuOpen(false)}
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
                className={`no-underline hover:text-[#ff8a85] ${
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
        </nav>
      </div>
    </header>
  );
}
