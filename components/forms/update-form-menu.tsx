"use client";

import React, { useState } from "react";
import { Info, Settings, Save, Lightbulb } from "lucide-react";

import ImagePicker from "@/components/image-picker";
import { updateMenuHandler } from "@/actions/menu";

interface MenuProps {
  menu: {
    id: number;
    name: string;
    cat: string;
    price: number;
    desc: string;
    image: string;
    status: boolean;
  };
}

const UpdateFormMenu = ({ menu }: MenuProps): React.ReactNode => {
  const [isAvailable, setIsAvailable] = useState(menu.status);

  return (
    <form action={updateMenuHandler} className="w-full">
      <input type="hidden" name="id" value={menu.id} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 md:gap-6 lg:gap-8">

        {/* LEFT SECTION */}
        <div className="lg:col-span-8 space-y-5 md:space-y-6">

          {/* GENERAL INFORMATION */}
          <section className="bg-[#1D1912] p-4 sm:p-6 md:p-8 rounded-2xl md:rounded-3xl border border-[#2A2419]">

            <div className="flex items-center gap-2 mb-5 md:mb-6">
              <Info size={20} className="text-primary shrink-0" />
              <h3 className="text-lg sm:text-xl font-semibold">
                General Information
              </h3>
            </div>

            <div className="space-y-5 md:space-y-6">

              {/* FOOD NAME */}
              <div>
                <label className="block text-sm text-primary mb-2 font-medium">
                  Food Name
                </label>

                <input
                  type="text"
                  name="name"
                  defaultValue={menu.name}
                  placeholder="Food name"
                  className="w-full min-w-0 bg-[#120F08] border border-[#2A2419] rounded-xl p-3 sm:p-4 text-sm sm:text-base text-white placeholder:font-work focus:outline-none focus:border-[#F5A623] transition-colors"
                />
              </div>

              {/* CATEGORY AND PRICE */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                <div>
                  <label className="block text-sm text-primary mb-2 font-medium">
                    Category
                  </label>

                  <select
                    name="category"
                    defaultValue={menu.cat}
                    className="w-full min-w-0 bg-[#120F08] border border-[#2A2419] rounded-xl p-3 sm:p-4 text-sm sm:text-base text-white appearance-none focus:outline-none focus:border-[#F5A623] transition-colors"
                  >
                    <option value="Appetizers">Appetizers</option>
                    <option value="Main Course">Main Course</option>
                    <option value="Desserts">Desserts</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm text-primary mb-2 font-medium">
                    Price ($)
                  </label>

                  <input
                    type="number"
                    name="price"
                    defaultValue={menu.price}
                    placeholder="0.00"
                    step="0.01"
                    min="0"
                    className="w-full min-w-0 bg-[#120F08] border border-[#2A2419] rounded-xl p-3 sm:p-4 text-sm sm:text-base text-white focus:outline-none focus:border-[#F5A623] transition-colors"
                  />
                </div>

              </div>

              {/* DESCRIPTION */}
              <div>
                <label className="block text-sm text-primary mb-2 font-medium">
                  Description
                </label>

                <textarea
                  rows={4}
                  name="desc"
                  defaultValue={menu.desc}
                  placeholder="Description..."
                  className="w-full min-w-0 bg-[#120F08] border border-[#2A2419] rounded-xl p-3 sm:p-4 text-sm sm:text-base text-white resize-y focus:outline-none focus:border-[#F5A623] transition-colors"
                />
              </div>

            </div>
          </section>

          {/* AVAILABILITY */}
          <section className="bg-[#1D1912] p-4 sm:p-6 md:p-8 rounded-2xl md:rounded-3xl border border-[#2A2419]">

            <div className="flex items-center gap-2 mb-5 md:mb-6">
              <Settings size={20} className="text-primary shrink-0" />
              <h3 className="text-lg sm:text-xl font-semibold">
                Availability & Options
              </h3>
            </div>

            <div className="bg-[#262118] p-4 sm:p-5 rounded-2xl flex justify-between items-center gap-4">

              <div className="min-w-0">
                <p className="font-semibold text-sm sm:text-base">
                  Available for Order
                </p>

                <p className="text-xs sm:text-sm text-light mt-1">
                  Toggle to show or hide this item.
                </p>
              </div>

              <button
                type="button"
                role="switch"
                aria-checked={isAvailable}
                aria-label="Available for Order"
                onClick={() => setIsAvailable((prev) => !prev)}
                className={`w-14 h-7 flex items-center rounded-full p-1 shrink-0 transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5A623] ${
                  isAvailable ? "bg-primary" : "bg-[#332D21]"
                }`}
              >
                <div
                  className={`bg-white w-5 h-5 rounded-full shadow-md transform transition-transform duration-300 ${
                    isAvailable ? "translate-x-7" : "translate-x-0"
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

        {/* RIGHT SECTION */}
        <div className="lg:col-span-4 space-y-5 md:space-y-6 min-w-0">

          {/* IMAGE PICKER */}
          <div className="w-full">
            <ImagePicker defaultImage={menu.image} />
          </div>

          {/* ACTION BUTTONS */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">

            <button
              type="submit"
              className="w-full min-h-12 bg-primary text-[#120F08] py-3 sm:py-4 px-4 rounded-xl font-bold text-sm sm:text-base flex items-center justify-center gap-2 hover:bg-[#d98f1d] active:scale-[0.98] transition-all"
            >
              <Save size={20} />
              SAVE FOOD ITEM
            </button>

            <button
              type="reset"
              onClick={() => setIsAvailable(menu.status)}
              className="w-full min-h-12 bg-[#262118] text-light py-3 sm:py-4 px-4 rounded-xl font-bold text-sm sm:text-base border border-[#332D21] hover:bg-[#332D21] active:scale-[0.98] transition-all"
            >
              Discard Changes
            </button>

          </div>

          {/* PRO TIP */}
          <div className="bg-[#231F16]/50 p-4 sm:p-6 rounded-2xl border border-[#332D21] flex items-start gap-3 sm:gap-4">

            <Lightbulb
              className="text-primary shrink-0"
              size={24}
            />

            <p className="text-xs sm:text-sm text-light font-bold leading-relaxed">
              <span className="text-primary">PRO TIP:</span>{" "}
              High-quality food images improve engagement.
            </p>

          </div>

        </div>
      </div>
    </form>
  );
};

export default UpdateFormMenu;
