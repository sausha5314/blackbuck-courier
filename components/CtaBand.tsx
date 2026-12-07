"use client";

import { fireConfetti } from "@/lib/confetti";
import { SITE } from "@/lib/site";

export function CtaBand() {
  return (
    <div className="bg-[var(--red)] py-12 text-white max-[720px]:py-9">
      <div className="mx-auto flex max-w-[1120px] flex-wrap items-center justify-between gap-5 px-6 max-[640px]:px-4">
        <div data-animate="cta-content">
          <h2 className="text-[clamp(32px,5vw,48px)]">
            Got something to move today?
          </h2>
          <p className="mt-2 mb-0 text-[16px] text-white/90">
            Call or message us now. We’ll have a driver on the way.
          </p>
        </div>
        <div data-animate="cta-actions" className="flex flex-wrap gap-2.5">
          <a
            className="bg-[var(--dark)] px-5 py-[13px] font-bold text-white no-underline transition-colors hover:bg-black"
            href={SITE.phoneHref}
            onClick={(e) => fireConfetti(e.currentTarget)}
          >
            Call
          </a>
          <a
            className="border-2 border-white px-5 py-[13px] font-bold text-white no-underline transition-colors hover:bg-white hover:text-[var(--red)]"
            href={SITE.whatsappHref}
            target="_blank"
            rel="noopener"
            onClick={(e) => fireConfetti(e.currentTarget)}
          >
            WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}
