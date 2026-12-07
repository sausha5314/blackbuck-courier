import { SITE } from "@/lib/site";

function StripItems({ hidden }: { hidden?: boolean }) {
  return (
    <div
      className="flex shrink-0 items-center gap-6 pr-6 whitespace-nowrap"
      aria-hidden={hidden}
    >
      <span>
        Call{" "}
        <a
          href={SITE.phoneHref}
          tabIndex={hidden ? -1 : undefined}
          className="font-bold underline decoration-[var(--red)]/50 underline-offset-2 hover:text-[var(--red)]"
        >
          {SITE.phoneDisplay}
        </a>{" "}
        or{" "}
        <a
          href={SITE.whatsappHref}
          target="_blank"
          rel="noopener"
          tabIndex={hidden ? -1 : undefined}
          className="font-bold underline decoration-[var(--red)]/50 underline-offset-2 hover:text-[var(--red)]"
        >
          WhatsApp
        </a>{" "}
        for an instant quote
      </span>
      <i className="not-italic text-[var(--red)]" aria-hidden="true">
        ■
      </i>
      <a
        href="#services"
        tabIndex={hidden ? -1 : undefined}
        className="no-underline hover:text-[var(--red)] hover:underline"
      >
        Same-day and next-day delivery across London and the UK
      </a>
      <i className="not-italic text-[var(--red)]" aria-hidden="true">
        ■
      </i>
      <a
        href="#quote"
        tabIndex={hidden ? -1 : undefined}
        className="no-underline hover:text-[var(--red)] hover:underline"
      >
        Fixed price quoted before every booking
      </a>
      <i className="not-italic text-[var(--red)]" aria-hidden="true">
        ■
      </i>
    </div>
  );
}

export function TopStrip() {
  return (
    <div className="ticker-wrap overflow-hidden bg-[#f3d9d6] py-1.5 text-[12px] font-semibold text-[#3a2a28]">
      <div className="ticker-track">
        <StripItems />
        <StripItems hidden />
      </div>
    </div>
  );
}
