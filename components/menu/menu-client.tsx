"use client";

import { Menuitem } from "@/types/menu";
import Link from "next/link";
import React, { useState } from "react";

interface MenuClientProps {
  menuItems: Menuitem[];
}

export default function MenuClient({
  menuItems,
}: MenuClientProps): React.ReactNode {
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = ["All", "Main Course", "Appetizers", "Desserts"];

  const filteredItems =
    activeCategory === "All"
      ? menuItems
      : menuItems.filter((item: Menuitem) => item.cat === activeCategory);

  return (
    <section className="min-h-screen bg-dark text-white px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
      <div className="mx-auto w-full max-w-6xl">

        {/* Header */}
        <div className="mb-10 text-center sm:mb-12">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-primary sm:text-sm">
            Discover Our Flavors
          </p>

          <h1 className="mb-8 text-3xl font-bold sm:text-4xl md:text-5xl">
            Culinary Menu
          </h1>

          {/* Category Filters */}
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 md:gap-4">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                aria-pressed={activeCategory === cat}
                className={`rounded-full border px-4 py-2 text-xs font-medium transition-all duration-300 sm:px-6 sm:py-2.5 sm:text-sm md:px-8 ${
                  activeCategory === cat
                    ? "border-primary bg-primary font-bold text-black"
                    : "border-gray-800 bg-transparent text-gray-300 hover:border-primary hover:text-primary"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Menu Items */}
        <div className="mt-10 grid grid-cols-1 gap-x-10 gap-y-8 sm:mt-14 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-10 lg:gap-x-16 lg:gap-y-12">
          {filteredItems.length > 0 ? (
            filteredItems.map((item: Menuitem) => (
              <article
                key={item.id}
                className="group min-w-0 border-b border-gray-900 pb-6 sm:pb-8"
              >
                <div className="mb-2 flex items-start justify-between gap-3">
                  <Link
                    href={`/menu/${item.slug}`}
                    className="min-w-0"
                  >
                    <h3 className="flex items-center gap-2 text-base font-bold transition-colors duration-300 group-hover:text-primary sm:text-lg md:text-xl">
                      <span className="break-words">{item.name}</span>
                      <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-primary/40" />
                    </h3>
                  </Link>

                  <span className="shrink-0 whitespace-nowrap text-sm font-bold text-primary sm:text-base md:text-lg">
                    {item.price}
                  </span>
                </div>

                <p className="text-sm font-light leading-7 text-gray-400 sm:text-[15px]">
                  {item.desc}
                </p>
              </article>
            ))
          ) : (
            <div className="col-span-full py-12 text-center">
              <p className="text-sm text-gray-400 sm:text-base">
                No menu items available in this category.
              </p>
            </div>
          )}
        </div>

      </div>
    </section>
  );
}
