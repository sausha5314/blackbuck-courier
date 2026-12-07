import { FAQS } from "@/lib/data";

export function Faq() {
  return (
    <section
      id="faq"
      className="bg-[linear-gradient(180deg,#1f2124,#141517)] py-[72px] text-[var(--on-dark)]"
    >
      <div className="mx-auto max-w-[1120px] px-6">
        <div>
          <h2 className="text-[clamp(34px,5vw,52px)]">Common questions</h2>
          <hr className="my-3.5 h-[3px] w-14 border-0 bg-[var(--red)]" />
        </div>

        <div className="max-w-[700px]">
          {FAQS.map((faq) => (
            <details
              key={faq.question}
              open={faq.defaultOpen}
              className="faq-item"
            >
              <summary className="faq-summary">{faq.question}</summary>
              <p className="mt-0 mb-[18px] text-[#d6d8d6]">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
