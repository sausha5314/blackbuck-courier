"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function GsapAnimator() {
  useEffect(() => {
    if (
      typeof window === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const animateGroup = (selector: string, stagger = 0.08) => {
        const elements = gsap.utils.toArray<HTMLElement>(selector);
        if (elements.length === 0) return;

        gsap.from(elements, {
          opacity: 0,
          y: 18,
          duration: 0.55,
          ease: "power2.out",
          stagger,
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: elements[0],
            start: "top 86%",
            once: true,
          },
        });
      };

      animateGroup('[data-animate="stat"]', 0.07);
      animateGroup('[data-animate="service"]', 0.07);
      animateGroup('[data-animate="step"]', 0.1);
      animateGroup('[data-animate="review"]', 0.06);

      const divider = document.querySelector<HTMLElement>(
        '[data-animate="parcel-divider"]',
      );
      if (divider) {
        gsap.from(divider, {
          opacity: 0,
          y: 14,
          duration: 0.6,
          ease: "power2.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: divider,
            start: "top 90%",
            once: true,
          },
        });
      }

      const quoteCube = document.querySelector<HTMLElement>(
        '[data-animate="quote-cube"]',
      );
      if (quoteCube) {
        gsap.from(quoteCube, {
          opacity: 0,
          y: 16,
          duration: 0.6,
          ease: "power2.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: quoteCube,
            start: "top 88%",
            once: true,
          },
        });
      }
    });

    return () => {
      ctx.revert();
    };
  }, []);

  return null;
}
