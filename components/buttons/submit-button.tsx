"use client";

import { Loader } from "lucide-react";
import { useFormStatus } from "react-dom";

export default function SubmitButton(): React.ReactNode {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="
        w-full
        mt-3 sm:mt-4
        min-h-[48px] sm:min-h-[54px] md:min-h-[58px]
        px-4 sm:px-6
        py-3 sm:py-4
        rounded-full
        bg-primary
        hover:bg-[#e6a22b]
        active:scale-[0.98]
        text-[#1a1612]
        text-sm sm:text-base
        font-bold
        tracking-wide
        shadow-[0_0_20px_rgba(250,177,49,0.3)]
        hover:shadow-[0_0_25px_rgba(250,177,49,0.45)]
        transition-all duration-300
        disabled:opacity-70
        disabled:cursor-not-allowed
        focus-visible:outline-none
        focus-visible:ring-2
        focus-visible:ring-[#e6a22b]
        focus-visible:ring-offset-2
        touch-manipulation
      "
    >
      {!pending ? (
        "Confirm Reservation"
      ) : (
        <span className="flex items-center justify-center gap-2">
          <Loader className="h-4 w-4 sm:h-5 sm:w-5 animate-spin shrink-0" />
          <span>Processing...</span>
        </span>
      )}
    </button>
  );
}
