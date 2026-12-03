import Image from "next/image";

const photos = [
  { file: "img_5001-coeur-v2.webp", alt: "Ceinture Princess Bloom portée assise avec un haut blanc" },
  { file: "img_5019-coeur-v2.webp", alt: "Ceinture Princess Bloom portée avec une tenue violette" },
  { file: "img_5010-coeur-v2.webp", alt: "Ceinture Princess Bloom portée avec un haut blanc et un legging noir" },
  { file: "autree3.webp", alt: "Ceinture Princess Bloom portée avec une tenue bordeaux", width: 424, height: 632 },
  { file: "img_5022-coeur-v2.webp", alt: "Ceinture Princess Bloom portée avec un pantalon ample noir" },
  { file: "img_5013-coeur-v2.webp", alt: "Ceinture Princess Bloom portée avec une tenue de sport noire" },
  { file: "img_5025-coeur-v2.webp", alt: "Ceinture Princess Bloom portée sous une veste noire" },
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
                    width={photo.width ?? 720}
                    height={photo.height ?? 960}
                    sizes="(max-width: 387px) 174px, (max-width: 524px) 45vw, 236px"
                    className="block aspect-[3/4] w-full rounded-2xl object-contain"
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
