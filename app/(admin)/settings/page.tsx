"use client";

import React, { useState } from "react";
import {
  Image as ImageIcon,
  Type,
  Upload,
  Save,
  Plus,
} from "lucide-react";
import ImageCard from "@/components/image-card";

const SettingsPage = (): React.ReactNode => {
  const [carouselImages, setCarouselImages] = useState([
    {
      id: 1,
      url: "https://images.unsplash.com/photo-1514326640560-7d063ef2aed5?w=400&h=600&fit=crop",
      label: "Main Feature",
    },
    {
      id: 2,
      url: "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=400&h=600&fit=crop",
      label: "Seasonal Special",
    },
    {
      id: 3,
      url: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&h=600&fit=crop",
      label: "Ambience",
    },
  ]);

  return (
    <main className="min-h-screen w-full flex-1 overflow-x-hidden overflow-y-auto p-4 sm:p-6 lg:p-8 xl:p-10">
      {/* Header */}
      <header className="mb-6 sm:mb-8 lg:mb-10">
        <h2 className="mb-2 text-2xl font-bold text-white sm:text-3xl">
          Website Settings
        </h2>
        <p className="text-sm text-light sm:text-base">
          Update your homepage content and visual assets.
        </p>
      </header>

      {/* Responsive Layout */}
      <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12 lg:gap-8 xl:gap-10">

        {/* Hero Section Text */}
        <div className="min-w-0 lg:col-span-7">
          <section className="h-full rounded-2xl border border-[#2A2419] bg-[#1D1912] p-4 shadow-xl sm:rounded-3xl sm:p-6 lg:p-8">
            <div className="mb-6 flex items-center gap-3 border-b border-[#2A2419] pb-4 sm:mb-8">
              <Type
                size={22}
                className="shrink-0 text-primary"
              />
              <h3 className="text-lg font-semibold text-white sm:text-xl">
                Hero Section Text
              </h3>
            </div>

            <div className="space-y-5 sm:space-y-6">
              <div>
                <label className="mb-2 block text-sm font-medium text-primary">
                  Hero Title
                </label>
                <input
                  type="text"
                  placeholder="Enter hero title"
                  className="w-full min-w-0 rounded-xl border border-[#2A2419] bg-[#120F08] p-3 text-sm text-white transition-colors placeholder:text-gray-500 focus:border-[#F5A623] focus:outline-none sm:p-4 sm:text-base"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-primary">
                  Hero Subtitle
                </label>
                <input
                  type="text"
                  placeholder="Enter hero subtitle"
                  className="w-full min-w-0 rounded-xl border border-[#2A2419] bg-[#120F08] p-3 text-sm text-white transition-colors placeholder:text-gray-500 focus:border-[#F5A623] focus:outline-none sm:p-4 sm:text-base"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-primary">
                  Description
                </label>
                <textarea
                  rows={4}
                  placeholder="Enter description..."
                  className="w-full min-w-0 resize-y rounded-xl border border-[#2A2419] bg-[#120F08] p-3 text-sm text-white focus:border-[#F5A623] focus:outline-none sm:p-4 sm:text-base"
                />
              </div>

              <div className="pt-2 sm:pt-4">
                <button
                  type="button"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3 font-bold text-black transition-all hover:bg-[#d98f1d] sm:w-auto sm:px-8"
                >
                  <Save size={18} />
                  Update Content
                </button>
              </div>
            </div>
          </section>
        </div>

        {/* Hero Carousel */}
        <div className="min-w-0 lg:col-span-5">
          <section className="h-full rounded-2xl border border-[#2A2419] bg-[#1D1912] p-4 shadow-xl sm:rounded-3xl sm:p-6 lg:p-8">
            <div className="mb-6 flex items-center justify-between gap-3 border-b border-[#2A2419] pb-4 sm:mb-8">
              <div className="flex min-w-0 items-center gap-3">
                <ImageIcon
                  size={22}
                  className="shrink-0 text-primary"
                />
                <h3 className="text-lg font-semibold text-white sm:text-xl">
                  Hero Carousel
                </h3>
              </div>

              <button
                type="button"
                aria-label="Add carousel image"
                className="shrink-0 rounded-lg p-1 text-primary transition-colors hover:bg-[#2A2419] hover:text-white"
              >
                <Plus size={24} />
              </button>
            </div>

            <div className="space-y-4 sm:space-y-6">
              {carouselImages.map((img) => (
                <ImageCard
                  key={img.id}
                  url={img.url}
                  label={img.label}
                />
              ))}

              {/* Add New Slot */}
              <div className="flex min-h-32 cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#332D21] p-5 text-center transition-colors hover:border-[#F5A623]/50 sm:min-h-40 sm:p-6">
                <Upload
                  size={32}
                  className="mb-2 text-light"
                  strokeWidth={1.5}
                />

                <p className="text-xs font-medium text-light sm:text-sm">
                  Drop new carousel image here
                </p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
};

export default SettingsPage;
