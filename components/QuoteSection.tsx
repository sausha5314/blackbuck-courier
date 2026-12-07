"use client";

import Image from "next/image";
import { useState } from "react";
import { LOAD_OPTIONS, SPEED_OPTIONS, type SpeedOption } from "@/lib/data";
import { fireConfetti } from "@/lib/confetti";
import { SITE } from "@/lib/site";
import {
  buildWhatsAppUrl,
  formatUkPostcode,
  isValidUkPostcode,
  POSTCODE_ERROR_MESSAGE,
} from "@/lib/whatsapp";
import { useQuoteSpeed } from "./QuoteContext";

export function QuoteSection() {
  const { speed, setSpeed } = useQuoteSpeed();
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [load, setLoad] = useState<string>(LOAD_OPTIONS[0]);
  const [notes, setNotes] = useState("");
  const [fromBad, setFromBad] = useState(false);
  const [toBad, setToBad] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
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
    const url = buildWhatsAppUrl(from, to, speed, load, notes);
    window.open(url, "_blank", "noopener");
  }

  async function handleCopyPhone() {
    try {
      await navigator.clipboard.writeText(SITE.phoneDisplay);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  }

  return (
    <section id="quote" className="grid-paper py-[72px] max-[720px]:py-12">
      <div className="mx-auto grid max-w-[1120px] grid-cols-2 items-center gap-14 px-6 max-[820px]:grid-cols-1 max-[820px]:gap-8 max-[640px]:px-4">
        <div>
          <div data-animate="quote-copy" className="m-0">
            <h2 className="text-[clamp(34px,5vw,52px)]">
              Get an instant quote
            </h2>
            <hr className="my-3.5 h-[3px] w-14 border-0 bg-[var(--red)]" />
            <p className="mt-0 mb-[34px] max-w-[430px] text-[var(--muted)]">
              Enter your details and we’ll reply on WhatsApp with a price and
              pickup time. Prefer to talk? Call{" "}
              <a className="font-semibold hover:underline" href={SITE.phoneHref}>
                {SITE.phoneDisplay}
              </a>
              .{" "}
              <button
                type="button"
                onClick={handleCopyPhone}
                className="ml-1 inline cursor-pointer border border-[var(--border)] bg-[var(--card)] px-2 py-0.5 text-[12px] font-semibold text-[var(--ink)] transition-colors hover:border-[var(--ink)]"
              >
                {copied ? "Copied!" : "Copy"}
              </button>
            </p>
          </div>
          <div className="relative mt-5 flex items-center gap-4 max-[820px]:mt-2">
            <div
              data-animate="quote-cube"
              className="inline-block border border-[var(--ink)] bg-[#141414] px-5 py-4 shadow-[6px_6px_0_var(--red)]"
            >
              <Image
                src="/logo.png"
                alt={`${SITE.businessName} emblem`}
                width={180}
                height={137}
                className="h-auto w-[165px] object-contain max-[820px]:w-[130px]"
              />
            </div>
            <svg
              data-animate="quote-route"
              viewBox="0 0 180 40"
              fill="none"
              aria-hidden="true"
              className="h-10 w-[180px] origin-left max-[820px]:hidden"
            >
              <path
                d="M0 20 H164"
                stroke="var(--red)"
                strokeWidth="2"
                strokeDasharray="6 6"
              />
              <path
                d="m158 14 8 6-8 6"
                stroke="var(--red)"
                strokeWidth="2"
                strokeLinecap="square"
              />
            </svg>
          </div>
        </div>

        <form
          data-animate="quote-card"
          noValidate
          onSubmit={(e) => {
            e.preventDefault();
            handleSubmit(e.currentTarget.querySelector<HTMLElement>("#qGo"));
          }}
          className="border border-[var(--ink)] bg-[var(--card)] p-[22px] text-[var(--ink)] shadow-[6px_6px_0_var(--red)] max-[640px]:p-4 max-[640px]:shadow-[5px_5px_0_var(--red)]"
        >
          <label className="mb-3 block">
            <span className="mb-1 block text-[12px] text-[var(--muted)]">
              Collect from (postcode)
            </span>
            <input
              id="qFrom"
              type="text"
              value={from}
              onChange={(e) => handleFromChange(e.target.value)}
              onBlur={() => from && setFrom(formatUkPostcode(from))}
              placeholder="e.g. E1 6AN"
              className={`w-full rounded-none border border-[#b9bfc2] bg-[var(--card)] p-3 font-[family-name:var(--body)] text-[15px] text-[var(--ink)] transition-colors hover:border-[var(--ink)] ${
                fromBad ? "bad" : ""
              }`}
            />
          </label>

          <label className="mb-3 block">
            <span className="mb-1 block text-[12px] text-[var(--muted)]">
              Deliver to (postcode)
            </span>
            <input
              id="qTo"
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

          <div className="grid grid-cols-2 gap-3 max-[480px]:grid-cols-1">
            <label className="mb-3 block">
              <span className="mb-1 block text-[12px] text-[var(--muted)]">
                Speed
              </span>
              <select
                id="qSpeed"
                value={speed}
                onChange={(e) => setSpeed(e.target.value as SpeedOption)}
                className="w-full rounded-none border border-[#b9bfc2] bg-[var(--card)] p-3 font-[family-name:var(--body)] text-[15px] text-[var(--ink)] transition-colors hover:border-[var(--ink)]"
              >
                {SPEED_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </label>

            <label className="mb-3 block">
              <span className="mb-1 block text-[12px] text-[var(--muted)]">
                Load
              </span>
              <select
                id="qLoad"
                value={load}
                onChange={(e) => setLoad(e.target.value)}
                className="w-full rounded-none border border-[#b9bfc2] bg-[var(--card)] p-3 font-[family-name:var(--body)] text-[15px] text-[var(--ink)] transition-colors hover:border-[var(--ink)]"
              >
                {LOAD_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <label className="mb-3 block">
            <span className="mb-1 block text-[12px] text-[var(--muted)]">
              Notes (optional)
            </span>
            <textarea
              id="qNotes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Size, weight, access instructions, pickup time"
              className="min-h-[64px] w-full resize-y rounded-none border border-[#b9bfc2] bg-[var(--card)] p-3 font-[family-name:var(--body)] text-[15px] text-[var(--ink)] transition-colors hover:border-[var(--ink)]"
            />
          </label>

          {error ? (
            <p
              id="qErr"
              role="alert"
              className="m-0 mb-2 min-h-[16px] text-[12px] text-[var(--red)]"
            >
              {error}
            </p>
          ) : routeReady ? (
            <p
              id="qErr"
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
              id="qErr"
              role="alert"
              className="m-0 mb-2 min-h-[16px] text-[12px] text-[var(--red)]"
            />
          )}

          <button
            id="qGo"
            type="submit"
            className="w-full cursor-pointer border-0 bg-[var(--ink)] p-3.5 font-[family-name:var(--body)] text-[15px] font-bold text-[var(--card)] transition-colors hover:bg-[var(--red)] hover:text-white"
          >
            Send on WhatsApp
          </button>

          <p className="mt-3 mb-0 text-left text-[12px] text-[var(--muted)]">
            Opens WhatsApp with your details filled in.
          </p>
        </form>
      </div>
    </section>
  );
}
