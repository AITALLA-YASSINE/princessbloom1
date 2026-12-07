import { testimonials } from "@/lib/site-data";
import { CustomerReview } from "./customer-reviews";

export function CustomerReviewCarousel() {
  return (
    <section
      id="avis-clients"
      aria-labelledby="product-reviews-title"
      className="mt-5 scroll-mt-24 rounded-[1.75rem] border border-[#781735]/10 bg-[#fbe6eb] p-4 sm:p-5"
    >
      <h2 id="product-reviews-title" className="mb-3 text-lg font-semibold text-[#54192a] sm:text-xl">Ce que disent nos clientes</h2>
      <ul className="pb-review-track" tabIndex={0} aria-labelledby="product-reviews-title">
        {testimonials.map(review => (
          <li key={review.name} className="pb-review-item">
            <CustomerReview review={review} />
          </li>
        ))}
      </ul>
    </section>
  );
}
