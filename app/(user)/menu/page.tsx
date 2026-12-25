import { fetchMenu } from "@/actions/menu";
import { Menuitem } from "@/types/menu";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const categories = ["Main Course", "Appetizers", "Desserts"];

const MenuPage = async (): Promise<React.ReactNode> => {
  const menuItems = await fetchMenu();

  const filterMenu = (cat: string) => {
    return menuItems.filter((item: Menuitem) => item.cat === cat);
  };

  return (
    <div className="min-h-screen w-full overflow-hidden bg-[#0C0C0C] text-white selection:bg-primary selection:text-black">
      {/* Header */}
      <header className="px-4 sm:px-6 py-16 sm:py-20 md:py-24 text-center">
        <span className="text-primary uppercase tracking-[0.25em] sm:tracking-[0.4em] text-[9px] sm:text-[10px] font-bold">
          Fine Dining Excellence
        </span>

        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl mt-5 sm:mt-6 mb-4 tracking-tight">
          Culinary <span className="text-primary">Menu</span>
        </h1>

        <div className="w-16 h-px bg-primary mx-auto mt-6 sm:mt-8 opacity-50" />
      </header>

      {/* Menu */}
      <main className="w-full max-w-6xl mx-auto px-4 sm:px-6 md:px-8 pb-20 sm:pb-24 md:pb-32">
        {categories.map((category) => {
          const items = filterMenu(category);

          return (
            <section
              key={category}
              className="mb-14 sm:mb-16 md:mb-20 last:mb-0"
            >
              {/* Category Heading */}
              <div className="flex items-center gap-3 sm:gap-6 mb-8 sm:mb-10 md:mb-12">
                <h2 className="text-primary text-[10px] sm:text-xs uppercase tracking-[0.2em] sm:tracking-[0.3em] font-bold whitespace-nowrap">
                  {category}
                </h2>

                <div className="w-full h-px bg-gradient-to-r from-gray-800 to-transparent" />
              </div>

              {/* Menu Items */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 md:gap-x-10 lg:gap-x-16 md:gap-y-10">
                {items.map((item: Menuitem) => (
                  <Link
                    key={item.id}
                    href={`/menu/${item.slug}`}
                    className="group block min-w-0"
                  >
                    <div className="h-full border border-gray-800 p-3 sm:p-4 rounded-sm hover:border-[#F3B340]/40 transition-all duration-300">
                      <div className="flex items-start gap-3 sm:gap-4">
                        {/* Image */}
                        <div className="relative w-20 h-20 sm:w-24 sm:h-24 md:w-24 md:h-24 shrink-0 overflow-hidden rounded-sm">
                          <Image
                            src={item.image}
                            fill
                            sizes="(max-width: 640px) 80px, 96px"
                            className="object-cover transition-transform duration-500 group-hover:scale-110"
                            alt={item.name}
                          />
                        </div>

                        {/* Content */}
                        <div className="flex-1 min-w-0">
                          <div className="flex flex-wrap justify-between items-start gap-x-3 gap-y-1 mb-2 sm:mb-3 border-b border-dashed border-gray-800 pb-2 group-hover:border-[#F3B340]/30 transition-colors">
                            <h3 className="text-sm sm:text-base md:text-lg font-medium tracking-wide group-hover:text-primary transition-colors min-w-0">
                              {item.name}
                            </h3>

                            <span className="text-primary text-sm sm:text-base font-semibold whitespace-nowrap">
                              ${item.price}
                            </span>
                          </div>

                          <p className="text-gray-500 text-xs sm:text-sm leading-relaxed italic">
                            {item.desc}
                          </p>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          );
        })}
      </main>
    </div>
  );
};

export default MenuPage;
