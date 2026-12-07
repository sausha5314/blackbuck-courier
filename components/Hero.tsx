"use client";

import { useState } from "react";
import { HERO_CHIPS, SPEED_OPTIONS } from "@/lib/data";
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

  function handleSubmit() {
    const okFrom = isValidUkPostcode(from);
    const okTo = isValidUkPostcode(to);
    setFromBad(!okFrom);
    setToBad(!okTo);

    if (!okFrom || !okTo) {
      setError(POSTCODE_ERROR_MESSAGE);
      return;
    }

    setError("");
    const url = buildWhatsAppUrl(from, to, speed);
    window.open(url, "_blank", "noopener");
  }

  return (
    <div className="bg-[linear-gradient(180deg,#2b2e31,#17181a)] pt-16 pb-14 text-[var(--on-dark)]">
      <div className="mx-auto grid max-w-[1120px] grid-cols-[1.15fr_0.85fr] items-center gap-12 px-6 max-[820px]:grid-cols-1">
        <div>
          <h1 className="hero-rise-1 font-[family-name:var(--head)] text-[clamp(46px,7vw,84px)] leading-none font-extrabold tracking-[0.2px]">
            London’s courier
            <br />
            for <em className="italic text-[var(--red)]">the jobs that can’t wait.</em>
          </h1>
          <p className="my-[22px] max-w-[460px] text-[17px] text-[#d6d8d6]">
            Same-day and next-day delivery of parcels, documents and palletised
            freight across London and the whole of the UK.
          </p>
          <div className="flex flex-wrap gap-x-[18px] gap-y-2 text-[15px] font-semibold">
            {HERO_CHIPS.map((chip) => (
              <span
                key={chip}
                className="before:mr-2 before:inline-block before:h-[7px] before:w-[7px] before:bg-[var(--red)] before:align-middle before:content-['']"
              >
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
            handleSubmit();
          }}
          className="hero-rise-2 border border-[var(--ink)] bg-[var(--card)] p-[22px] text-[var(--ink)] shadow-[6px_6px_0_var(--red)]"
        >
          <h3 className="mb-3.5 text-[26px]">Get your courier quote</h3>
          <div
            className="relative mb-3 grid grid-cols-3 border border-[var(--ink)]"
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
            <span className="sr-only">Collect from</span>
            <input
              id="hFrom"
              type="text"
              value={from}
              onChange={(e) => handleFromChange(e.target.value)}
              onBlur={() => from && setFrom(formatUkPostcode(from))}
              placeholder="Collect from (postcode)"
              autoComplete="postal-code"
              className={`w-full rounded-none border border-[#b9bfc2] bg-[var(--card)] p-3 font-[family-name:var(--body)] text-[15px] text-[var(--ink)] transition-colors hover:border-[var(--ink)] ${
                fromBad ? "bad" : ""
              }`}
            />
          </label>

          <label className="mb-3 block">
            <span className="sr-only">Deliver to</span>
            <input
              id="hTo"
              type="text"
              value={to}
              onChange={(e) => handleToChange(e.target.value)}
              onBlur={() => to && setTo(formatUkPostcode(to))}
              placeholder="Deliver to (postcode)"
              className={`w-full rounded-none border border-[#b9bfc2] bg-[var(--card)] p-3 font-[family-name:var(--body)] text-[15px] text-[var(--ink)] transition-colors hover:border-[var(--ink)] ${
                toBad ? "bad" : ""
              }`}
            />
          </label>

          <p
            id="hErr"
            role="alert"
            className="m-0 mb-2 min-h-[16px] text-[12px] text-[var(--red)]"
          >
            {error}
          </p>

          <button
            id="hGo"
            type="submit"
            className="w-full cursor-pointer border-0 bg-[var(--red)] p-3.5 font-[family-name:var(--body)] text-[15px] font-bold text-white transition-colors hover:bg-[#c40500]"
          >
            Get quote on WhatsApp
          </button>

          <p className="mt-3 mb-2 text-center text-[12px] text-[var(--muted)]">
            Prefer to speak to someone?
          </p>

          <div className="grid grid-cols-2 gap-2.5">
            <a
              href={SITE.phoneHref}
              className="border border-[#b9bfc2] p-2.5 text-center text-[14px] font-semibold no-underline transition-colors hover:border-[var(--ink)] hover:bg-[var(--ink)] hover:text-[var(--card)]"
            >
              Call us
            </a>
            <a
              href={SITE.whatsappHref}
              target="_blank"
              rel="noopener"
              className="border border-[#b9bfc2] p-2.5 text-center text-[14px] font-semibold no-underline transition-colors hover:border-[var(--ink)] hover:bg-[var(--ink)] hover:text-[var(--card)]"
            >
              WhatsApp
            </a>
          </div>
        </form>
      </div>
    </div>
  );
}
