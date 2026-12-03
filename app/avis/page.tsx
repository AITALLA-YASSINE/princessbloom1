import { CustomerReviews } from "@/components/customer-reviews";

export default function ReviewsPage() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-10 text-center">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-[#b77b8c]">Avis clients</p>
        <h1 className="mt-4 text-4xl font-semibold text-[#493238]">Avis sur la ceinture Princess Bloom</h1>
      </div>

      <CustomerReviews />
    </main>
  );
}
