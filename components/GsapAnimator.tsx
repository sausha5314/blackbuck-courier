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
      const animateGroupScrub = (selector: string) => {
        const elements = gsap.utils.toArray<HTMLElement>(selector);
        elements.forEach((el) => {
          gsap.fromTo(
            el,
            { opacity: 0.35, y: 24 },
            {
              opacity: 1,
              y: 0,
              ease: "none",
              scrollTrigger: {
                trigger: el,
                start: "top 95%",
                end: "top 68%",
                scrub: 0.75,
              },
            },
          );
        });
      };

      animateGroupScrub('[data-animate="stat"]');
      animateGroupScrub('[data-animate="service"]');
      animateGroupScrub('[data-animate="step"]');
      animateGroupScrub('[data-animate="review"]');

      // Hero scroll-driven route & moving isometric parcel
      const heroSchematic = document.querySelector<SVGSVGElement>(
        "[data-hero-schematic]",
      );
      if (heroSchematic) {
        const routePath =
          heroSchematic.querySelector<SVGPathElement>("[data-hero-route]");
        const heroParcel =
          heroSchematic.querySelector<SVGGElement>("[data-hero-parcel]");
        const secondaryLine = heroSchematic.querySelector<SVGPathElement>(
          "[data-hero-secondary-line]",
        );

        if (routePath && heroParcel) {
          const totalLen = routePath.getTotalLength();
          routePath.style.strokeDasharray = `${totalLen}`;
          routePath.style.strokeDashoffset = `${totalLen * 0.72}`;

          const startPt = routePath.getPointAtLength(totalLen * 0.28);
          heroParcel.setAttribute(
            "transform",
            `translate(${startPt.x}, ${startPt.y})`,
          );

          const progressObj = { t: 0.28 };
          gsap.to(progressObj, {
            t: 0.96,
            ease: "none",
            scrollTrigger: {
              trigger: heroSchematic.parentElement ?? heroSchematic,
              start: "top top",
              end: "bottom top",
              scrub: 0.8,
            },
            onUpdate: () => {
              const len = totalLen * progressObj.t;
              routePath.style.strokeDashoffset = `${totalLen - len}`;
              const pt = routePath.getPointAtLength(len);
              heroParcel.setAttribute(
                "transform",
                `translate(${pt.x}, ${pt.y})`,
              );
            },
          });
        }

        if (secondaryLine) {
          gsap.fromTo(
            secondaryLine,
            { x: 0 },
            {
              x: -60,
              ease: "none",
              scrollTrigger: {
                trigger: heroSchematic.parentElement ?? heroSchematic,
                start: "top top",
                end: "bottom top",
                scrub: 1,
              },
            },
          );
        }
      }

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

      // Trust band red left bars scrubbed on scroll
      const trustBars = gsap.utils.toArray<HTMLElement>("[data-trust-bar]");
      if (trustBars.length > 0) {
        gsap.fromTo(
          trustBars,
          { scaleY: 0.15 },
          {
            scaleY: 1,
            stagger: 0.08,
            ease: "none",
            scrollTrigger: {
              trigger: trustBars[0],
              start: "top 92%",
              end: "top 55%",
              scrub: 0.8,
            },
          },
        );
      }

      // How it works red progress lines scrubbed sequentially on scroll
      const stepLines = gsap.utils.toArray<HTMLElement>("[data-step-line]");
      if (stepLines.length > 0) {
        gsap.fromTo(
          stepLines,
          { scaleX: 0 },
          {
            scaleX: 1,
            stagger: 0.2,
            ease: "none",
            scrollTrigger: {
              trigger: stepLines[0],
              start: "top 88%",
              end: "top 40%",
              scrub: 0.9,
            },
          },
        );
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

      // Reviews fan-in scrubbed on scroll
      const reviewsFan = document.querySelector<HTMLElement>(
        '[data-animate="reviews-fan"]',
      );
      if (reviewsFan) {
        gsap.fromTo(
          reviewsFan,
          { y: 28, scale: 0.94 },
          {
            y: -10,
            scale: 1.01,
            ease: "none",
            scrollTrigger: {
              trigger: reviewsFan,
              start: "top 92%",
              end: "bottom 25%",
              scrub: 1,
            },
          },
        );
      }

      // FAQ staggered horizontal settle scrubbed on scroll
      const faqItems = gsap.utils.toArray<HTMLElement>('[data-animate="faq"]');
      if (faqItems.length > 0) {
        gsap.fromTo(
          faqItems,
          { x: -18 },
          {
            x: 0,
            stagger: 0.12,
            ease: "none",
            scrollTrigger: {
              trigger: faqItems[0],
              start: "top 90%",
              end: "bottom 55%",
              scrub: 0.9,
            },
          },
        );
      }

      // CTA band opposing glide scrubbed on scroll
      const ctaContent = document.querySelector<HTMLElement>(
        '[data-animate="cta-content"]',
      );
      const ctaActions = document.querySelector<HTMLElement>(
        '[data-animate="cta-actions"]',
      );
      if (ctaContent && ctaActions) {
        gsap.fromTo(
          ctaContent,
          { x: -24 },
          {
            x: 0,
            ease: "none",
            scrollTrigger: {
              trigger: ctaContent,
              start: "top 95%",
              end: "top 65%",
              scrub: 0.9,
            },
          },
        );
        gsap.fromTo(
          ctaActions,
          { x: 24 },
          {
            x: 0,
            ease: "none",
            scrollTrigger: {
              trigger: ctaContent,
              start: "top 95%",
              end: "top 65%",
              scrub: 0.9,
            },
          },
        );
      }

      // Quote section scrubbed copy, card, route arrow & isometric cube motion
      const quoteCopy = document.querySelector<HTMLElement>(
        '[data-animate="quote-copy"]',
      );
      const quoteCard = document.querySelector<HTMLElement>(
        '[data-animate="quote-card"]',
      );
      const quoteRoute = document.querySelector<SVGSVGElement>(
        '[data-animate="quote-route"]',
      );
      const quoteCube = document.querySelector<HTMLElement>(
        '[data-animate="quote-cube"]',
      );

      if (quoteCopy) {
        gsap.fromTo(
          quoteCopy,
          { x: -20 },
          {
            x: 0,
            ease: "none",
            scrollTrigger: {
              trigger: quoteCopy,
              start: "top 92%",
              end: "top 45%",
              scrub: 0.9,
            },
          },
        );
      }

      if (quoteCard) {
        gsap.fromTo(
          quoteCard,
          { y: 28 },
          {
            y: -10,
            ease: "none",
            scrollTrigger: {
              trigger: quoteCard,
              start: "top 95%",
              end: "bottom 25%",
              scrub: 1,
            },
          },
        );
      }

      if (quoteRoute) {
        gsap.fromTo(
          quoteRoute,
          { scaleX: 0.15, opacity: 0.3 },
          {
            scaleX: 1,
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: quoteRoute,
              start: "top 92%",
              end: "top 50%",
              scrub: 0.9,
            },
          },
        );
      }

      if (quoteCube) {
        gsap.fromTo(
          quoteCube,
          { x: -12, y: -18, rotation: -14, scale: 0.92 },
          {
            x: 28,
            y: 14,
            rotation: 14,
            scale: 1.06,
            ease: "none",
            scrollTrigger: {
              trigger: quoteCube,
              start: "top 95%",
              end: "bottom 20%",
              scrub: 1.1,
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
