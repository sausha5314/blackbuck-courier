"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface Dimensions {
  width: number;
  height: number;
}

export function ScrollRoadPath() {
  const containerRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const progressRef = useRef<SVGPathElement>(null);
  const parcelRef = useRef<SVGGElement>(null);
  const destBadgeRef = useRef<SVGGElement>(null);
  const [dims, setDims] = useState<Dimensions>({ width: 0, height: 0 });
  const [arrived, setArrived] = useState(false);

  useEffect(() => {
    const parent = containerRef.current?.parentElement;
    if (!parent) return;

    const update = () => {
      setDims({
        width: parent.clientWidth,
        height: parent.scrollHeight,
      });
    };

    update();
    const ro = new ResizeObserver(update);
    ro.observe(parent);
    window.addEventListener("resize", update);

    return () => {
      ro.disconnect();
      window.removeEventListener("resize", update);
    };
  }, []);

  const hasSize = dims.width >= 1220 && dims.height > 400;
  const gutterX = Math.min(dims.width - 34, (dims.width + 1120) / 2 + 84);
  const bendIn = gutterX - 16;
  const bendOut = Math.min(dims.width - 18, gutterX + 16);

  const yStart = 120;
  const y1 = Math.round(dims.height * 0.18);
  const y2 = Math.round(dims.height * 0.36);
  const y3 = Math.round(dims.height * 0.54);
  const y4 = Math.round(dims.height * 0.72);
  const y5 = Math.round(dims.height * 0.85);
  const yEnd = Math.max(y5 + 70, dims.height - 210);

  const roadD = hasSize
    ? [
        `M ${gutterX} ${yStart}`,
        `L ${gutterX} ${y1 - 40}`,
        `C ${gutterX} ${y1}, ${bendOut} ${y1}, ${bendOut} ${y1 + 40}`,
        `L ${bendOut} ${y2 - 40}`,
        `C ${bendOut} ${y2}, ${bendIn} ${y2}, ${bendIn} ${y2 + 40}`,
        `L ${bendIn} ${y3 - 40}`,
        `C ${bendIn} ${y3}, ${bendOut} ${y3}, ${bendOut} ${y3 + 40}`,
        `L ${bendOut} ${y4 - 40}`,
        `C ${bendOut} ${y4}, ${gutterX} ${y4}, ${gutterX} ${y4 + 40}`,
        `L ${gutterX} ${y5 - 40}`,
        `C ${gutterX} ${y5}, ${bendIn} ${y5}, ${bendIn} ${y5 + 40}`,
        `L ${bendIn} ${yEnd}`,
      ].join(" ")
    : "";

  const waypoints = hasSize
    ? [
        { x: gutterX, y: yStart },
        { x: bendOut, y: y1 + 40 },
        { x: bendIn, y: y2 + 40 },
        { x: bendOut, y: y3 + 40 },
        { x: gutterX, y: y4 + 40 },
      ]
    : [];

  useEffect(() => {
    if (!hasSize) return;
    if (
      typeof window === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const path = pathRef.current;
    const progress = progressRef.current;
    const parcel = parcelRef.current;
    const parent = containerRef.current?.parentElement;
    if (!path || !progress || !parcel || !parent) return;

    gsap.registerPlugin(ScrollTrigger);

    const totalLen = path.getTotalLength();
    progress.style.strokeDasharray = `${totalLen}`;
    progress.style.strokeDashoffset = `${totalLen}`;

    const startPt = path.getPointAtLength(0);
    parcel.setAttribute("transform", `translate(${startPt.x}, ${startPt.y})`);

    const ctx = gsap.context(() => {
      const state = { t: 0 };
      gsap.to(state, {
        t: 1,
        ease: "none",
        scrollTrigger: {
          trigger: parent,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.6,
        },
        onUpdate: () => {
          const len = Math.max(0, Math.min(totalLen, totalLen * state.t));
          progress.style.strokeDashoffset = `${totalLen - len}`;

          const pt = path.getPointAtLength(len);
          parcel.setAttribute("transform", `translate(${pt.x}, ${pt.y})`);

          setArrived(state.t >= 0.94);
        },
      });
    });

    return () => {
      ctx.revert();
    };
  }, [hasSize, roadD]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[5] hidden overflow-hidden min-[1220px]:block"
    >
      {hasSize && (
        <svg
          width={dims.width}
          height={dims.height}
          viewBox={`0 0 ${dims.width} ${dims.height}`}
          fill="none"
          className="block h-full w-full"
        >
          {/* Outer asphalt road casing */}
          <path
            ref={pathRef}
            d={roadD}
            stroke="rgba(120, 126, 130, 0.22)"
            strokeWidth="12"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Road dotted centre line */}
          <path
            d={roadD}
            stroke="rgba(140, 146, 150, 0.55)"
            strokeWidth="2"
            strokeDasharray="7 8"
            strokeLinecap="round"
          />

          {/* Active red route progress */}
          <path
            ref={progressRef}
            d={roadD}
            stroke="#e60012"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Section waypoint nodes */}
          {waypoints.map((wp, idx) => (
            <g key={idx} transform={`translate(${wp.x}, ${wp.y})`}>
              <circle
                r="7"
                fill="#141414"
                stroke="#e60012"
                strokeWidth="2"
              />
              <circle r="2.5" fill="#e60012" />
            </g>
          ))}

          {/* Final destination marker + Delivered badge */}
          <g ref={destBadgeRef} transform={`translate(${bendIn}, ${yEnd})`}>
            <circle
              r={arrived ? "16" : "10"}
              fill={arrived ? "#1fa855" : "#e60012"}
              fillOpacity={arrived ? "0.22" : "0.14"}
              className="transition-all duration-300"
            />
            <circle
              r="9"
              fill={arrived ? "#1fa855" : "#141414"}
              stroke={arrived ? "#ffffff" : "#e60012"}
              strokeWidth="2"
              className="transition-colors duration-300"
            />
            {arrived ? (
              <path
                d="m-4 0 2.8 2.8L4.2-2.6"
                stroke="#ffffff"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            ) : (
              <circle r="3" fill="#e60012" />
            )}

            {/* Delivered pill */}
            <g
              transform="translate(-118, -14)"
              style={{
                opacity: arrived ? 1 : 0,
                transform: arrived
                  ? "translate(-118px, -14px) scale(1)"
                  : "translate(-108px, -14px) scale(0.92)",
                transition: "opacity 250ms ease, transform 250ms ease",
              }}
            >
              <rect
                width="100"
                height="28"
                rx="2"
                fill="#141414"
                stroke="#1fa855"
                strokeWidth="1.5"
              />
              <circle cx="14" cy="14" r="6" fill="#1fa855" />
              <path
                d="m11 14 2 2 4-4"
                stroke="#ffffff"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <text
                x="26"
                y="18"
                fill="#ffffff"
                fontSize="11"
                fontWeight="700"
                fontFamily="system-ui, sans-serif"
                letterSpacing="0.7"
              >
                DELIVERED
              </text>
            </g>
          </g>

          {/* Moving isometric courier parcel along the road */}
          <g ref={parcelRef} transform={`translate(${gutterX}, ${yStart})`}>
            <circle r="15" fill="#e60012" fillOpacity="0.18" />
            <g transform="translate(-11, -11)">
              <path d="M11 1 21 6.5v11L11 23 1 17.5v-11z" fill="#e60012" />
              <path d="M11 1 21 6.5 11 12 1 6.5z" fill="#fff" opacity=".32" />
              <path
                d="M11 12v11"
                stroke="#000"
                strokeOpacity=".3"
                strokeWidth="1.5"
              />
            </g>
          </g>
        </svg>
      )}
    </div>
  );
}
