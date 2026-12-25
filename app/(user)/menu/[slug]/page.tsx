import { fetchMenuBySlug } from "@/actions/menu";
import Image from "next/image";
import { notFound } from "next/navigation";
import React from "react";

const ItemDetailsPage = async ({
  params,
}: {
  params: { slug: string };
}): Promise<React.ReactNode> => {
  const { slug } = await params;

  const item = await fetchMenuBySlug(slug);

  if (!item) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[#0C0C0C] text-white">
      <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col items-center justify-center px-4 py-8 sm:px-6 sm:py-12 md:px-8 lg:flex-row lg:gap-0 lg:px-12 lg:py-16 xl:px-16">
        
        {/* Image Section */}
        <div className="relative aspect-[4/3] w-full overflow-hidden sm:aspect-[16/10] lg:aspect-[4/5] lg:w-1/2">
          <Image
            src={item.image}
            fill
            priority
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 50vw"
            alt={item.name}
            className="object-cover grayscale-[15%] brightness-90"
          />
        </div>

        {/* Details Section */}
        <section className="flex w-full flex-col justify-center bg-[#0C0C0C] px-5 py-10 sm:px-10 sm:py-12 md:px-14 md:py-16 lg:w-1/2 lg:px-10 lg:py-12 xl:px-16">
          
          <div className="mx-auto w-full max-w-lg lg:mx-0">
            
            {/* Category */}
            <div className="mb-8 border-b border-gray-800 pb-4 sm:mb-10">
              <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-primary sm:text-xs sm:tracking-[0.4em]">
                {item.cat}
              </span>
            </div>

            {/* Name, Status & Price */}
            <div className="mb-8 sm:mb-10">
              <h1 className="mb-4 break-words text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl xl:text-6xl">
                {item.name}
              </h1>

              {item.status === true ? (
                <p className="mb-4 font-bold text-green-500">
                  Available
                </p>
              ) : (
                <p className="mb-4 font-bold text-red-500">
                  Not Available
                </p>
              )}

              <p className="text-xl tracking-wider text-primary sm:text-2xl md:text-3xl">
                ${item.price}
              </p>
            </div>

            {/* Description */}
            <div className="mb-8 sm:mb-12">
              <p className="text-base italic leading-relaxed text-gray-300 sm:text-lg md:text-xl">
                &quot;{item.desc}&quot;
              </p>
            </div>

          </div>
        </section>
      </div>
    </main>
  );
};

export default ItemDetailsPage;
