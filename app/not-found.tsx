import React from "react";
import { Frown } from "lucide-react";

export default function NotFoundPage(): React.ReactNode {
  return (
    <section className="min-h-screen w-full bg-[#231D10] flex items-center justify-center px-4 py-12 sm:px-6 lg:px-8">
      <div className="w-full max-w-3xl mx-auto flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-5 text-center">
        <Frown
          className="shrink-0 text-[#F4AF25]"
          size={48}
          strokeWidth={1.8}
        />

        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-[#F4AF25] leading-tight">
          Page Not Found
        </h1>
      </div>
    </section>
  );
}
