"use client";

import { useRef, useState } from "react";
import { REVIEWS } from "@/lib/data";

const CHAMFER_CLIP =
  "polygon(0 0, calc(100% - 34px) 0, 100% 34px, 100% 100%, 0 100%)";

function getInitials(author: string): string {
  return author
    .split(" ")
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase() ?? "")
    .join("");
}

function getCircularOffset(index: number, active: number, total: number): number {
  let diff = index - active;
  if (diff > total / 2) diff -= total;
  if (diff < -total / 2) diff += total;
  return diff;
}

export function Reviews() {
  const [active, setActive] = useState(0);
  const touchStartX = useRef<number | null>(null);
  const total = REVIEWS.length;

  function prev() {
    setActive((i) => (i - 1 + total) % total);
  }

  function next() {
    setActive((i) => (i + 1) % total);
  }

  return (
    <section
      id="reviews"
      className="grid-paper overflow-hidden py-[72px] max-[720px]:py-12"
    >
      <div className="mx-auto max-w-[1120px] px-6 max-[640px]:px-4">
        <div>
          <h2 className="text-[clamp(34px,5vw,52px)]">
            Trusted by London businesses
          </h2>
          <hr className="my-3.5 h-[3px] w-14 border-0 bg-[var(--red)]" />
        </div>

        <div className="mb-8 flex items-baseline gap-3">
          <strong className="font-[family-name:var(--head)] text-[52px] font-extrabold text-[var(--red)]">
            5.0
          </strong>
          <span className="text-[14px] text-[var(--muted)]">
            Average rating from London businesses
          </span>
        </div>
      </div>

      {/* Staggered chamfered card carousel */}
      <div
        data-animate="reviews-fan"
        className="relative mx-auto flex h-[390px] w-full max-w-[1400px] items-center justify-center overflow-hidden px-4 select-none [--rev-step:235px] max-[640px]:h-[340px] max-[640px]:[--rev-step:180px] max-[400px]:[--rev-step:155px]"
        role="region"
        aria-label="Customer testimonials"
        onTouchStart={(e) => {
          touchStartX.current = e.touches[0]?.clientX ?? null;
        }}
        onTouchEnd={(e) => {
          if (touchStartX.current === null) return;
          const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
          const delta = endX - touchStartX.current;
          touchStartX.current = null;
          if (delta > 40) prev();
          if (delta < -40) next();
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") prev();
          if (e.key === "ArrowRight") next();
        }}
      >
        {REVIEWS.map((review, index) => {
          const offset = getCircularOffset(index, active, total);
          const isCenter = offset === 0;
          const isVisible = Math.abs(offset) <= 2;

          const translateY = isCenter ? -18 : Math.abs(offset) === 1 ? 14 : 6;
          const rotateDeg =
            offset === 0
              ? 0
              : offset === -1
                ? 3.5
                : offset === 1
                  ? -3.5
                  : offset < 0
                    ? -2.5
                    : 2.5;
          const zIndex = isCenter ? 30 : Math.abs(offset) === 1 ? 20 : 10;

          return (
            <button
              key={`${review.author}-${review.context}`}
              type="button"
              onClick={() => setActive(index)}
              aria-label={`Review by ${review.author}, ${review.context}`}
              aria-current={isCenter ? "true" : undefined}
              tabIndex={isVisible ? 0 : -1}
              style={{
                transform: `translateX(calc(var(--rev-step) * ${offset})) translateY(${translateY}px) rotate(${rotateDeg}deg)`,
                zIndex,
              }}
              className={`absolute w-[290px] cursor-pointer border-0 bg-transparent p-0 text-left transition-all duration-300 ease-out max-[640px]:w-[250px] max-[400px]:w-[232px] ${
                isVisible ? "opacity-100" : "pointer-events-none opacity-0"
              }`}
            >
              {/* Outer chamfered border wrapper */}
              <div
                style={{ clipPath: CHAMFER_CLIP }}
                className={`p-[2px] transition-shadow duration-300 ${
                  isCenter
                    ? "bg-[var(--ink)] shadow-[0_18px_36px_rgba(0,0,0,.22)]"
                    : "bg-[var(--ink)] shadow-[0_8px_20px_rgba(0,0,0,.08)]"
                }`}
              >
                {/* Inner chamfered card */}
                <article
                  style={{ clipPath: CHAMFER_CLIP }}
                  className={`flex min-h-[295px] flex-col justify-between p-6 transition-colors duration-300 max-[640px]:min-h-[265px] max-[640px]:p-5 ${
                    isCenter
                      ? "bg-[var(--red)] text-white"
                      : "bg-[var(--card)] text-[var(--ink)] hover:bg-[#ffffff]"
                  }`}
                >
                  <div>
                    <div className="mb-4 flex items-center justify-between pr-5">
                      <div
                        className={`flex h-10 w-10 items-center justify-center border font-[family-name:var(--head)] text-[16px] font-extrabold ${
                          isCenter
                            ? "border-white/70 bg-white/15 text-white shadow-[3px_3px_0_rgba(0,0,0,0.25)]"
                            : "border-[var(--ink)] bg-[var(--paper)] text-[var(--ink)] shadow-[3px_3px_0_var(--red)]"
                        }`}
                        aria-hidden="true"
                      >
                        {getInitials(review.author)}
                      </div>
                      <div
                        className={`text-[13px] tracking-[2px] ${
                          isCenter ? "text-white" : "text-[var(--red)]"
                        }`}
                        aria-label="5 out of 5 stars"
                      >
                        ★★★★★
                      </div>
                    </div>

                    <p
                      className={`m-0 text-[16px] leading-[1.45] font-medium max-[640px]:text-[15px] ${
                        isCenter ? "text-white" : "text-[var(--ink)]"
                      }`}
                    >
                      “{review.quote}”
                    </p>
                  </div>

                  <footer
                    className={`mt-5 pt-3 text-[13px] italic ${
                      isCenter
                        ? "border-t border-white/25 text-white/90"
                        : "border-t border-[var(--grid)] text-[var(--muted)]"
                    }`}
                  >
                    – {review.author}, {review.context}
                  </footer>
                </article>
              </div>
            </button>
          );
        })}
      </div>

      {/* Navigation arrows */}
      <div className="mt-4 flex items-center justify-center gap-3">
        <button
          type="button"
          onClick={prev}
          aria-label="Previous review"
          className="flex h-10 w-10 cursor-pointer items-center justify-center border border-[var(--ink)] bg-[var(--card)] text-[18px] text-[var(--ink)] transition-colors hover:bg-[var(--ink)] hover:text-[var(--card)]"
        >
          ←
        </button>
        <button
          type="button"
          onClick={next}
          aria-label="Next review"
          className="flex h-10 w-10 cursor-pointer items-center justify-center border border-[var(--ink)] bg-[var(--card)] text-[18px] text-[var(--ink)] transition-colors hover:bg-[var(--ink)] hover:text-[var(--card)]"
        >
          →
        </button>
      </div>
    </section>
  );
}
