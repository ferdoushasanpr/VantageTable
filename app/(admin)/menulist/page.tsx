import React, { Suspense } from "react";
import {
  Search,
  Plus,
  Edit2,
  ChevronLeft,
  ChevronRight,
  ArrowUp,
  ArrowDown,
  ArrowUpDown,
} from "lucide-react";
import FilterTab from "@/components/filtertab";
import MenuSearch from "@/components/menu/menu-search";
import MenuSort from "@/components/menu/menu-sort";
import PageButton from "@/components/pagebutton";
import { fetchPaginatedMenu, getCountFoods } from "@/actions/menu";
import Image from "next/image";
import Link from "next/link";
import { Menuitem, MenuSortField, MenuSortOrder } from "@/types/menu";
import DeleteButton from "@/components/buttons/delete-button";

const ITEMS_PER_PAGE = 6;

const FILTER_OPTIONS = [
  { label: "All Menu", value: "all" },
  { label: "Appetizers", value: "Appetizers" },
  { label: "Mains", value: "Mains" },
  { label: "Desserts", value: "Desserts" },
  { label: "Drinks", value: "Drinks" },
  { label: "Specialties", value: "Specialties" },
] as const;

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

const DEFAULT_SORT_FIELD: MenuSortField = "createdAt";
const DEFAULT_SORT_ORDER: MenuSortOrder = "desc";

const SORT_FIELD_MAP: Record<string, MenuSortField> = {
  createdat: "createdAt",
  name: "name",
  cat: "cat",
  price: "price",
  status: "status",
};

const INITIAL_SORT_ORDER: Record<MenuSortField, MenuSortOrder> = {
  createdAt: "desc",
  name: "asc",
  cat: "asc",
  price: "asc",
  status: "desc",
};

const SORTABLE_COLUMNS: ReadonlyArray<{
  label: string;
  field: Exclude<MenuSortField, "createdAt">;
}> = [
  { label: "Product Name", field: "name" },
  { label: "Category", field: "cat" },
  { label: "Price", field: "price" },
  { label: "Status", field: "status" },
];

const buildMenulistHref = (
  category: string | undefined,
  page: number,
  search: string | undefined,
  sortBy: MenuSortField = DEFAULT_SORT_FIELD,
  sortOrder: MenuSortOrder = DEFAULT_SORT_ORDER,
): string => {
  const params = new URLSearchParams();

  if (category) {
    params.set("category", category);
  }

  if (search) {
    params.set("q", search);
  }

  if (sortBy !== DEFAULT_SORT_FIELD || sortOrder !== DEFAULT_SORT_ORDER) {
    params.set("sort", sortBy);
    params.set("order", sortOrder);
  }

  if (page > 1) {
    params.set("page", String(page));
  }

  const query = params.toString();
  return query ? `/menulist?${query}` : "/menulist";
};

interface MenulistPageProps {
  searchParams: Promise<{
    category?: string | string[];
    page?: string | string[];
    q?: string | string[];
    sort?: string | string[];
    order?: string | string[];
  }>;
}

const MenulistPage = async ({
  searchParams,
}: MenulistPageProps): Promise<React.ReactNode> => {
  const resolvedParams = await searchParams;
  const rawCategory = Array.isArray(resolvedParams.category)
    ? resolvedParams.category[0]
    : resolvedParams.category;
  const trimmedCategory = rawCategory?.trim() ?? "";
  const normalizedCategory = trimmedCategory.toLowerCase();
  const isAllCategory =
    !normalizedCategory ||
    normalizedCategory === "all" ||
    normalizedCategory === "all menu";
  const activeFilterValue = isAllCategory
    ? "all"
    : normalizedCategory === "main course"
      ? "mains"
      : normalizedCategory;

  const rawQuery = Array.isArray(resolvedParams.q)
    ? resolvedParams.q[0]
    : resolvedParams.q;
  const trimmedQuery = rawQuery?.trim() ?? "";
  const searchParam = trimmedQuery || undefined;

  const rawSort = Array.isArray(resolvedParams.sort)
    ? resolvedParams.sort[0]
    : resolvedParams.sort;
  const normalizedSort = rawSort?.trim().toLowerCase() ?? "";
  const sortBy: MenuSortField =
    SORT_FIELD_MAP[normalizedSort] ?? DEFAULT_SORT_FIELD;

  const rawOrder = Array.isArray(resolvedParams.order)
    ? resolvedParams.order[0]
    : resolvedParams.order;
  const normalizedOrder = rawOrder?.trim().toLowerCase() ?? "";
  const sortOrder: MenuSortOrder =
    normalizedOrder === "asc" || normalizedOrder === "desc"
      ? normalizedOrder
      : INITIAL_SORT_ORDER[sortBy];

  const rawPage = Array.isArray(resolvedParams.page)
    ? resolvedParams.page[0]
    : resolvedParams.page;
  const parsedPage = Number.parseInt(rawPage ?? "1", 10);
  const requestedPage =
    Number.isFinite(parsedPage) && parsedPage > 0 ? parsedPage : 1;

  const categoryParam = isAllCategory ? undefined : trimmedCategory;
  const isFiltered = Boolean(categoryParam || searchParam);

  const [paginatedMenu, totalFoods] = await Promise.all([
    fetchPaginatedMenu({
      category: categoryParam,
      search: searchParam,
      page: requestedPage,
      pageSize: ITEMS_PER_PAGE,
      sortBy,
      sortOrder,
    }),
    getCountFoods(),
  ]);

  const {
    items: menuItems,
    totalCount,
    totalPages,
    currentPage,
  } = paginatedMenu;
  const pageNumbers = getPageNumbers(currentPage, totalPages);
  const startItem =
    totalCount === 0 ? 0 : (currentPage - 1) * ITEMS_PER_PAGE + 1;
  const endItem =
    totalCount === 0
      ? 0
      : (currentPage - 1) * ITEMS_PER_PAGE + menuItems.length;
  const hasPreviousPage = currentPage > 1;
  const hasNextPage = currentPage < totalPages;

  return (
    <main className="flex-1 min-w-0 w-full p-4 sm:p-6 lg:p-8 xl:p-10 flex flex-col">

      {/* Header */}
      <header className="flex flex-col xl:flex-row xl:justify-between xl:items-center gap-5 mb-8">

        {/* Title */}
        <div className="flex items-center gap-3">
          <h2 className="text-xl sm:text-2xl font-bold text-white whitespace-nowrap">
            Food Menu
          </h2>

          <span className="bg-[#231F16] text-primary text-xs px-3 py-1 rounded-full border border-[#F5A623]/20 whitespace-nowrap">
            {totalFoods} Items
          </span>
        </div>

        {/* Search and Add Button */}
        <div className="flex flex-col sm:flex-row gap-3 w-full xl:w-auto">

          <Suspense
            fallback={
              <div className="relative w-full sm:flex-1 xl:w-72">
                <Search
                  className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-light"
                  size={18}
                  aria-hidden="true"
                />
                <input
                  type="search"
                  defaultValue={trimmedQuery}
                  placeholder="Search menu items..."
                  aria-label="Search menu items"
                  className="bg-[#1D1912] border border-[#2A2419] rounded-xl py-3 pl-12 pr-10 w-full text-sm text-white focus:outline-none focus:border-[#F5A623] transition-colors"
                />
              </div>
            }
          >
            <MenuSearch initialQuery={trimmedQuery} />
          </Suspense>

          <Link
            href="/addmenu"
            className="bg-primary text-black px-5 py-3 rounded-xl font-bold text-sm flex items-center justify-center gap-2 hover:bg-[#d98f1d] transition-all whitespace-nowrap w-full sm:w-auto"
          >
            <Plus size={18} />
            Add New Item
          </Link>
        </div>
      </header>

      {/* Category Filters & Sort */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3 sm:gap-4 mb-6 sm:mb-8">
        <div className="flex gap-3 overflow-x-auto pb-2 lg:pb-0 scrollbar-hide">
          {FILTER_OPTIONS.map((option) => {
            const isActive = activeFilterValue === option.value.toLowerCase();
            const href = buildMenulistHref(
              option.value === "all" ? undefined : option.value,
              1,
              searchParam,
              sortBy,
              sortOrder,
            );

            return (
              <div key={option.value} className="shrink-0">
                <FilterTab label={option.label} href={href} active={isActive} />
              </div>
            );
          })}
        </div>

        <Suspense
          fallback={
            <div
              aria-hidden="true"
              className="w-full sm:w-56 h-[38px] sm:h-[42px] bg-[#1D1912] border border-[#2A2419] rounded-xl shrink-0"
            />
          }
        >
          <MenuSort sortBy={sortBy} sortOrder={sortOrder} />
        </Suspense>
      </div>

      {/* Table Container */}
      <div className="bg-[#1D1912] rounded-2xl sm:rounded-3xl border border-[#2A2419] overflow-hidden flex flex-col flex-1 shadow-2xl min-w-0">

        {/* Responsive Table Scroll */}
        <div className="w-full overflow-x-auto">
          <table className="w-full min-w-[850px] text-left">

            <thead>
              <tr className="border-b border-[#2A2419] text-light text-[11px] uppercase tracking-widest font-bold">
                <th className="px-5 sm:px-8 py-5">Image</th>
                {SORTABLE_COLUMNS.map(({ label, field }) => {
                  const isActive = sortBy === field;
                  const nextOrder: MenuSortOrder = isActive
                    ? sortOrder === "asc"
                      ? "desc"
                      : "asc"
                    : INITIAL_SORT_ORDER[field];
                  const href = buildMenulistHref(
                    categoryParam,
                    1,
                    searchParam,
                    field,
                    nextOrder,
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
                      className="px-5 sm:px-8 py-5"
                    >
                      <Link
                        href={href}
                        aria-label={`Sort by ${label} ${nextOrder === "asc" ? "ascending" : "descending"}`}
                        className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-md transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5A623] focus-visible:ring-offset-2 focus-visible:ring-offset-[#1D1912] ${
                          isActive ? "text-primary" : "text-light"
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
                <th className="px-5 sm:px-8 py-5 text-right">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-[#2A2419]">
              {menuItems &&
                menuItems.map((item: Menuitem) => (
                  <tr
                    key={item.id}
                    className="hover:bg-[#231F16] transition-colors group"
                  >
                    {/* Image */}
                    <td className="px-5 sm:px-8 py-4">
                      <Image
                        src={item.image}
                        width={80}
                        height={80}
                        alt={item.name}
                        className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl object-cover border border-[#2A2419]"
                      />
                    </td>

                    {/* Product Name */}
                    <td className="px-5 sm:px-8 py-4">
                      <p className="font-bold text-white text-sm whitespace-nowrap">
                        {item.name}
                      </p>

                      <p className="text-xs text-light mt-1 max-w-[220px] truncate">
                        {item.desc}
                      </p>
                    </td>

                    {/* Category */}
                    <td className="px-5 sm:px-8 py-4 text-sm text-light whitespace-nowrap">
                      {item.cat}
                    </td>

                    {/* Price */}
                    <td className="px-5 sm:px-8 py-4 font-bold text-primary whitespace-nowrap">
                      ${item.price}
                    </td>

                    {/* Status */}
                    <td className="px-5 sm:px-8 py-4">
                      <div className="flex items-center gap-2 whitespace-nowrap">
                        <div
                          className={`w-2 h-2 rounded-full shrink-0 ${
                            item.status
                              ? "bg-green-500"
                              : "bg-red-500"
                          }`}
                        />

                        <span
                          className={`text-xs font-semibold ${
                            item.status
                              ? "text-green-500"
                              : "text-red-500"
                          }`}
                        >
                          {item.status ? "In Stock" : "Out of Stock"}
                        </span>
                      </div>
                    </td>

                    {/* Actions */}
                    <td className="px-5 sm:px-8 py-4">
                      <div className="flex justify-end gap-2 sm:gap-3 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">

                        <Link
                          href={`/updatemenu?id=${item.id}`}
                          aria-label={`Edit ${item.name}`}
                          className="p-2.5 bg-[#231F16] border border-[#332D21] rounded-lg text-light hover:text-primary hover:border-primary transition-all"
                        >
                          <Edit2 size={16} />
                        </Link>

                        <DeleteButton id={item.id} item="menu" />

                      </div>
                    </td>
                  </tr>
                ))}

              {menuItems.length === 0 && (
                <tr>
                  <td
                    colSpan={6}
                    className="px-5 sm:px-8 py-12 text-center text-light text-sm"
                  >
                    {categoryParam && searchParam
                      ? `No menu items found in "${categoryParam}" matching "${searchParam}".`
                      : searchParam
                        ? `No menu items found matching "${searchParam}".`
                        : categoryParam
                          ? `No menu items found in "${categoryParam}".`
                          : "No menu items found."}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <footer className="mt-auto p-4 sm:p-6 border-t border-[#2A2419] flex flex-col sm:flex-row justify-between items-center gap-4 bg-[#1D1912]">

          <p className="text-xs text-light text-center sm:text-left whitespace-nowrap">
            {totalCount === 0
              ? isFiltered
                ? `Showing 0 of ${totalFoods} items`
                : "Showing 0 items"
              : `Showing ${startItem} to ${endItem} of ${totalCount} items`}
          </p>

          <nav
            aria-label="Menu pagination"
            className="flex items-center gap-1 sm:gap-2 overflow-x-auto max-w-full"
          >
            {hasPreviousPage ? (
              <Link
                href={buildMenulistHref(
                  categoryParam,
                  currentPage - 1,
                  searchParam,
                  sortBy,
                  sortOrder,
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
                  href={buildMenulistHref(
                    categoryParam,
                    page,
                    searchParam,
                    sortBy,
                    sortOrder,
                  )}
                  active={page === currentPage}
                >
                  {page}
                </PageButton>
              ),
            )}

            {hasNextPage ? (
              <Link
                href={buildMenulistHref(
                  categoryParam,
                  currentPage + 1,
                  searchParam,
                  sortBy,
                  sortOrder,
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

export default MenulistPage;
