"use client";

import { useState } from "react";
import { FAQS } from "@/lib/data";

export function Faq() {
  const [openItems, setOpenItems] = useState<Record<number, boolean>>(() => {
    const initial: Record<number, boolean> = {};
    FAQS.forEach((faq, index) => {
      if (faq.defaultOpen) {
        initial[index] = true;
      }
    });
    return initial;
  });

  function toggleItem(index: number) {
    setOpenItems((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  }

  return (
    <section
      id="faq"
      className="bg-[linear-gradient(180deg,#1f2124,#141517)] py-[72px] text-[var(--on-dark)] max-[720px]:py-12"
    >
      <div className="mx-auto max-w-[1120px] px-6 max-[640px]:px-4">
        <div>
          <h2 className="text-[clamp(34px,5vw,52px)]">Common questions</h2>
          <hr className="my-3.5 h-[3px] w-14 border-0 bg-[var(--red)]" />
        </div>

        <div className="max-w-[700px]">
          {FAQS.map((faq, index) => {
            const isOpen = Boolean(openItems[index]);
            const panelId = `faq-panel-${index}`;
            return (
              <div
                key={faq.question}
                data-animate="faq"
                className="faq-item"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleItem(index)}
                  className={`flex w-full cursor-pointer items-center justify-between gap-4 border-0 bg-transparent py-[18px] text-left font-[family-name:var(--body)] text-[20px] font-bold transition-colors max-[640px]:text-[17px] ${
                    isOpen ? "text-[#ff3a33]" : "text-[var(--on-dark)] hover:text-[#ff8a85]"
                  }`}
                >
                  <span>{faq.question}</span>
                  <span
                    aria-hidden="true"
                    className="text-[24px] leading-none text-[var(--red)]"
                  >
                    {isOpen ? "–" : "+"}
                  </span>
                </button>
                <div
                  id={panelId}
                  className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="mt-0 mb-[18px] text-[#d6d8d6]">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
