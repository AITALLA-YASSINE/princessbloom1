import { Star } from "lucide-react";
import { testimonials } from "@/lib/site-data";

export function CustomerReviews() {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {testimonials.map((review) => (
        <CustomerReview key={review.name} review={review} />
      ))}
    </div>
  );
}

export function CustomerReview({ review }: { review: (typeof testimonials)[number] }) {
  return (
    <article className="h-full rounded-[1.75rem] border border-[#493238]/10 bg-[#fffaf8] p-6">
      <div className="flex items-center gap-1">
        <span className="sr-only">{review.rating} sur 5</span>
        {Array.from({ length: review.rating }, (_, index) => (
          <span key={index} aria-hidden="true" className="inline-flex bg-[#007f60] p-0.5 text-white">
            <Star className="h-4 w-4 fill-current" />
          </span>
        ))}
      </div>
      <p className="mt-4 text-sm leading-7 text-[#493238]/75">« {review.quote} »</p>
      <div className="mt-6 border-t border-[#493238]/10 pt-4">
        <p className="font-semibold text-[#493238]">{review.name}</p>
        <p className="text-sm text-[#493238]/60">{review.title}</p>
      </div>
    </article>
  );
}
