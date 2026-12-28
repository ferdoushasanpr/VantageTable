import Link from "next/link";
import React from "react";

interface FilterTabProps {
  label: string;
  active?: boolean;
  href?: string;
}

export default function FilterTab({
  label,
  active = false,
  href,
}: FilterTabProps): React.ReactNode {
  const className = `
    inline-flex items-center justify-center
    whitespace-nowrap
    rounded-lg sm:rounded-xl
    border
    px-3 py-2
    sm:px-4 sm:py-2
    md:px-5 md:py-2.5
    text-xs sm:text-sm
    font-semibold
    transition-all duration-200 ease-in-out
    focus-visible:outline-none
    focus-visible:ring-2
    focus-visible:ring-[#F5A623]
    focus-visible:ring-offset-2
    focus-visible:ring-offset-[#1D1912]
    ${
      active
        ? "bg-primary text-black border-primary"
        : "bg-[#1D1912] text-light border-[#2A2419] hover:border-[#F5A623] hover:text-[#F5A623]"
    }
  `;

  if (href) {
    return (
      <Link
        href={href}
        aria-current={active ? "page" : undefined}
        className={className}
      >
        {label}
      </Link>
    );
  }

  return (
    <button
      type="button"
      aria-pressed={active}
      className={className}
    >
      {label}
    </button>
  );
}
