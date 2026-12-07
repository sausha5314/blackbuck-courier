import { STEPS } from "@/lib/data";

export function HowItWorks() {
  return (
    <section
      id="how"
      className="bg-[linear-gradient(180deg,#1f2124,#141517)] py-[72px] text-[var(--on-dark)] max-[720px]:py-12"
    >
      <div className="mx-auto max-w-[1120px] px-6 max-[640px]:px-4">
        <div>
          <h2 className="text-[clamp(34px,5vw,52px)]">How it works</h2>
          <hr className="my-3.5 h-[3px] w-14 border-0 bg-[var(--red)]" />
          <p className="mt-0 mb-[34px] max-w-[430px] text-[#aeb3b6]">
            No account needed for a one-off job.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-7 max-[820px]:grid-cols-1">
          {STEPS.map((step) => (
            <div key={step.badge} data-animate="step">
              <span
                data-step-line
                aria-hidden="true"
                className="mb-4 block h-[3px] w-full origin-left bg-[var(--red)]"
              />
              <b className="mb-3.5 inline-block bg-[var(--red)] px-[9px] py-[3px] font-[family-name:var(--head)] text-[14px] font-bold tracking-[0.5px]">
                {step.badge}
              </b>
              <h3 className="mb-2 text-[28px]">{step.title}</h3>
              <p className="m-0 text-[14px] text-[#cfd2d3]">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
