"use client";

import React from "react";
import { Frown } from "lucide-react";

export default function ErrorPage(): React.ReactNode {
  return (
    <section className="min-h-screen w-full bg-[#231D10] flex items-center justify-center px-4 py-8 sm:px-6 md:px-8">
      <div className="w-full max-w-xl flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 text-center sm:text-left">
        <Frown
          className="shrink-0 text-[#F4AF25]"
          size={48}
          strokeWidth={1.8}
        />

        <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold leading-tight text-[#F4AF25]">
          An Error Occurred!
        </h1>
      </div>
    </section>
  );
}
