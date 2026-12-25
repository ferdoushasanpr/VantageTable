"use client";

import { reservationInputHandler } from "@/actions/reserve";
import React, { useActionState } from "react";
import SubmitButton from "./buttons/submit-button";

export default function Reservation(): React.ReactNode {
  const [state, formAction] = useActionState(reservationInputHandler, {
    error: "",
  });

  const inputClass =
    "w-full min-w-0 rounded-xl border border-[#36302a] bg-[#241f1a] px-3 py-3 sm:px-4 text-sm sm:text-base text-gray-300 outline-none transition-colors focus:border-amber-500/50 placeholder:text-gray-600";

  const labelClass =
    "text-xs font-bold uppercase tracking-widest text-light";

  return (
    <section className="w-full bg-[#0d0a07f5] px-4 py-12 sm:px-6 sm:py-16 md:py-20 lg:py-24">
      <div className="mx-auto w-full max-w-3xl overflow-hidden rounded-2xl sm:rounded-3xl border border-[#CBB790]/20 bg-dark-light p-5 shadow-2xl sm:p-8 md:p-10 lg:p-12">

        {/* Header */}
        <div className="my-3 space-y-3 text-center sm:my-4 sm:space-y-4">
          <h2 className="text-2xl font-bold text-white sm:text-3xl">
            Book Your Table
          </h2>

          <p className="mx-auto max-w-xl text-sm leading-relaxed text-light/70 sm:text-base">
            Secure your spot for an exceptional dining experience.
            For groups larger than 8, please call us directly.
          </p>
        </div>

        {/* Reservation Form */}
        <form
          className="mt-8 space-y-5 sm:mt-10 sm:space-y-6"
          action={formAction}
        >
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6">

            {/* Full Name */}
            <div className="flex min-w-0 flex-col gap-2">
              <label htmlFor="name" className={labelClass}>
                Full Name
              </label>
              <input
                id="name"
                type="text"
                name="name"
                placeholder="John Doe"
                autoComplete="name"
                required
                className={inputClass}
              />
            </div>

            {/* Phone */}
            <div className="flex min-w-0 flex-col gap-2">
              <label htmlFor="phone" className={labelClass}>
                Phone Number
              </label>
              <input
                id="phone"
                type="tel"
                name="phone"
                placeholder="+1 (555) 000-0000"
                autoComplete="tel"
                required
                className={inputClass}
              />
            </div>

            {/* Date */}
            <div className="flex min-w-0 flex-col gap-2">
              <label htmlFor="date" className={labelClass}>
                Date
              </label>
              <input
                id="date"
                type="date"
                name="date"
                required
                className={inputClass}
              />
            </div>

            {/* Time and Guests */}
            <div className="grid min-w-0 grid-cols-2 gap-3 sm:gap-4">

              <div className="flex min-w-0 flex-col gap-2">
                <label htmlFor="time" className={labelClass}>
                  Time
                </label>
                <select
                  id="time"
                  name="time"
                  className={`${inputClass} appearance-none cursor-pointer`}
                >
                  <option value="18:00">18:00</option>
                  <option value="19:00">19:00</option>
                  <option value="20:00">20:00</option>
                </select>
              </div>

              <div className="flex min-w-0 flex-col gap-2">
                <label
                  htmlFor="guests"
                  className="text-xs font-bold uppercase tracking-widest text-[#CBB790]"
                >
                  Guests
                </label>
                <select
                  id="guests"
                  name="guests"
                  className={`${inputClass} appearance-none cursor-pointer`}
                >
                  <option value="2">2 Guests</option>
                  <option value="4">4 Guests</option>
                  <option value="6">6 Guests</option>
                  <option value="8">8 Guests</option>
                </select>
              </div>

            </div>
          </div>

          {/* Error Message */}
          {state?.error && (
            <p
              role="alert"
              className="rounded-lg bg-red-500/10 px-4 py-3 text-center text-sm text-red-400"
            >
              {state.error}
            </p>
          )}

          {/* Submit */}
          <div className="pt-2">
            <SubmitButton />
          </div>
        </form>
      </div>
    </section>
  );
}
