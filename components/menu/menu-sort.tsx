"use client";

import { MenuSortField, MenuSortOrder } from "@/types/menu";
import { ArrowUpDown, ChevronDown } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import React from "react";

interface MenuSortProps {
  sortBy: MenuSortField;
  sortOrder: MenuSortOrder;
}

const SORT_OPTIONS: ReadonlyArray<{
  value: `${MenuSortField}:${MenuSortOrder}`;
  label: string;
}> = [
  { value: "createdAt:desc", label: "Newest First" },
  { value: "createdAt:asc", label: "Oldest First" },
  { value: "name:asc", label: "Name (A–Z)" },
  { value: "name:desc", label: "Name (Z–A)" },
  { value: "cat:asc", label: "Category (A–Z)" },
  { value: "cat:desc", label: "Category (Z–A)" },
  { value: "price:asc", label: "Price (Low to High)" },
  { value: "price:desc", label: "Price (High to Low)" },
  { value: "status:desc", label: "Status (In Stock First)" },
  { value: "status:asc", label: "Status (Out of Stock First)" },
];

export default function MenuSort({
  sortBy,
  sortOrder,
}: MenuSortProps): React.ReactNode {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const currentValue = `${sortBy}:${sortOrder}` as `${MenuSortField}:${MenuSortOrder}`;

  const handleChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const [nextSort, nextOrder] = event.target.value.split(":") as [
      MenuSortField,
      MenuSortOrder,
    ];

    const params = new URLSearchParams(searchParams.toString());

    if (nextSort === "createdAt" && nextOrder === "desc") {
      params.delete("sort");
      params.delete("order");
    } else {
      params.set("sort", nextSort);
      params.set("order", nextOrder);
    }

    params.delete("page");

    const queryString = params.toString();
    const targetUrl = queryString ? `${pathname}?${queryString}` : pathname;
    router.replace(targetUrl, { scroll: false });
  };

  return (
    <div className="relative w-full sm:w-auto shrink-0">
      <ArrowUpDown
        className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-light"
        size={15}
        aria-hidden="true"
      />

      <select
        value={currentValue}
        onChange={handleChange}
        aria-label="Sort menu items"
        className="w-full sm:w-56 appearance-none bg-[#1D1912] border border-[#2A2419] rounded-xl py-2.5 pl-10 pr-9 text-xs sm:text-sm font-semibold text-white hover:border-[#F5A623] focus:outline-none focus:border-[#F5A623] transition-colors cursor-pointer"
      >
        {SORT_OPTIONS.map((option) => (
          <option
            key={option.value}
            value={option.value}
            className="bg-[#1D1912] text-white"
          >
            {option.label}
          </option>
        ))}
      </select>

      <ChevronDown
        className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-light"
        size={16}
        aria-hidden="true"
      />
    </div>
  );
}
