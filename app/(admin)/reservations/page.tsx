import React, { Suspense } from "react";
import {
  Users,
  Search,
  Filter,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ArrowUp,
  ArrowDown,
  ArrowUpDown,
} from "lucide-react";
import PageButton from "@/components/pagebutton";
import StatusBadge from "@/components/status-badge";
import ReservationFilter from "@/components/reservation/reservation-filter";
import ReservationSearch from "@/components/reservation/reservation-search";
import { getPaginatedReservations } from "@/actions/reserve";
import { getNameInitial } from "@/utilities/nameInitial";
import {
  Reservation,
  ReservationDateFilter,
  ReservationSortField,
  ReservationSortOrder,
  ReservationStatusValue,
} from "@/types/reservation";
import { ReservationStatus } from "@/app/generated/prisma/client";
import EditButton from "@/components/buttons/edit-button";
import DeleteButton from "@/components/buttons/delete-button";
import Link from "next/link";

const ITEMS_PER_PAGE = 6;

const getPageNumbers = (
  currentPage: number,
  totalPages: number,
): Array<number | "ellipsis"> => {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, index) => index + 1);
  }

  if (currentPage <= 4) {
    return [1, 2, 3, 4, 5, "ellipsis", totalPages];
  }

  if (currentPage >= totalPages - 3) {
    return [
      1,
      "ellipsis",
      totalPages - 4,
      totalPages - 3,
      totalPages - 2,
      totalPages - 1,
      totalPages,
    ];
  }

  return [
    1,
    "ellipsis",
    currentPage - 1,
    currentPage,
    currentPage + 1,
    "ellipsis",
    totalPages,
  ];
};

const DEFAULT_SORT_FIELD: ReservationSortField = "date";
const DEFAULT_SORT_ORDER: ReservationSortOrder = "desc";

const SORT_FIELD_MAP: Record<string, ReservationSortField> = {
  date: "date",
  newest: "date",
  oldest: "date",
  name: "name",
  phone: "phone",
  time: "time",
  guests: "guests",
  status: "status",
  updatedat: "updatedAt",
  recent: "updatedAt",
};

const INITIAL_SORT_ORDER: Record<ReservationSortField, ReservationSortOrder> = {
  date: "desc",
  name: "asc",
  phone: "asc",
  time: "asc",
  guests: "asc",
  status: "asc",
  updatedAt: "desc",
};

const SORTABLE_COLUMNS: ReadonlyArray<{
  label: string;
  field: Exclude<ReservationSortField, "updatedAt">;
}> = [
  { label: "Customer Name", field: "name" },
  { label: "Phone", field: "phone" },
  { label: "Date", field: "date" },
  { label: "Time", field: "time" },
  { label: "Guests", field: "guests" },
  { label: "Status", field: "status" },
];

const STATUS_FILTER_MAP: Record<string, ReservationStatus> = {
  pending: ReservationStatus.pending,
  confirmed: ReservationStatus.confirmed,
  cancelled: ReservationStatus.cancelled,
  arrived: ReservationStatus.arrived,
};

const DATE_FILTER_MAP: Record<string, ReservationDateFilter> = {
  today: "today",
  upcoming: "upcoming",
  past: "past",
};

const buildReservationsHref = (
  sortBy: ReservationSortField = DEFAULT_SORT_FIELD,
  sortOrder: ReservationSortOrder = DEFAULT_SORT_ORDER,
  search?: string,
  page = 1,
  status?: ReservationStatusValue,
  dateRange?: ReservationDateFilter,
): string => {
  const params = new URLSearchParams();

  if (sortBy !== DEFAULT_SORT_FIELD || sortOrder !== DEFAULT_SORT_ORDER) {
    params.set("sort", sortBy);
    params.set("order", sortOrder);
  }

  if (search) {
    params.set("q", search);
  }

  if (status) {
    params.set("status", status);
  }

  if (dateRange) {
    params.set("date", dateRange);
  }

  if (page > 1) {
    params.set("page", String(page));
  }

  const query = params.toString();
  return query ? `/reservations?${query}` : "/reservations";
};

interface ReservationsPageProps {
  searchParams: Promise<{
    sort?: string | string[];
    order?: string | string[];
    q?: string | string[];
    page?: string | string[];
    status?: string | string[];
    date?: string | string[];
  }>;
}

const ReservationsPage = async ({
  searchParams,
}: ReservationsPageProps): Promise<React.ReactNode> => {
  const resolvedParams = await searchParams;
  const rawSort = Array.isArray(resolvedParams.sort)
    ? resolvedParams.sort[0]
    : resolvedParams.sort;
  const normalizedSort = rawSort?.trim().toLowerCase() ?? "";
  const sortBy: ReservationSortField =
    SORT_FIELD_MAP[normalizedSort] ?? DEFAULT_SORT_FIELD;

  const rawOrder = Array.isArray(resolvedParams.order)
    ? resolvedParams.order[0]
    : resolvedParams.order;
  const normalizedOrder = rawOrder?.trim().toLowerCase() ?? "";
  const sortOrder: ReservationSortOrder =
    normalizedOrder === "asc" || normalizedOrder === "desc"
      ? normalizedOrder
      : normalizedSort === "oldest"
        ? "asc"
        : INITIAL_SORT_ORDER[sortBy];

  const rawQuery = Array.isArray(resolvedParams.q)
    ? resolvedParams.q[0]
    : resolvedParams.q;
  const trimmedQuery = rawQuery?.trim() ?? "";
  const searchParam = trimmedQuery || undefined;

  const rawStatus = Array.isArray(resolvedParams.status)
    ? resolvedParams.status[0]
    : resolvedParams.status;
  const normalizedStatus = rawStatus?.trim().toLowerCase() ?? "";
  const statusParam = STATUS_FILTER_MAP[normalizedStatus];

  const rawDate = Array.isArray(resolvedParams.date)
    ? resolvedParams.date[0]
    : resolvedParams.date;
  const normalizedDate = rawDate?.trim().toLowerCase() ?? "";
  const dateRangeParam = DATE_FILTER_MAP[normalizedDate];

  const rawPage = Array.isArray(resolvedParams.page)
    ? resolvedParams.page[0]
    : resolvedParams.page;
  const parsedPage = Number.parseInt(rawPage ?? "1", 10);
  const requestedPage =
    Number.isFinite(parsedPage) && parsedPage > 0 ? parsedPage : 1;

  const {
    items: reservations,
    totalCount,
    totalPages,
    currentPage,
  } = await getPaginatedReservations({
    sortBy,
    sortOrder,
    search: searchParam,
    status: statusParam,
    dateRange: dateRangeParam,
    page: requestedPage,
    pageSize: ITEMS_PER_PAGE,
  });

  const pageNumbers = getPageNumbers(currentPage, totalPages);
  const startItem =
    totalCount === 0 ? 0 : (currentPage - 1) * ITEMS_PER_PAGE + 1;
  const endItem =
    totalCount === 0
      ? 0
      : (currentPage - 1) * ITEMS_PER_PAGE + reservations.length;
  const hasPreviousPage = currentPage > 1;
  const hasNextPage = currentPage < totalPages;

  return (
    <main className="flex-1 min-w-0 w-full p-4 sm:p-6 lg:p-8 xl:p-10 flex flex-col overflow-x-hidden">

      {/* Header */}
      <header className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 mb-6 sm:mb-8">
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-1">
            Reservations
          </h2>
          <p className="text-light text-sm sm:text-base">
            Manage and monitor all guest bookings.
          </p>
        </div>
      </header>

      {/* Search, Filter & Sort */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-end gap-3 mb-6 sm:mb-8">

        {/* Search */}
        <Suspense
          fallback={
            <div className="relative w-full lg:w-80">
              <Search
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-light"
                size={18}
                aria-hidden="true"
              />
              <input
                type="search"
                defaultValue={trimmedQuery}
                placeholder="Search customer, phone or status..."
                aria-label="Search reservations"
                className="bg-[#1D1912] border border-[#2A2419] rounded-xl py-3 pl-12 pr-10 w-full text-sm text-white focus:outline-none focus:border-[#F5A623] transition-colors"
              />
            </div>
          }
        >
          <ReservationSearch initialQuery={trimmedQuery} />
        </Suspense>

        {/* Filter and Sort */}
        <div className="grid grid-cols-2 sm:flex gap-3 w-full lg:w-auto">

          <Suspense
            fallback={
              <button
                type="button"
                className="bg-[#1D1912] text-[#E0D7C6] border border-[#2A2419] px-3 sm:px-4 py-3 rounded-xl text-sm flex items-center justify-center gap-2"
              >
                <Filter size={16} />
                Filter
              </button>
            }
          >
            <ReservationFilter />
          </Suspense>

          <div className="relative group">
            <button className="bg-[#1D1912] text-[#E0D7C6] border border-[#2A2419] px-3 sm:px-4 py-3 rounded-xl text-sm flex items-center justify-center gap-2 hover:border-[#F5A623] transition-colors w-full whitespace-nowrap">
              Sort by Date
              <ChevronDown size={16} />
            </button>

            <div className="hidden group-hover:block group-focus-within:block absolute right-0 mt-2 w-48 bg-[#1D1912] border border-[#2A2419] rounded-xl shadow-xl z-50 overflow-hidden">
              <div className="py-1">
                <Link
                  href={buildReservationsHref(
                    "date",
                    "desc",
                    searchParam,
                    1,
                    statusParam,
                    dateRangeParam,
                  )}
                  className={`block px-4 py-2.5 text-sm transition-colors hover:bg-[#2A2419] hover:text-[#F5A623] ${
                    sortBy === "date" && sortOrder === "desc"
                      ? "text-[#F5A623] font-semibold"
                      : "text-[#E0D7C6]"
                  }`}
                >
                  Newest First
                </Link>

                <Link
                  href={buildReservationsHref(
                    "date",
                    "asc",
                    searchParam,
                    1,
                    statusParam,
                    dateRangeParam,
                  )}
                  className={`block px-4 py-2.5 text-sm transition-colors hover:bg-[#2A2419] hover:text-[#F5A623] ${
                    sortBy === "date" && sortOrder === "asc"
                      ? "text-[#F5A623] font-semibold"
                      : "text-[#E0D7C6]"
                  }`}
                >
                  Oldest First
                </Link>

                <Link
                  href={buildReservationsHref(
                    "updatedAt",
                    "desc",
                    searchParam,
                    1,
                    statusParam,
                    dateRangeParam,
                  )}
                  className={`block px-4 py-2.5 text-sm transition-colors hover:bg-[#2A2419] hover:text-[#F5A623] ${
                    sortBy === "updatedAt"
                      ? "text-[#F5A623] font-semibold"
                      : "text-[#E0D7C6]"
                  }`}
                >
                  Most Recent Activity
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Reservations Table */}
      <div className="bg-[#1D1912] rounded-2xl sm:rounded-3xl border border-[#2A2419] flex flex-col shadow-2xl mb-8 min-w-0">

        {/* Horizontal scroll on smaller devices */}
        <div className="w-full overflow-x-auto rounded-t-2xl sm:rounded-t-3xl">
          <table className="w-full min-w-[850px] text-left">

            <thead>
              <tr className="border-b border-[#2A2419] text-white text-[11px] uppercase tracking-widest font-bold">
                {SORTABLE_COLUMNS.map(({ label, field }) => {
                  const isActive = sortBy === field;
                  const nextOrder: ReservationSortOrder = isActive
                    ? sortOrder === "asc"
                      ? "desc"
                      : "asc"
                    : INITIAL_SORT_ORDER[field];
                  const href = buildReservationsHref(
                    field,
                    nextOrder,
                    searchParam,
                    1,
                    statusParam,
                    dateRangeParam,
                  );

                  return (
                    <th
                      key={field}
                      aria-sort={
                        isActive
                          ? sortOrder === "asc"
                            ? "ascending"
                            : "descending"
                          : "none"
                      }
                      className="px-4 sm:px-6 lg:px-8 py-5 whitespace-nowrap"
                    >
                      <Link
                        href={href}
                        aria-label={`Sort by ${label} ${nextOrder === "asc" ? "ascending" : "descending"}`}
                        className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-md transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5A623] focus-visible:ring-offset-2 focus-visible:ring-offset-[#1D1912] ${
                          isActive ? "text-primary" : "text-white"
                        }`}
                      >
                        <span>{label}</span>
                        {isActive ? (
                          sortOrder === "asc" ? (
                            <ArrowUp size={13} aria-hidden="true" />
                          ) : (
                            <ArrowDown size={13} aria-hidden="true" />
                          )
                        ) : (
                          <ArrowUpDown
                            size={13}
                            className="opacity-60"
                            aria-hidden="true"
                          />
                        )}
                      </Link>
                    </th>
                  );
                })}
                <th className="px-4 sm:px-6 lg:px-8 py-5 text-right whitespace-nowrap">
                  Actions
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-[#2A2419]">
              {reservations.map((res: Reservation) => (
                <tr
                  key={res.id}
                  className="hover:bg-[#231F16] transition-colors group"
                >
                  <td className="px-4 sm:px-6 lg:px-8 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 shrink-0 rounded-full bg-[#2A2419] flex items-center justify-center text-primary text-xs font-bold border border-[#332D21]">
                        {getNameInitial(res.name)}
                      </div>

                      <span className="font-bold text-white text-sm">
                        {res.name}
                      </span>
                    </div>
                  </td>

                  <td className="px-4 sm:px-6 lg:px-8 py-4 text-sm text-light whitespace-nowrap">
                    {res.phone}
                  </td>

                  <td className="px-4 sm:px-6 lg:px-8 py-4 text-sm text-light whitespace-nowrap">
                    {new Date(res.date).toLocaleDateString()}
                  </td>

                  <td className="px-4 sm:px-6 lg:px-8 py-4 text-sm text-light whitespace-nowrap">
                    {res.time}
                  </td>

                  <td className="px-4 sm:px-6 lg:px-8 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-2 text-sm text-light">
                      <Users size={14} />
                      {res.guests}
                    </div>
                  </td>

                  <td className="px-4 sm:px-6 lg:px-8 py-4 whitespace-nowrap">
                    <StatusBadge type={res.status} />
                  </td>

                  <td className="px-4 sm:px-6 lg:px-8 py-4 text-right whitespace-nowrap">
                    <div className="flex justify-end gap-3 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
                      <EditButton id={res.id} />
                      <DeleteButton id={res.id} item="reservation" />
                    </div>
                  </td>
                </tr>
              ))}

              {reservations.length === 0 && (
                <tr>
                  <td
                    colSpan={7}
                    className="px-4 py-12 text-center text-light text-sm"
                  >
                    <p>
                      {searchParam || statusParam || dateRangeParam
                        ? "No reservations found matching your current search or filters."
                        : "No reservations found."}
                    </p>
                    {(searchParam || statusParam || dateRangeParam) && (
                      <Link
                        href={buildReservationsHref(sortBy, sortOrder)}
                        className="inline-block mt-3 text-xs font-semibold text-primary hover:underline"
                      >
                        Reset search &amp; filters
                      </Link>
                    )}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <footer className="p-4 sm:p-6 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 border-t border-[#2A2419] bg-[#1D1912]/50 rounded-b-2xl sm:rounded-b-3xl">

          <p className="text-xs text-light text-center sm:text-left whitespace-nowrap">
            {totalCount === 0
              ? "Showing 0 reservations"
              : `Showing ${startItem} to ${endItem} of ${totalCount} ${totalCount === 1 ? "reservation" : "reservations"}`}
          </p>

          <nav
            aria-label="Reservations pagination"
            className="flex items-center justify-center gap-1 sm:gap-2 overflow-x-auto max-w-full"
          >
            {hasPreviousPage ? (
              <Link
                href={buildReservationsHref(
                  sortBy,
                  sortOrder,
                  searchParam,
                  currentPage - 1,
                  statusParam,
                  dateRangeParam,
                )}
                aria-label="Previous page"
                className="p-2 rounded-full hover:bg-[#231F16] text-light hover:text-white transition-colors shrink-0"
              >
                <ChevronLeft size={18} />
              </Link>
            ) : (
              <button
                type="button"
                disabled
                aria-label="Previous page"
                className="p-2 rounded-full text-light/40 cursor-not-allowed shrink-0"
              >
                <ChevronLeft size={18} />
              </button>
            )}

            {pageNumbers.map((page, index) =>
              page === "ellipsis" ? (
                <span
                  key={`ellipsis-${index}`}
                  className="text-light px-1 sm:px-2 text-sm select-none"
                >
                  ...
                </span>
              ) : (
                <PageButton
                  key={page}
                  href={buildReservationsHref(
                    sortBy,
                    sortOrder,
                    searchParam,
                    page,
                    statusParam,
                    dateRangeParam,
                  )}
                  active={page === currentPage}
                >
                  {page}
                </PageButton>
              ),
            )}

            {hasNextPage ? (
              <Link
                href={buildReservationsHref(
                  sortBy,
                  sortOrder,
                  searchParam,
                  currentPage + 1,
                  statusParam,
                  dateRangeParam,
                )}
                aria-label="Next page"
                className="p-2 rounded-full hover:bg-[#231F16] text-light hover:text-white transition-colors shrink-0"
              >
                <ChevronRight size={18} />
              </Link>
            ) : (
              <button
                type="button"
                disabled
                aria-label="Next page"
                className="p-2 rounded-full text-light/40 cursor-not-allowed shrink-0"
              >
                <ChevronRight size={18} />
              </button>
            )}
          </nav>
        </footer>
      </div>
    </main>
  );
};

export default ReservationsPage;
