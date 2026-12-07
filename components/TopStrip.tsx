import { SITE } from "@/lib/site";

export function TopStrip() {
  return (
    <div className="bg-[#f3d9d6] text-[13px] font-semibold text-[#3a2a28]">
      <div className="mx-auto flex max-w-[1120px] flex-wrap justify-center gap-[22px] px-6 py-[7px]">
        <span>
          Call or WhatsApp {SITE.phoneDisplay} for an instant quote
        </span>
        <i className="not-italic text-[var(--red)]" aria-hidden="true">
          ■
        </i>
        <span>Same-day and next-day delivery across London and the UK</span>
        <i className="not-italic text-[var(--red)]" aria-hidden="true">
          ■
        </i>
        <span>Fixed price quoted before every booking</span>
      </div>
    </div>
  );
}
