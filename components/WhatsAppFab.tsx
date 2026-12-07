import { SITE } from "@/lib/site";

export function WhatsAppFab() {
  return (
    <a
      href={SITE.whatsappHref}
      target="_blank"
      rel="noopener"
      className="fixed right-4 bottom-[calc(16px+env(safe-area-inset-bottom,0px))] z-30 hidden rounded-full bg-[#1fa855] px-[18px] py-[13px] font-[family-name:var(--body)] text-[15px] font-bold text-white no-underline shadow-[0_6px_18px_rgba(0,0,0,.3)] max-[720px]:block"
    >
      WhatsApp us
    </a>
  );
}
