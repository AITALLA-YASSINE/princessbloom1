"use client";

import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { useEffect, useState } from "react";
import { testimonials } from "@/lib/site-data";
import { CustomerReview } from "./customer-reviews";

const buttonClass = "grid size-10 shrink-0 place-items-center rounded-full border border-[#781735]/15 bg-white text-[#54192a] hover:bg-[#fbe6eb]";

export function CustomerReviewCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const count = testimonials.length;

  useEffect(() => {
    if (paused || hovered) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const interval = window.setInterval(() => {
      if (!reducedMotion.matches && !document.hidden) {
        setActiveIndex(index => (index + 1) % count);
      }
    }, 5500);
    return () => window.clearInterval(interval);
  }, [count, paused, hovered]);

  function move(direction: number) {
    setPaused(true);
    setActiveIndex(index => (index + direction + count) % count);
  }

  return (
    <section
      id="avis-clients"
      aria-labelledby="product-reviews-title"
      aria-roledescription="carrousel"
      className="mt-5 scroll-mt-24 rounded-[1.75rem] border border-[#781735]/10 bg-[#fbe6eb] p-4 sm:p-5"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <h2 id="product-reviews-title" className="mb-3 text-lg font-semibold text-[#54192a] sm:text-xl">Ce que disent nos clientes</h2>
      <div className="overflow-hidden" aria-live={paused ? "polite" : "off"}>
        <div className="flex transition-transform duration-500 ease-out motion-reduce:transition-none" style={{ transform: `translateX(-${activeIndex * 100}%)` }}>
          {testimonials.map((review, index) => (
            <div key={review.name} className="w-full shrink-0" inert={index !== activeIndex}>
              <CustomerReview review={review} />
            </div>
          ))}
        </div>
      </div>
      <div className="mt-3 flex items-center justify-between gap-2">
        <button type="button" className={buttonClass} aria-label="Avis précédent" onClick={() => move(-1)}><ChevronLeft aria-hidden="true" size={19} /></button>
        <button type="button" className={`${buttonClass} motion-reduce:hidden`} aria-label={paused ? "Reprendre le défilement" : "Mettre le défilement en pause"} onClick={() => setPaused(value => !value)}>
          {paused ? <Play aria-hidden="true" size={16} /> : <Pause aria-hidden="true" size={16} />}
        </button>
        <button type="button" className={buttonClass} aria-label="Avis suivant" onClick={() => move(1)}><ChevronRight aria-hidden="true" size={19} /></button>
      </div>
    </section>
  );
}
