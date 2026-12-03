import { testimonials } from "@/lib/site-data";
import { CustomerReview } from "./customer-reviews";

const reviewSequence = Array.from({ length: 30 }, (_, index) => testimonials[index % testimonials.length]);

export function CustomerReviewCarousel() {
  return (
    <section
      id="avis-clients"
      aria-labelledby="product-reviews-title"
      className="mt-5 scroll-mt-24 rounded-[1.75rem] border border-[#781735]/10 bg-[#fbe6eb] p-4 sm:p-5"
    >
      <h2 id="product-reviews-title" className="mb-3 text-lg font-semibold text-[#54192a] sm:text-xl">Ce que disent nos clientes</h2>
      <div className="overflow-clip">
        <div className="pb-review-track">
          {[false, true].map(duplicate => (
            <div key={String(duplicate)} className="pb-review-group" aria-hidden={duplicate || undefined}>
              {reviewSequence.map((review, index) => (
                <div key={index} className="pb-review-item" aria-hidden={index >= testimonials.length || undefined}>
                  <CustomerReview review={review} />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
