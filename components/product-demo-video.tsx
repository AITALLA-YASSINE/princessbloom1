import Link from "next/link";
import { ArrowRight } from "lucide-react";

const videoUrl = "/videos/princess-bloom-demo.mp4";

export function ProductDemoVideo({ showProductLink = false }: { showProductLink?: boolean }) {
  return (
    <section
      className="grid items-center gap-6 rounded-[2rem] border border-[#e7c7d1] bg-gradient-to-br from-[#fff8f4] to-[#f4dce4] p-4 sm:gap-8 sm:p-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-12 lg:p-10"
      aria-labelledby="product-demo-title"
    >
      <div className="px-2 pt-2 text-center lg:px-0 lg:pt-0 lg:text-left">
        <h2 id="product-demo-title" className="font-[family-name:var(--font-display)] text-[clamp(2rem,4vw,3.8rem)] leading-[0.98] text-[#54192a]">
          Princess Bloom <em className="block text-[#8e3f5b]">en mouvement</em>
        </h2>
        {showProductLink && (
          <Link href="/produit" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#781735] underline decoration-[#b97790] underline-offset-4">
            Découvrir la ceinture <ArrowRight size={16} aria-hidden="true" />
          </Link>
        )}
      </div>
      <div className="min-w-0 overflow-hidden rounded-2xl bg-[#eeb2c2] shadow-[0_14px_36px_#68183126]">
        <video
          aria-labelledby="product-demo-title"
          className="block h-auto w-full"
          width={1280}
          height={722}
          poster="/videos/princess-bloom-demo.webp"
          controls
          playsInline
          preload="none"
        >
          <source src={videoUrl} type="video/mp4" />
          <a href={videoUrl}>Télécharger la vidéo Princess Bloom</a>
        </video>
      </div>
    </section>
  );
}
