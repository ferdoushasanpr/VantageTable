import Image from "next/image";
import Link from "next/link";
import { CalendarDays, CircleStar } from "lucide-react";
import HeroImage from "@/assets/images/Gourmet-Plating.png";

export default function HeroSection(): React.ReactNode {
  return (
    <section className="bg-dark px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col items-center justify-between gap-12 lg:flex-row lg:gap-16 xl:gap-20">

          {/* Hero Content */}
          <div className="w-full text-center lg:w-1/2 lg:text-left">

            {/* Badge */}
            <span className="my-6 inline-flex items-center justify-center gap-2 rounded-full border border-primary bg-[#F4AF25]/20 px-4 py-2 text-xs font-bold uppercase tracking-wider text-primary">
              <CircleStar width={16} height={16} />
              Fine Dining Excellence
            </span>

            {/* Heading */}
            <h1 className="text-5xl font-bold leading-[1.05] tracking-tighter text-white sm:text-6xl md:text-7xl xl:text-8xl">
              <span className="block">Gourmet</span>
              <span className="mt-2 block text-primary sm:mt-4">
                Haven
              </span>
            </h1>

            {/* Subtitle */}
            <p className="my-5 text-lg text-[#CBB790] sm:text-xl md:my-6">
              Exquisite Flavors, Timeless Memories.
            </p>

            {/* Description */}
            <p className="mx-auto max-w-xl text-base leading-relaxed text-white sm:text-lg lg:mx-0">
              Experience culinary excellence in every bite with our handcrafted
              seasonal menus. We source the finest ingredients to bring you an
              unforgettable gastronomic journey.
            </p>

            {/* CTA Buttons */}
            <div className="my-8 flex flex-col items-center justify-center gap-4 sm:my-10 sm:flex-row lg:justify-start">
              <Link
                href="/reserve"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-primary px-8 py-4 text-base font-bold text-black transition-all duration-300 hover:bg-[#e69f26] sm:w-auto sm:text-lg"
              >
                Reserve Now
                <CalendarDays size={20} />
              </Link>

              <Link
                href="/menu"
                className="w-full rounded-full bg-dark px-8 py-4 text-center text-base font-bold text-white outline outline-1 outline-[#6B7280] transition-all duration-300 hover:bg-white hover:text-black sm:w-auto sm:text-lg"
              >
                View Menu
              </Link>
            </div>
          </div>

          {/* Hero Image */}
          <div className="flex w-full justify-center lg:w-1/2">
            <div className="relative w-full max-w-md overflow-hidden rounded-2xl sm:max-w-lg lg:max-w-none">
              <Image
                src={HeroImage}
                alt="Gourmet food beautifully plated"
                priority
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 80vw, 50vw"
                className="h-auto w-full object-cover"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
