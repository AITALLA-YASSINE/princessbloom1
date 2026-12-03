import Image from "next/image";

const photos = [
  { file: "img_5001.webp", alt: "Ceinture Princess Bloom portée assise avec un haut blanc" },
  { file: "img_5019.webp", alt: "Ceinture Princess Bloom portée avec une tenue violette" },
  { file: "img_5010.webp", alt: "Ceinture Princess Bloom portée avec un haut blanc et un legging noir" },
  { file: "img_5022.webp", alt: "Ceinture Princess Bloom portée avec un pantalon ample noir" },
  { file: "img_5013.webp", alt: "Ceinture Princess Bloom portée avec une tenue de sport noire" },
  { file: "img_5025.webp", alt: "Ceinture Princess Bloom portée sous une veste noire" },
];

export function ProductPhotoCarousel() {
  return (
    <section className="min-w-0" aria-labelledby="product-photos-title">
      <h2 id="product-photos-title" className="mb-5 text-center text-2xl font-semibold text-[#54192a] sm:text-3xl">
        Elles portent Princess Bloom
      </h2>
      <div className="overflow-clip">
        <div className="pb-photo-track">
          {[false, true].map(duplicate => (
            <div key={String(duplicate)} className="pb-photo-group" aria-hidden={duplicate || undefined}>
              {photos.map(photo => (
                <div key={photo.file} className="pb-photo-slide">
                  <Image
                    src={`/photos/elles-portent/${photo.file}`}
                    alt={duplicate ? "" : photo.alt}
                    width={720}
                    height={960}
                    sizes="(max-width: 387px) 174px, (max-width: 524px) 45vw, 236px"
                    className="block h-auto w-full rounded-2xl"
                  />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
