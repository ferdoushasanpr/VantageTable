import { UtensilsCrossed } from "lucide-react";
import React from "react";

interface StatCardProps {
  title: string;
  value: string;
}

export default function StatCard({
  title,
  value,
}: StatCardProps): React.ReactNode {
  return (
    <div className="
      relative group overflow-hidden
      w-full min-w-0
      bg-[#1a1610]
      border border-stone-800/50
      rounded-2xl sm:rounded-3xl
      p-4 sm:p-6 lg:p-8
      transition-all duration-300
      hover:border-stone-700/70
    ">
      <div className="relative z-10 min-w-0">
        {/* Title */}
        <div className="flex items-center gap-2 mb-3 sm:mb-4">
          <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 shrink-0 rounded-full bg-primary" />

          <p className="
            text-stone-500
            text-xs sm:text-sm
            font-medium font-work
            truncate
          ">
            {title}
          </p>
        </div>

        {/* Value */}
        <div className="flex items-baseline min-w-0">
          <h4 className="
            text-3xl
            xs:text-4xl
            sm:text-5xl
            lg:text-6xl
            font-bold
            text-white
            font-work
            tracking-tight
            break-words
          ">
            {value}
          </h4>
        </div>
      </div>

      {/* Background Icon */}
      <UtensilsCrossed
        size={120}
        strokeWidth={1.5}
        aria-hidden="true"
        className="
          absolute
          -right-8
          -bottom-6
          sm:-right-6
          sm:top-0
          sm:bottom-auto
          w-16 h-16
          sm:w-20 sm:h-20
          lg:w-[120px] lg:h-[120px]
          text-stone-500/20
          rotate-12
          pointer-events-none
          transition-transform duration-500
          group-hover:scale-110
        "
      />
    </div>
  );
}
