import React from "react";

interface StatusBadgeProps {
  type: string;
}

export default function StatusBadge({
  type,
}: StatusBadgeProps): React.ReactNode {
  const styles: Record<string, string> = {
    Confirmed: "bg-primary/10 text-primary border-primary/20",
    Pending: "bg-light/10 text-light border-light/20",
  };

  const badgeStyle =
    styles[type] ??
    "bg-gray-100 text-gray-600 border-gray-200";

  return (
    <span
      className={`
        inline-flex items-center justify-center
        w-fit max-w-full
        px-2 py-1
        sm:px-3 sm:py-1
        md:px-3.5 md:py-1.5
        rounded-full
        border
        text-[9px]
        sm:text-[10px]
        md:text-xs
        font-bold
        uppercase
        tracking-wide
        sm:tracking-wider
        leading-tight
        whitespace-nowrap
        transition-colors duration-200
        ${badgeStyle}
      `}
    >
      {type}
    </span>
  );
}
