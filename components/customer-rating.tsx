import Image from "next/image";
import Link from "next/link";

export function CustomerRating({
  href = "/avis",
  showCommunity = false,
  onClick,
}: {
  href?: string;
  showCommunity?: boolean;
  onClick?: () => void;
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className="inline-flex max-w-full flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#54192a] hover:underline"
    >
      <Image src="/brand/trustpilot-stars-5.svg" alt="" width={85} height={16} unoptimized />
      <strong className="whitespace-nowrap">4,9 / 5</strong>
      <span>Avis clients</span>
      {showCommunity && <span className="basis-full">+3 000 femmes soulagées</span>}
    </Link>
  );
}
