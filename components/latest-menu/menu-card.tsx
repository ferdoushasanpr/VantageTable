import Image, { StaticImageData } from "next/image";

type MenuCardProps = {
  image: StaticImageData;
  price: number;
  title: string;
  desc: string;
  recommendationIcon: React.ReactNode;
  recommendation: string;
};

export default function MenuCard({
  image,
  price,
  title,
  desc,
  recommendationIcon,
  recommendation,
}: MenuCardProps): React.ReactNode {
  return (
    <div className="
      relative w-full max-w-sm mx-auto
      border border-light/20
      rounded-2xl overflow-hidden
      bg-[#231D10]
      transition-all duration-300
      hover:-translate-y-1
      hover:shadow-xl
    ">
      {/* Image Section */}
      <div className="relative w-full aspect-[4/3] sm:aspect-[5/4]">
        <Image
          src={image}
          alt={title}
          fill
          sizes="
            (max-width: 640px) 100vw,
            (max-width: 1024px) 50vw,
            384px
          "
          className="object-cover"
        />

        {/* Price */}
        <span className="
          absolute top-3 right-3 sm:top-5 sm:right-5
          z-20
          px-3 py-1.5
          rounded-lg
          bg-[#231D10]/90
          text-primary font-bold
          text-sm sm:text-base
        ">
          ${price}
        </span>
      </div>

      {/* Content Section */}
      <div className="p-4 sm:p-5 md:p-6">
        <h5 className="
          font-bold text-lg sm:text-xl
          text-white
          break-words
        ">
          {title}
        </h5>

        <p className="
          text-xs sm:text-sm
          text-light/70
          py-2
          leading-relaxed
          break-words
        ">
          {desc}
        </p>

        {/* Recommendation */}
        <div className="
          flex items-center gap-2
          py-2
          min-w-0
        ">
          <span className="shrink-0">
            {recommendationIcon}
          </span>

          <h6 className="
            uppercase font-bold
            text-light
            text-xs sm:text-sm
            tracking-wide
            break-words
          ">
            {recommendation}
          </h6>
        </div>
      </div>
    </div>
  );
}
