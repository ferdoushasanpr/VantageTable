import React from "react";
import Image from "next/image";
import JosephGonzalexImage from "@/assets/images/joseph-gonzalez.jpg";
import LouisHanselImage from "@/assets/images/louis-hansel.jpg";
import Link from "next/link";

const pillars = [
  {
    title: "Sourcing",
    desc: "Working exclusively with local organic farms to ensure peak freshness.",
  },
  {
    title: "Innovation",
    desc: "Merging traditional French techniques with modern molecular gastronomy.",
  },
  {
    title: "Ambience",
    desc: "A curated sensory experience from the lighting to the acoustics.",
  },
];

const AboutPage = (): React.ReactNode => {
  return (
    <main className="min-h-screen overflow-hidden bg-[#0a0a0a] text-white">

      {/* Hero Section */}
      <section className="border-b border-gray-900 px-4 py-16 sm:px-6 sm:py-20 lg:py-24">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 md:grid-cols-2 md:gap-12">

          <div className="text-center md:text-left">
            <span className="mb-4 block text-xs font-bold uppercase tracking-[0.2em] text-primary/80 sm:text-sm">
              The Gourmet Haven Story
            </span>

            <h1 className="mb-6 text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl xl:text-7xl">
              A Legacy of <br className="hidden sm:block" />
              <span className="text-primary">Culinary Art</span>
            </h1>

            <p className="mx-auto mb-8 max-w-xl text-base leading-relaxed text-gray-400 sm:text-lg md:mx-0">
              Founded on the principle that dining is a form of theater,
              Gourmet Haven has been redefining fine dining since 2012.
              We believe every ingredient has a soul and every plate tells a story.
            </p>
          </div>

          <div className="mx-auto w-full max-w-lg md:ml-auto md:mr-0">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-2xl">
              <Image
                src={JosephGonzalexImage}
                alt="Restaurant Interior"
                fill
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>

        </div>
      </section>

      {/* Three Pillars */}
      <section className="bg-dark-light px-4 py-16 sm:px-6 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-6xl text-center">

          <h2 className="mb-10 text-2xl font-bold sm:mb-14 sm:text-3xl lg:mb-16">
            Our Three Pillars
          </h2>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:gap-7 lg:grid-cols-3 lg:gap-10">
            {pillars.map((pillar, i) => (
              <div
                key={pillar.title}
                className="rounded-2xl border border-gray-900 p-7 transition-colors duration-300 hover:border-[#c48e2a]/50 sm:p-8"
              >
                <div className="mb-5 text-4xl italic text-primary sm:mb-6">
                  {i + 1}
                </div>

                <h3 className="mb-4 text-xl font-bold">
                  {pillar.title}
                </h3>

                <p className="leading-relaxed text-gray-500">
                  {pillar.desc}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Chef Section */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:py-24">
        <div className="flex flex-col items-center overflow-hidden rounded-3xl bg-[#141414] md:flex-row md:justify-between">

          <div className="w-full p-7 sm:p-10 md:w-3/5 lg:p-16 xl:p-20">
            <h2 className="mb-6 text-2xl font-bold italic leading-snug sm:text-3xl lg:text-4xl">
              “The plate is my canvas, the seasons are my palette.”
            </h2>

            <p className="mb-8 text-base leading-relaxed text-gray-400 sm:text-lg">
              Executive Chef Julian Vane brings 20 years of Michelin-star
              experience to Gourmet Haven. His approach is simple: respect
              the product, elevate the flavor, and surprise the guest.
            </p>

            <div>
              <p className="text-lg font-bold text-primary">
                Julian Vane
              </p>

              <p className="text-xs uppercase tracking-widest text-gray-500 sm:text-sm">
                Executive Chef & Founder
              </p>
            </div>
          </div>

          <div className="relative aspect-[4/3] w-full sm:aspect-[5/3] md:aspect-[3/4] md:w-2/5">
            <Image
              src={LouisHanselImage}
              alt="Chef Julian"
              fill
              sizes="(max-width: 768px) 100vw, 40vw"
              className="object-cover object-center"
            />
          </div>

        </div>
      </section>

      {/* Call To Action */}
      <section className="px-4 py-16 text-center sm:px-6 sm:py-20">

        <h3 className="mb-8 text-xl font-bold sm:text-2xl">
          Ready to experience it yourself?
        </h3>

        <div className="mx-auto flex w-full max-w-md flex-col justify-center gap-4 sm:max-w-none sm:flex-row sm:gap-6">

          <Link
            href="/reserve"
            className="rounded-full bg-[#f4b433] px-8 py-4 text-center font-bold text-black transition-colors duration-300 hover:bg-[#e2a32b] sm:px-10"
          >
            Reserve a Table
          </Link>

          <Link
            href="/menu"
            className="rounded-full border border-gray-700 px-8 py-4 text-center font-bold transition-colors duration-300 hover:border-white sm:px-10"
          >
            View Menu
          </Link>

        </div>
      </section>

    </main>
  );
};

export default AboutPage;
