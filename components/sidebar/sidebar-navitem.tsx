"use client";

import Link from "next/link";
import React from "react";
import { usePathname } from "next/navigation";

interface NavitemProps {
  icon: React.ReactNode;
  label: string;
  href: string;
  active?: boolean;
}

export default function NavItem({
  icon,
  label,
  href,
}: NavitemProps) {
  const path = usePathname();

  const isActive =
    href === "/"
      ? path === "/"
      : path.startsWith(href);

  return (
    <Link
      href={href}
      className="block w-full"
    >
      <div
        className={`
          flex items-center
          gap-2 sm:gap-3 md:gap-4
          px-2.5 sm:px-3 md:px-4
          py-2 sm:py-2.5 md:py-3
          rounded-lg sm:rounded-xl
          cursor-pointer
          transition-all duration-200
          whitespace-nowrap
          overflow-hidden
          ${
            isActive
              ? "bg-primary text-[#120f0a]"
              : "text-stone-500 hover:text-stone-200 hover:bg-white/5"
          }
        `}
      >
        <span className="shrink-0 flex items-center justify-center">
          {icon}
        </span>

        <span className="font-semibold text-xs sm:text-sm truncate">
          {label}
        </span>
      </div>
    </Link>
  );
}
