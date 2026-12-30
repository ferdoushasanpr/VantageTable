"use client";

import { Search, X } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import React, { useCallback, useEffect, useRef, useState } from "react";

interface ReservationSearchProps {
  initialQuery?: string;
}

const SEARCH_DEBOUNCE_MS = 300;

export default function ReservationSearch({
  initialQuery = "",
}: ReservationSearchProps): React.ReactNode {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const urlQuery = (searchParams.get("q") ?? "").trim();

  const [query, setQuery] = useState(initialQuery);
  const [prevUrlQuery, setPrevUrlQuery] = useState(urlQuery);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  if (urlQuery !== prevUrlQuery) {
    setPrevUrlQuery(urlQuery);
    if (query.trim() === prevUrlQuery) {
      setQuery(urlQuery);
    }
  }

  const updateSearchParam = useCallback(
    (nextQuery: string) => {
      const trimmed = nextQuery.trim();
      const params = new URLSearchParams(searchParams.toString());

      if (trimmed) {
        params.set("q", trimmed);
      } else {
        params.delete("q");
      }

      params.delete("page");

      const queryString = params.toString();
      const targetUrl = queryString ? `${pathname}?${queryString}` : pathname;
      router.replace(targetUrl, { scroll: false });
    },
    [pathname, router, searchParams],
  );

  useEffect(() => {
    const trimmed = query.trim();

    if (trimmed === urlQuery) {
      return;
    }

    debounceRef.current = setTimeout(() => {
      updateSearchParam(trimmed);
    }, SEARCH_DEBOUNCE_MS);

    return () => {
      if (debounceRef.current) {
        clearTimeout(debounceRef.current);
      }
    };
  }, [query, urlQuery, updateSearchParam]);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (debounceRef.current) {
      clearTimeout(debounceRef.current);
    }

    updateSearchParam(query);
  };

  const handleClear = () => {
    if (debounceRef.current) {
      clearTimeout(debounceRef.current);
    }

    setQuery("");

    if (urlQuery !== "") {
      updateSearchParam("");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      role="search"
      className="relative w-full lg:w-80"
    >
      <Search
        className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-light"
        size={18}
        aria-hidden="true"
      />

      <input
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Search customer, phone or status..."
        aria-label="Search reservations"
        className="bg-[#1D1912] border border-[#2A2419] rounded-xl py-3 pl-12 pr-10 w-full text-sm text-white focus:outline-none focus:border-[#F5A623] transition-colors [&::-webkit-search-cancel-button]:hidden"
      />

      {query.length > 0 && (
        <button
          type="button"
          onClick={handleClear}
          aria-label="Clear search"
          className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-light hover:text-white transition-colors rounded-md"
        >
          <X size={16} />
        </button>
      )}
    </form>
  );
}
