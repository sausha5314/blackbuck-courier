import { STATS } from "@/lib/data";
import { CubeIcon } from "./CubeIcon";

export function StatsBand() {
  return (
    <div className="grid-paper pt-14 pb-16 max-[720px]:pt-10 max-[720px]:pb-12">
      <div className="mx-auto max-w-[1120px] px-6 max-[640px]:px-4">
        <h2 className="text-[clamp(28px,4vw,40px)] text-[var(--muted)]">
          Flexibility, reliability and scale
          <br />
          <b className="text-[var(--ink)]">The answer is Blackbuck</b>
        </h2>
        <hr className="my-3.5 h-[3px] w-14 border-0 bg-[var(--red)]" />

        <div className="mt-8 grid grid-cols-5 items-start gap-4 max-[960px]:grid-cols-3 max-[640px]:grid-cols-2 max-[420px]:grid-cols-1">
          {STATS.map((stat, index) => (
            <div
              key={stat.label}
              data-animate="stat"
              className={`border border-[var(--border)] border-t-[3px] border-t-[var(--red)] bg-[var(--card)] p-5 shadow-[0_2px_10px_rgba(0,0,0,.05)] ${
                index % 2 === 1 ? "min-[961px]:mt-4" : ""
              }`}
            >
              <CubeIcon className="mb-3 h-8 w-8 text-[var(--red)]" />
              <strong
                data-stat-value={stat.value}
                className="block font-[family-name:var(--head)] text-[clamp(28px,3.2vw,40px)] leading-none font-extrabold text-[var(--ink)]"
              >
                {stat.value}
              </strong>
              <small className="mt-1.5 block text-[13px] text-[var(--muted)]">
                {stat.label}
              </small>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
