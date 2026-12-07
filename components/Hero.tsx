"use client";

import Image from "next/image";
import { useState } from "react";
import { HERO_CHIPS, SPEED_OPTIONS } from "@/lib/data";
import { fireConfetti } from "@/lib/confetti";
import { SITE } from "@/lib/site";
import {
  buildWhatsAppUrl,
  formatUkPostcode,
  isValidUkPostcode,
  POSTCODE_ERROR_MESSAGE,
} from "@/lib/whatsapp";
import { useQuoteSpeed } from "./QuoteContext";

export function Hero() {
  const { speed, setSpeed } = useQuoteSpeed();
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [fromBad, setFromBad] = useState(false);
  const [toBad, setToBad] = useState(false);
  const [error, setError] = useState("");
  const routeReady = isValidUkPostcode(from) && isValidUkPostcode(to);

  function handleFromChange(value: string) {
    setFrom(value);
    setFromBad(false);
    setError("");
  }

  function handleToChange(value: string) {
    setTo(value);
    setToBad(false);
    setError("");
  }

  function handleSubmit(originEl?: HTMLElement | null) {
    const okFrom = isValidUkPostcode(from);
    const okTo = isValidUkPostcode(to);
    setFromBad(!okFrom);
    setToBad(!okTo);

    if (!okFrom || !okTo) {
      setError(POSTCODE_ERROR_MESSAGE);
      return;
    }

    setError("");
    fireConfetti(originEl);
    const url = buildWhatsAppUrl(from, to, speed);
    window.open(url, "_blank", "noopener");
  }

  return (
    <div className="grid-paper-dark relative overflow-hidden border-b-[3px] border-[var(--red)] pt-14 pb-16 text-[var(--on-dark)] max-[720px]:pt-9 max-[720px]:pb-12">
      {/* Subtle brand watermark in hero background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-[42%] -translate-x-1/2 -translate-y-1/2 opacity-[0.07] select-none max-[820px]:left-1/2 max-[820px]:opacity-[0.06]"
      >
        <Image
          src="/logo-mark.png"
          alt=""
          width={540}
          height={288}
          className="h-auto w-[460px] max-w-none object-contain max-[640px]:w-[320px]"
        />
      </div>

      {/* Subtle architectural route & parcel schematic in background */}
      <svg
        data-hero-schematic
        viewBox="0 0 1200 420"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-35"
      >
        {/* Base dashed route */}
        <path
          d="M-40 340 L280 340 L360 260 L640 260"
          stroke="#e60012"
          strokeOpacity="0.4"
          strokeWidth="1.5"
          strokeDasharray="6 6"
        />
        {/* Active scroll-drawn solid red route */}
        <path
          data-hero-route
          d="M-40 340 L280 340 L360 260 L640 260"
          stroke="#e60012"
          strokeWidth="2.5"
        />
        {/* Collection & hub nodes */}
        <circle cx="280" cy="340" r="4.5" fill="#e60012" />
        <circle cx="280" cy="340" r="9" stroke="#e60012" strokeOpacity="0.35" strokeWidth="1.5" />
        <circle cx="360" cy="260" r="4.5" fill="#e60012" />
        <circle cx="640" cy="260" r="4" fill="#ffffff" fillOpacity="0.45" />

        {/* Secondary upper technical line */}
        <path
          data-hero-secondary-line
          d="M520 70 L820 70 L900 150 L1240 150"
          stroke="#ffffff"
          strokeOpacity="0.18"
          strokeWidth="1"
          strokeDasharray="4 6"
        />

        {/* Moving isometric parcel travelling along the route on scroll */}
        <g data-hero-parcel transform="translate(140, 340)">
          <g transform="translate(-14, -14)">
            <path d="M14 2 26 8.5v13L14 28 2 21.5v-13z" fill="#e60012" />
            <path d="M14 2 26 8.5 14 15 2 8.5z" fill="#fff" opacity=".32" />
            <path d="M14 15v13" stroke="#000" strokeOpacity=".3" strokeWidth="1.5" />
          </g>
        </g>
      </svg>

      <div className="relative mx-auto grid max-w-[1120px] grid-cols-[1.15fr_0.85fr] items-center gap-12 px-6 max-[820px]:grid-cols-1 max-[820px]:gap-8 max-[640px]:px-4">
        <div>
          <div className="hero-rise-1 mb-5 inline-flex items-center gap-2.5 border border-white/15 bg-[#1d1f22] px-3 py-1.5 text-[12px] font-semibold tracking-[0.8px] text-[#d6d8d6] uppercase">
            <span
              className="inline-block h-2 w-2 bg-[var(--red)]"
              aria-hidden="true"
            />
            London &amp; UK-wide • Fixed price before booking
          </div>

          <h1 className="hero-rise-1 font-[family-name:var(--head)] text-[clamp(48px,7vw,84px)] leading-[0.96] font-extrabold tracking-[0.2px] text-white">
            London’s courier
            <br />
            for{" "}
            <em className="italic text-[var(--red)]">
              the jobs that can’t wait.
            </em>
          </h1>

          <hr className="hero-rise-1 my-5 h-[3px] w-14 border-0 bg-[var(--red)]" />

          <p className="hero-rise-1 mt-0 mb-6 max-w-[460px] text-[17px] leading-relaxed text-[#cfd2d3]">
            Same-day and next-day delivery of parcels, documents and palletised
            freight across London and the whole of the UK.
          </p>

          <div className="hero-rise-1 flex flex-wrap gap-2.5 text-[13px] font-semibold">
            {HERO_CHIPS.map((chip) => (
              <span
                key={chip}
                className="inline-flex items-center gap-2 border border-white/15 bg-white/[0.04] px-3 py-1.5 text-[#eceeed]"
              >
                <span
                  className="inline-block h-[6px] w-[6px] bg-[var(--red)]"
                  aria-hidden="true"
                />
                {chip}
              </span>
            ))}
          </div>
        </div>

        <form
          id="heroQuote"
          noValidate
          onSubmit={(e) => {
            e.preventDefault();
            handleSubmit(e.currentTarget.querySelector<HTMLElement>("#hGo"));
          }}
          className="hero-rise-2 border border-[var(--ink)] border-t-[4px] border-t-[var(--red)] bg-[var(--card)] p-6 text-[var(--ink)] shadow-[8px_8px_0_var(--red)] max-[640px]:p-4 max-[640px]:shadow-[5px_5px_0_var(--red)]"
        >
          <div className="mb-3.5 flex items-center justify-between gap-3">
            <div>
              <span className="block text-[11px] font-bold tracking-[0.9px] text-[var(--red)] uppercase">
                Instant Dispatch Quote
              </span>
              <h3 className="mt-0.5 text-[26px]">Get your courier quote</h3>
            </div>
            <span className="flex shrink-0 items-center justify-center border border-black/15 bg-[#141414] px-2 py-1.5">
              <Image
                src="/logo-mark.png"
                alt=""
                width={48}
                height={26}
                className="h-6 w-auto object-contain"
              />
            </span>
          </div>

          <div
            className="relative mb-3.5 grid grid-cols-3 border border-[var(--ink)]"
            role="group"
            aria-label="Speed"
          >
            <span
              aria-hidden="true"
              style={{
                transform: `translateX(${SPEED_OPTIONS.indexOf(speed) * 100}%)`,
              }}
              className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-[var(--ink)] transition-transform duration-200 ease-out"
            />
            {SPEED_OPTIONS.map((option) => {
              const pressed = speed === option;
              return (
                <button
                  key={option}
                  type="button"
                  aria-pressed={pressed}
                  onClick={() => setSpeed(option)}
                  className={`relative z-10 cursor-pointer border-0 bg-transparent p-2.5 font-[family-name:var(--body)] text-[14px] font-semibold transition-colors duration-200 ${
                    pressed
                      ? "text-[var(--card)]"
                      : "text-[var(--ink)] hover:bg-[var(--ink)]/10"
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>

          <label className="mb-3 block">
            <span className="mb-1 block text-[12px] font-medium text-[var(--muted)]">
              Collect from (postcode)
            </span>
            <input
              id="hFrom"
              type="text"
              value={from}
              onChange={(e) => handleFromChange(e.target.value)}
              onBlur={() => from && setFrom(formatUkPostcode(from))}
              placeholder="e.g. E1 6AN"
              autoComplete="postal-code"
              className={`w-full rounded-none border border-[#b9bfc2] bg-[var(--card)] p-3 font-[family-name:var(--body)] text-[15px] text-[var(--ink)] transition-colors hover:border-[var(--ink)] ${
                fromBad ? "bad" : ""
              }`}
            />
          </label>

          <label className="mb-3 block">
            <span className="mb-1 block text-[12px] font-medium text-[var(--muted)]">
              Deliver to (postcode)
            </span>
            <input
              id="hTo"
              type="text"
              value={to}
              onChange={(e) => handleToChange(e.target.value)}
              onBlur={() => to && setTo(formatUkPostcode(to))}
              placeholder="e.g. SW1A 1AA"
              className={`w-full rounded-none border border-[#b9bfc2] bg-[var(--card)] p-3 font-[family-name:var(--body)] text-[15px] text-[var(--ink)] transition-colors hover:border-[var(--ink)] ${
                toBad ? "bad" : ""
              }`}
            />
          </label>

          {error ? (
            <p
              id="hErr"
              role="alert"
              className="m-0 mb-2 min-h-[16px] text-[12px] text-[var(--red)]"
            >
              {error}
            </p>
          ) : routeReady ? (
            <p
              id="hErr"
              className="m-0 mb-2 flex min-h-[16px] items-center gap-1.5 text-[12px] font-medium text-[#1fa855]"
            >
              <span
                className="inline-block h-1.5 w-1.5 rounded-full bg-[#1fa855]"
                aria-hidden="true"
              />
              Route ready: {formatUkPostcode(from)} → {formatUkPostcode(to)} •{" "}
              {speed} dispatch
            </p>
          ) : (
            <p
              id="hErr"
              role="alert"
              className="m-0 mb-2 min-h-[16px] text-[12px] text-[var(--red)]"
            />
          )}

          <button
            id="hGo"
            type="submit"
            className="w-full cursor-pointer border-0 bg-[var(--red)] p-3.5 font-[family-name:var(--body)] text-[15px] font-bold text-white transition-colors hover:bg-[#c40500]"
          >
            Get quote on WhatsApp
          </button>

          <div className="mt-4 border-t border-[var(--border)] pt-3">
            <p className="mt-0 mb-2 text-center text-[12px] text-[var(--muted)]">
              Prefer to speak to someone?
            </p>

            <div className="grid grid-cols-2 gap-2.5">
              <a
                href={SITE.phoneHref}
                onClick={(e) => fireConfetti(e.currentTarget)}
                className="border border-[#b9bfc2] p-2.5 text-center text-[14px] font-semibold no-underline transition-colors hover:border-[var(--ink)] hover:bg-[var(--ink)] hover:text-[var(--card)]"
              >
                Call us
              </a>
              <a
                href={SITE.whatsappHref}
                target="_blank"
                rel="noopener"
                onClick={(e) => fireConfetti(e.currentTarget)}
                className="border border-[#b9bfc2] p-2.5 text-center text-[14px] font-semibold no-underline transition-colors hover:border-[var(--ink)] hover:bg-[var(--ink)] hover:text-[var(--card)]"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
