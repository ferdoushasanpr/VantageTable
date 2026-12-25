import { RefreshCw, Trash2 } from "lucide-react";
import React from "react";

interface ImageCardProps {
  url: string;
  label: string;
}

export default function ImageCard({
  url,
  label,
}: ImageCardProps): React.ReactNode {
  return (
    <div className="
      w-full min-w-0
      bg-[#231F16]
      p-3 sm:p-4
      rounded-xl sm:rounded-2xl
      border border-[#332D21]
      flex flex-col xs:flex-row sm:flex-row
      gap-3 sm:gap-4
      group
      transition-all duration-300
      hover:border-[#F5A623]/40
    ">
      {/* Image */}
      <div className="
        relative
        w-full xs:w-24 sm:w-24
        h-40 xs:h-32 sm:h-32
        shrink-0
        overflow-hidden
        rounded-xl
        border border-[#2A2419]
      ">
        <img
          src={url}
          alt={label}
          loading="lazy"
          className="
            w-full h-full
            object-cover
            transition-transform duration-500
            group-hover:scale-110
          "
        />
      </div>

      {/* Content */}
      <div className="
        flex flex-col
        justify-between
        gap-4
        py-1
        flex-1
        min-w-0
      ">
        <div className="min-w-0">
          <p className="
            text-white font-bold
            text-sm sm:text-base
            mb-1
            truncate
          ">
            {label}
          </p>

          <p className="
            text-[10px] sm:text-xs
            text-light
            uppercase tracking-wider
          ">
            Vertical Aspect (9:16)
          </p>
        </div>

        {/* Actions */}
        <div className="
          flex items-center
          gap-2
          w-full
        ">
          <button
            type="button"
            className="
              flex-1 min-w-0
              bg-[#1A160F]
              text-primary
              text-xs font-bold
              py-2.5 px-3
              rounded-lg
              border border-[#332D21]
              hover:bg-[#F5A623]
              hover:text-black
              transition-all duration-200
              flex items-center justify-center
              gap-1.5
              active:scale-95
              focus-visible:outline-none
              focus-visible:ring-2
              focus-visible:ring-[#F5A623]
            "
          >
            <RefreshCw size={13} className="shrink-0" />
            <span>Replace</span>
          </button>

          <button
            type="button"
            aria-label={`Delete ${label}`}
            className="
              shrink-0
              p-2.5
              bg-[#1A160F]
              text-red-500
              rounded-lg
              border border-[#332D21]
              hover:bg-red-500/10
              hover:border-red-500/40
              transition-all duration-200
              active:scale-95
              focus-visible:outline-none
              focus-visible:ring-2
              focus-visible:ring-red-500
            "
          >
            <Trash2 size={15} />
          </button>
        </div>
      </div>
    </div>
  );
}
