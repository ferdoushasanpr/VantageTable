"use client";

import React, { useState } from "react";
import { Info, Settings, Save, Lightbulb } from "lucide-react";
import { menuSubmitHandler } from "@/actions/menu";
import ImagePicker from "@/components/image-picker";

const AddMenuPage = (): React.ReactNode => {
  const [isAvailable, setIsAvailable] = useState(true);

  return (
    <main className="flex-1 min-w-0 overflow-y-auto p-4 sm:p-6 lg:p-10">
      <form action={menuSubmitHandler}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 lg:gap-8">

          {/* Main Form Section */}
          <div className="lg:col-span-8 min-w-0 space-y-5 sm:space-y-6">

            {/* General Information */}
            <section className="bg-[#1D1912] p-4 sm:p-6 lg:p-8 rounded-2xl sm:rounded-3xl border border-[#2A2419]">

              <div className="flex items-center gap-2 mb-6">
                <Info size={20} className="text-primary shrink-0" />
                <h3 className="text-lg sm:text-xl font-semibold">
                  General Information
                </h3>
              </div>

              <div className="space-y-5 sm:space-y-6">

                <div>
                  <label className="block text-sm text-primary mb-2 font-medium">
                    Food Name
                  </label>

                  <input
                    type="text"
                    name="name"
                    placeholder="e.g. Signature Truffle Mac & Cheese"
                    className="w-full min-w-0 bg-[#120F08] border border-[#2A2419] rounded-xl p-3 sm:p-4 text-sm sm:text-base text-white placeholder:font-work focus:outline-none focus:border-[#F5A623] transition-colors"
                  />
                </div>

                {/* Category & Price */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                  <div>
                    <label className="block text-sm text-primary mb-2 font-medium">
                      Category
                    </label>

                    <select
                      name="category"
                      className="w-full min-w-0 bg-[#120F08] border border-[#2A2419] rounded-xl p-3 sm:p-4 text-sm sm:text-base text-white appearance-none focus:outline-none focus:border-[#F5A623]"
                    >
                      <option>Appetizers</option>
                      <option>Main Course</option>
                      <option>Desserts</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm text-primary mb-2 font-medium">
                      Price ($)
                    </label>

                    <input
                      type="number"
                      name="price"
                      min="0"
                      step="0.01"
                      placeholder="0.00"
                      className="w-full min-w-0 bg-[#120F08] border border-[#2A2419] rounded-xl p-3 sm:p-4 text-sm sm:text-base text-white placeholder:font-work focus:outline-none focus:border-[#F5A623]"
                    />
                  </div>
                </div>

                {/* Description */}
                <div>
                  <label className="block text-sm text-primary mb-2 font-medium">
                    Description
                  </label>

                  <textarea
                    rows={4}
                    name="desc"
                    placeholder="Tell customers about the ingredients, taste, and preparation..."
                    className="w-full min-w-0 bg-[#120F08] border border-[#2A2419] rounded-xl p-3 sm:p-4 text-sm sm:text-base text-white placeholder:font-work focus:outline-none focus:border-[#F5A623] resize-y"
                  />
                </div>

              </div>
            </section>

            {/* Availability Section */}
            <section className="bg-[#1D1912] p-4 sm:p-6 lg:p-8 rounded-2xl sm:rounded-3xl border border-[#2A2419]">

              <div className="flex items-center gap-2 mb-6">
                <Settings size={20} className="text-primary shrink-0" />
                <h3 className="text-lg sm:text-xl font-semibold">
                  Availability & Options
                </h3>
              </div>

              <div className="bg-[#262118] p-4 sm:p-5 rounded-2xl flex justify-between items-center gap-4 mb-6">

                <div className="min-w-0">
                  <p className="font-semibold text-sm sm:text-base">
                    Available for Order
                  </p>

                  <p className="text-xs sm:text-sm text-light mt-1">
                    Toggle to show or hide this item from the public menu.
                  </p>
                </div>

                <button
                  type="button"
                  role="switch"
                  aria-checked={isAvailable}
                  aria-label="Available for Order"
                  onClick={() => setIsAvailable(!isAvailable)}
                  className={`w-14 h-8 shrink-0 flex items-center rounded-full p-1 transition-colors duration-300 ${
                    isAvailable ? "bg-primary" : "bg-[#332D21]"
                  }`}
                >
                  <div
                    className={`bg-white w-6 h-6 rounded-full shadow-md transform transition-transform duration-300 ${
                      isAvailable ? "translate-x-6" : "translate-x-0"
                    }`}
                  />
                </button>

              </div>

              <input
                type="hidden"
                name="status"
                value={isAvailable ? "true" : "false"}
              />

            </section>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-4 min-w-0 space-y-5 sm:space-y-6">

            {/* Image Picker */}
            <div className="min-w-0">
              <ImagePicker />
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">

              <button
                type="submit"
                className="w-full bg-primary text-[#120F08] py-3.5 sm:py-4 px-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-[#d98f1d] active:scale-[0.98] transition-all shadow-lg shadow-[#F5A623]/10 text-sm sm:text-base"
              >
                <Save size={20} />
                SAVE FOOD ITEM
              </button>

              <button
                type="button"
                onClick={() => window.history.back()}
                className="w-full bg-[#262118] text-light py-3.5 sm:py-4 px-4 rounded-xl font-bold border border-[#332D21] hover:text-white transition-colors uppercase tracking-wide text-sm"
              >
                Discard Changes
              </button>

            </div>

            {/* Pro Tip */}
            <div className="bg-[#231F16]/50 p-4 sm:p-6 rounded-2xl border border-[#332D21] flex gap-3 sm:gap-4">

              <Lightbulb
                className="text-primary shrink-0"
                size={24}
              />

              <p className="text-xs sm:text-sm text-light font-bold leading-relaxed">
                <span className="text-primary font-bold">
                  PRO TIP:
                </span>{" "}
                High-quality vertical shots (9:16) perform 40% better on mobile
                menu views. Try to use natural lighting for food photos.
              </p>

            </div>

          </div>
        </div>
      </form>
    </main>
  );
};

export default AddMenuPage;
