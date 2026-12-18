import { Quote, Star } from 'lucide-react';
import { siteConfig } from '@/data/siteConfig';

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="border-t border-slate-200 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.16em] text-amber-700">
              <Quote className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Trader Perspectives</span>
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-slate-900 sm:text-3xl">
              What Indian MCX Traders Value Most
            </h2>
          </div>
          <span className="text-xs font-medium text-slate-500">
            Illustrative client review placeholders
          </span>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {siteConfig.testimonials.map((review) => (
            <article
              key={review.id}
              className="a11y-border flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#f8fafc] p-6 shadow-card"
            >
              <div>
                <div
                  className="flex items-center gap-1 text-amber-500"
                  aria-label={`${review.rating} out of 5 stars`}
                >
                  {Array.from({ length: review.rating }).map((_, idx) => (
                    <Star
                      key={idx}
                      className="h-4 w-4 fill-amber-500 text-amber-500"
                      aria-hidden="true"
                    />
                  ))}
                </div>

                <blockquote className="mt-4 text-sm leading-relaxed text-slate-700">
                  &ldquo;{review.quote}&rdquo;
                </blockquote>
              </div>

              <div className="mt-6 border-t border-slate-200/80 pt-4">
                <p className="font-display text-sm font-bold text-slate-900">
                  {review.name}
                </p>
                <p className="text-xs text-slate-500">
                  {review.role} • {review.city}
                </p>
                <span className="mt-2 inline-block rounded-md bg-white px-2.5 py-1 text-[11px] font-semibold text-amber-800 ring-1 ring-slate-200">
                  {review.packageUsed}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
