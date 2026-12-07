import { REVIEWS } from "@/lib/data";

export function Reviews() {
  return (
    <section id="reviews" className="grid-paper py-[72px]">
      <div className="mx-auto max-w-[1120px] px-6">
        <div>
          <h2 className="text-[clamp(34px,5vw,52px)]">
            Trusted by London businesses
          </h2>
          <hr className="my-3.5 h-[3px] w-14 border-0 bg-[var(--red)]" />
        </div>

        <div className="mb-[26px] flex items-baseline gap-3">
          <strong className="font-[family-name:var(--head)] text-[52px] font-extrabold text-[var(--red)]">
            5.0
          </strong>
          <span className="text-[14px] text-[var(--muted)]">
            Average rating from London businesses
          </span>
        </div>

        <div className="grid grid-cols-3 gap-[18px] max-[820px]:grid-cols-1">
          {REVIEWS.map((review, index) => (
            <article
              key={`${review.author}-${review.context}`}
              data-animate="review"
              className={`border-l-4 bg-[var(--card)] px-[22px] py-5 shadow-[0_2px_10px_rgba(0,0,0,.06)] ${
                index % 3 === 1
                  ? "border-l-[var(--ink)]"
                  : "border-l-[var(--red)]"
              }`}
            >
              <div
                className="text-[14px] tracking-[3px] text-[var(--red)]"
                aria-label="5 out of 5 stars"
              >
                ★★★★★
              </div>
              <p className="mt-2.5 mb-4 text-[15px]">{review.quote}</p>
              <footer className="border-t border-[var(--grid)] pt-2.5 text-[13px]">
                <b className="block">{review.author}</b>
                <span className="text-[var(--muted)]">{review.context}</span>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
