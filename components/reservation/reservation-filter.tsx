"use client";

import {
  ReservationDateFilter,
  ReservationStatusValue,
} from "@/types/reservation";
import { Filter, X } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import React, { useEffect, useRef, useState } from "react";

const STATUS_OPTIONS: ReadonlyArray<{
  label: string;
  value: ReservationStatusValue | "all";
}> = [
  { label: "All", value: "all" },
  { label: "Pending", value: "pending" },
  { label: "Confirmed", value: "confirmed" },
  { label: "Arrived", value: "arrived" },
  { label: "Cancelled", value: "cancelled" },
];

const DATE_OPTIONS: ReadonlyArray<{
  label: string;
  value: ReservationDateFilter | "all";
}> = [
  { label: "All Dates", value: "all" },
  { label: "Today", value: "today" },
  { label: "Upcoming", value: "upcoming" },
  { label: "Past", value: "past" },
];

const VALID_STATUSES = new Set<string>([
  "pending",
  "confirmed",
  "arrived",
  "cancelled",
]);

const VALID_DATES = new Set<string>(["today", "upcoming", "past"]);

export default function ReservationFilter(): React.ReactNode {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [isOpen, setIsOpen] = useState(false);

  const rawStatus = searchParams.get("status")?.trim().toLowerCase() ?? "";
  const activeStatus: ReservationStatusValue | undefined = VALID_STATUSES.has(
    rawStatus,
  )
    ? (rawStatus as ReservationStatusValue)
    : undefined;

  const rawDate = searchParams.get("date")?.trim().toLowerCase() ?? "";
  const activeDateRange: ReservationDateFilter | undefined = VALID_DATES.has(
    rawDate,
  )
    ? (rawDate as ReservationDateFilter)
    : undefined;

  const activeFilterCount =
    (activeStatus ? 1 : 0) + (activeDateRange ? 1 : 0);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handlePointerDown = (event: PointerEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const updateFilters = (
    nextStatus: ReservationStatusValue | "all" | undefined,
    nextDate: ReservationDateFilter | "all" | undefined,
  ) => {
    const params = new URLSearchParams(searchParams.toString());

    if (!nextStatus || nextStatus === "all") {
      params.delete("status");
    } else {
      params.set("status", nextStatus);
    }

    if (!nextDate || nextDate === "all") {
      params.delete("date");
    } else {
      params.set("date", nextDate);
    }

    params.delete("page");

    const queryString = params.toString();
    const targetUrl = queryString ? `${pathname}?${queryString}` : pathname;
    router.replace(targetUrl, { scroll: false });
  };

  const handleClearAll = () => {
    updateFilters("all", "all");
    setIsOpen(false);
  };

  return (
    <div ref={containerRef} className="relative w-full sm:w-auto">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-haspopup="true"
        aria-label={
          activeFilterCount > 0
            ? `Filter reservations (${activeFilterCount} active)`
            : "Filter reservations"
        }
        className={`w-full sm:w-auto bg-[#1D1912] border px-3 sm:px-4 py-3 rounded-xl text-sm flex items-center justify-center gap-2 transition-colors whitespace-nowrap ${
          activeFilterCount > 0 || isOpen
            ? "border-[#F5A623] text-[#F5A623]"
            : "border-[#2A2419] text-[#E0D7C6] hover:border-[#F5A623]"
        }`}
      >
        <Filter size={16} aria-hidden="true" />
        <span>Filter</span>
        {activeFilterCount > 0 && (
          <span className="inline-flex items-center justify-center min-w-5 h-5 px-1.5 rounded-full bg-[#F5A623] text-black text-xs font-bold leading-none">
            {activeFilterCount}
          </span>
        )}
      </button>

      {isOpen && (
        <div
          role="region"
          aria-label="Reservation filters"
          className="absolute left-0 sm:left-auto sm:right-0 mt-2 w-72 sm:w-80 bg-[#1D1912] border border-[#2A2419] rounded-2xl shadow-2xl z-50 p-4 space-y-4"
        >
          <div className="flex items-center justify-between border-b border-[#2A2419] pb-2.5">
            <span className="text-xs font-bold uppercase tracking-wider text-white">
              Filter Reservations
            </span>
            {activeFilterCount > 0 && (
              <button
                type="button"
                onClick={handleClearAll}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#F5A623] hover:underline"
              >
                <X size={12} aria-hidden="true" />
                Clear all
              </button>
            )}
          </div>

          {/* Status Filter */}
          <div className="space-y-2">
            <p className="text-[11px] font-bold uppercase tracking-wider text-light">
              Status
            </p>
            <div className="flex flex-wrap gap-2">
              {STATUS_OPTIONS.map((option) => {
                const isSelected =
                  option.value === "all"
                    ? !activeStatus
                    : activeStatus === option.value;

                return (
                  <button
                    key={option.value}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() =>
                      updateFilters(option.value, activeDateRange)
                    }
                    className={`px-3 py-1.5 rounded-lg border text-xs font-semibold transition-colors ${
                      isSelected
                        ? "bg-primary text-black border-primary"
                        : "bg-[#231F16] text-[#E0D7C6] border-[#332D21] hover:border-[#F5A623] hover:text-[#F5A623]"
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Date Filter */}
          <div className="space-y-2">
            <p className="text-[11px] font-bold uppercase tracking-wider text-light">
              Date
            </p>
            <div className="flex flex-wrap gap-2">
              {DATE_OPTIONS.map((option) => {
                const isSelected =
                  option.value === "all"
                    ? !activeDateRange
                    : activeDateRange === option.value;

                return (
                  <button
                    key={option.value}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => updateFilters(activeStatus, option.value)}
                    className={`px-3 py-1.5 rounded-lg border text-xs font-semibold transition-colors ${
                      isSelected
                        ? "bg-primary text-black border-primary"
                        : "bg-[#231F16] text-[#E0D7C6] border-[#332D21] hover:border-[#F5A623] hover:text-[#F5A623]"
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
