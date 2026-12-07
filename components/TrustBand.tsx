import { TRUST_ITEMS } from "@/lib/data";

export function TrustBand() {
  return (
    <div className="bg-[var(--dark)] text-[var(--on-dark)]">
      <div className="mx-auto grid max-w-[1120px] grid-cols-4 gap-0 p-0 max-[820px]:grid-cols-2 max-[400px]:grid-cols-1">
        {TRUST_ITEMS.map((item) => (
          <div
            key={item.title}
            className="relative px-[22px] py-6 max-[720px]:px-4 max-[720px]:py-4"
          >
            <span
              data-trust-bar
              aria-hidden="true"
              className="absolute inset-y-0 left-0 w-[3px] origin-top bg-[var(--red)]"
            />
            <b className="mb-1 block font-[family-name:var(--head)] text-[22px] font-bold">
              {item.title}
            </b>
            <span className="text-[13px] text-[#b9bec1]">{item.subtitle}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
