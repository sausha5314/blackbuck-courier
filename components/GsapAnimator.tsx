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

      // Animated stat counters
      const statEls = gsap.utils.toArray<HTMLElement>("[data-stat-value]");
      statEls.forEach((el) => {
        const raw = el.dataset.statValue ?? "";
        const match = raw.match(/^([\d,]+)(.*)$/);
        if (!match) return;

        const target = Number(match[1].replace(/,/g, ""));
        const suffix = match[2] ?? "";
        const hasCommas = match[1].includes(",");
        const counter = { val: 0 };

        gsap.to(counter, {
          val: target,
          duration: 1.1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            once: true,
          },
          onUpdate: () => {
            const rounded = Math.round(counter.val);
            const formatted = hasCommas
              ? rounded.toLocaleString("en-GB")
              : String(rounded);
            el.textContent = `${formatted}${suffix}`;
          },
          onComplete: () => {
            el.textContent = raw;
          },
        });
      });

      // Trust band red left bars sweep
      const trustBars = gsap.utils.toArray<HTMLElement>("[data-trust-bar]");
      if (trustBars.length > 0) {
        gsap.from(trustBars, {
          scaleY: 0,
          duration: 0.35,
          stagger: 0.06,
          ease: "power2.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: trustBars[0],
            start: "top 90%",
            once: true,
          },
        });
      }

      // How it works red progress lines
      const stepLines = gsap.utils.toArray<HTMLElement>("[data-step-line]");
      if (stepLines.length > 0) {
        gsap.from(stepLines, {
          scaleX: 0,
          duration: 0.45,
          stagger: 0.16,
          ease: "power2.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: stepLines[0],
            start: "top 88%",
            once: true,
          },
        });
      }

      // Scroll-scrubbed delivery truck
      const divider = document.querySelector<HTMLElement>(
        '[data-animate="parcel-divider"]',
      );
      if (divider) {
        const truck = divider.querySelector<SVGGElement>("[data-truck]");
        const truckBody =
          divider.querySelector<SVGGElement>("[data-truck-body]");
        const wheels =
          divider.querySelectorAll<SVGGElement>("[data-wheel-spoke]");

        if (truck) {
          gsap.fromTo(
            truck,
            { x: -240 },
            {
              x: 260,
              ease: "none",
              scrollTrigger: {
                trigger: divider,
                start: "top 92%",
                end: "bottom 15%",
                scrub: 1.1,
              },
            },
          );
        }

        if (wheels.length > 0) {
          gsap.to(wheels, {
            rotation: 720,
            transformOrigin: "center center",
            ease: "none",
            scrollTrigger: {
              trigger: divider,
              start: "top 92%",
              end: "bottom 15%",
              scrub: 1.1,
            },
          });
        }

        if (truckBody) {
          gsap.to(truckBody, {
            y: -1.5,
            duration: 0.32,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
          });
        }
      }

      // Quote section isometric cube parallax
      const quoteCube = document.querySelector<HTMLElement>(
        '[data-animate="quote-cube"]',
      );
      if (quoteCube) {
        gsap.fromTo(
          quoteCube,
          { y: -16, rotation: -6 },
          {
            y: 14,
            rotation: 6,
            ease: "none",
            scrollTrigger: {
              trigger: quoteCube,
              start: "top 95%",
              end: "bottom 15%",
              scrub: 1.2,
            },
          },
        );
      }
    });

    return () => {
      ctx.revert();
    };
  }, []);

  return null;
}
