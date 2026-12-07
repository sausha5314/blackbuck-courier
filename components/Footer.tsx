import Image from "next/image";
import { SITE } from "@/lib/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[var(--dark)] py-[30px] text-[13px] text-[#cfd2d3] max-[720px]:pb-24">
      <div className="mx-auto flex max-w-[1120px] flex-wrap justify-between gap-5 px-6 max-[640px]:px-4">
        <div className="flex items-center gap-4">
          <Image
            src="/logo.png"
            alt={`${SITE.businessName} logo`}
            width={88}
            height={67}
            className="h-14 w-auto shrink-0 object-contain"
          />
          <div>
            <b className="text-white">{SITE.legalName}</b>
            <br />
            Same-day and next-day delivery
            <br />
            London and the UK
          </div>
        </div>
        <div>
          Phone:{" "}
          <a className="text-[#ff6a64] hover:underline" href={SITE.phoneHref}>
            {SITE.phoneDisplay}
          </a>
          <br />
          WhatsApp:{" "}
          <a
            className="text-[#ff6a64] hover:underline"
            href={SITE.whatsappHref}
            target="_blank"
            rel="noopener"
          >
            Message us
          </a>
        </div>
        <div>
          © {year} {SITE.legalName}
        </div>
      </div>
    </footer>
  );
}
