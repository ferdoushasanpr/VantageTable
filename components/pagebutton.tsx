
import React from "react";

interface PageButtonProps {
  children: React.ReactNode;
  active?: boolean;
}

export default function PageButton({
  children,
  active = false,
}: PageButtonProps): React.ReactNode {
  return (
    <button
      type="button"
      aria-current={active ? "page" : undefined}
      className={`
        flex items-center justify-center
        min-w-9 min-h-9
        sm:min-w-10 sm:min-h-10
        md:min-w-11 md:min-h-11
        px-2
        rounded-full
        text-xs sm:text-sm
        font-bold
        transition-all duration-200 ease-in-out
        focus-visible:outline-none
        focus-visible:ring-2
        focus-visible:ring-primary
        focus-visible:ring-offset-2
        focus-visible:ring-offset-black
        ${
          active
            ? "bg-primary text-black"
            : "text-light hover:bg-[#231F16] hover:text-white active:scale-95"
        }
      `}
    >
      {children}
    </button>
  );
}
