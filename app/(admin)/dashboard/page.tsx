import React from "react";
import { Search, Bell } from "lucide-react";
import StatCard from "@/components/statcard";
import {
  getCountReservations,
  getLatestReservations,
} from "@/actions/reserve";
import Link from "next/link";
import { Reservation } from "@/types/reservation";
import { getCountFoods, getLatestFoods } from "@/actions/menu";
import Image from "next/image";

const DashboardPage = async (): Promise<React.ReactNode> => {
  const [reservations, foods, totalReservationsCountData, totalFoods] =
    await Promise.all([
      getLatestReservations(),
      getLatestFoods(),
      getCountReservations(),
      getCountFoods(),
    ]);

  const totalReservations = totalReservationsCountData.totalReservations;
  const totalPendingReservations =
    totalReservationsCountData.totalPendingReservations;
  const totalConfirmedGuests =
    totalReservationsCountData.totalConfirmedGuests;

  return (
    <main className="min-w-0 flex-1 overflow-y-auto overflow-x-hidden p-4 sm:p-6 lg:p-8">
      {/* Header */}
      <header className="mb-8 flex flex-col gap-5 xl:mb-10 xl:flex-row xl:items-start xl:justify-between">
        <div>
          <h2 className="text-2xl font-bold sm:text-3xl">
            Dashboard Overview
          </h2>
          <p className="mt-1 text-sm text-stone-500 sm:text-base">
            Welcome back, Marco. Here&apos;s what&apos;s happening today.
          </p>
        </div>

        <div className="flex w-full items-center gap-3 sm:gap-4 xl:w-auto">
          <div className="relative min-w-0 flex-1 xl:w-80 xl:flex-none">
            <Search
              className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-500"
              size={18}
            />
            <input
              type="text"
              placeholder="Search orders, guests..."
              className="w-full rounded-full border border-stone-800 bg-[#1a1610] py-2.5 pl-12 pr-4 text-sm text-white placeholder:font-work placeholder:text-stone-500 transition-all focus:border-[#f2a922]/50 focus:outline-none sm:pr-6"
            />
          </div>

          <button
            type="button"
            aria-label="Notifications"
            className="shrink-0 rounded-full border border-stone-800 bg-[#1a1610] p-2.5 text-stone-400 transition-colors hover:text-[#f2a922]"
          >
            <Bell size={20} />
          </button>
        </div>
      </header>

      {/* Statistics Cards */}
      <section className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6 xl:mb-10">
        <StatCard
          title="Total Food Items"
          value={`${totalFoods}`}
        />
        <StatCard
          title="Total Reservations"
          value={`${totalReservations}`}
        />
        <StatCard
          title="Total Guests"
          value={`${totalConfirmedGuests}`}
        />
        <StatCard
          title="Pending Requests"
          value={`${totalPendingReservations}`}
        />
      </section>

      {/* Recent Foods */}
      <section className="mb-8 min-w-0 overflow-hidden rounded-2xl border border-stone-800/50 bg-[#1a1610] p-4 sm:rounded-3xl sm:p-6 xl:mb-10">
        <div className="mb-6 flex flex-col gap-3 sm:mb-8 sm:flex-row sm:items-center sm:justify-between">
          <h3 className="text-lg font-bold sm:text-xl">
            Top 6 Recent Foods
          </h3>

          <Link
            href="/menulist"
            className="w-fit text-sm font-medium text-primary hover:underline"
          >
            View All Foods
          </Link>
        </div>

        {/* Responsive Table */}
        <div className="w-full overflow-x-auto">
          <table className="w-full min-w-[650px] text-left">
            <thead>
              <tr className="border-b border-stone-800 text-[11px] uppercase tracking-widest text-stone-500">
                <th className="whitespace-nowrap pb-4 font-medium">
                  Food Name
                </th>
                <th className="whitespace-nowrap pb-4 font-medium">
                  Category
                </th>
                <th className="whitespace-nowrap pb-4 font-medium">
                  Price
                </th>
                <th className="whitespace-nowrap pb-4 font-medium">
                  Added
                </th>
                <th className="whitespace-nowrap pb-4 text-right font-medium">
                  Status
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-stone-800/50">
              {foods.map((food) => (
                <tr
                  key={food.id}
                  className="group transition-colors hover:bg-stone-800/20"
                >
                  <td className="whitespace-nowrap py-4">
                    <div className="flex items-center gap-3">
                      <Image
                        src={food.image}
                        width={32}
                        height={32}
                        alt={food.name}
                        className="h-8 w-8 shrink-0 rounded-lg object-cover border border-stone-800"
                      />
                      <span className="text-sm font-semibold">
                        {food.name}
                      </span>
                    </div>
                  </td>

                  <td className="whitespace-nowrap py-4 text-sm text-stone-400">
                    <span className="rounded-md bg-[#241e15] px-2 py-1">
                      {food.cat}
                    </span>
                  </td>

                  <td className="whitespace-nowrap py-4 text-sm font-semibold text-primary">
                    ${food.price}
                  </td>

                  <td className="whitespace-nowrap py-4 text-sm text-stone-400">
                    {new Date(food.createdAt).toLocaleDateString()}
                  </td>

                  <td className="whitespace-nowrap py-4 text-right text-[11px] font-bold tracking-tighter">
                    <span
                      className={
                        food.status ? "text-green-500" : "text-red-500"
                      }
                    >
                      {food.status ? "In Stock" : "Out of Stock"}
                    </span>
                  </td>
                </tr>
              ))}

              {foods.length === 0 && (
                <tr>
                  <td
                    colSpan={5}
                    className="py-10 text-center text-sm text-stone-500"
                  >
                    No recent foods found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <p className="mt-3 text-xs text-stone-600 sm:hidden">
          Swipe horizontally to view all food details.
        </p>
      </section>

      {/* Recent Reservations */}
      <section className="min-w-0 overflow-hidden rounded-2xl border border-stone-800/50 bg-[#1a1610] p-4 sm:rounded-3xl sm:p-6">
        <div className="mb-6 flex flex-col gap-3 sm:mb-8 sm:flex-row sm:items-center sm:justify-between">
          <h3 className="text-lg font-bold sm:text-xl">
            Top 6 Recent Reservations
          </h3>

          <Link
            href="/reservations"
            className="w-fit text-sm font-medium text-primary hover:underline"
          >
            View All Reservations
          </Link>
        </div>

        {/* Responsive Table */}
        <div className="w-full overflow-x-auto">
          <table className="w-full min-w-[650px] text-left">
            <thead>
              <tr className="border-b border-stone-800 text-[11px] uppercase tracking-widest text-stone-500">
                <th className="whitespace-nowrap pb-4 font-medium">
                  Guest Name
                </th>
                <th className="whitespace-nowrap pb-4 font-medium">
                  Date
                </th>
                <th className="whitespace-nowrap pb-4 font-medium">
                  Time
                </th>
                <th className="whitespace-nowrap pb-4 font-medium">
                  Guests
                </th>
                <th className="whitespace-nowrap pb-4 text-right font-medium">
                  Status
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-stone-800/50">
              {reservations.map((res: Reservation) => (
                <tr
                  key={res.id}
                  className="group transition-colors hover:bg-stone-800/20"
                >
                  <td className="whitespace-nowrap py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#3d3324] text-[10px] font-bold text-primary">
                        {res.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </div>
                      <span className="text-sm font-semibold">
                        {res.name}
                      </span>
                    </div>
                  </td>

                  <td className="whitespace-nowrap py-4 text-sm text-stone-400">
                    {new Date(res.date).toLocaleString()}
                  </td>

                  <td className="whitespace-nowrap py-4 text-sm text-stone-400">
                    {res.time}
                  </td>

                  <td className="whitespace-nowrap py-4 text-sm text-stone-400">
                    <span className="rounded-md bg-[#241e15] px-2 py-1">
                      {res.guests} Guests
                    </span>
                  </td>

                  <td className="whitespace-nowrap py-4 text-right text-[11px] font-bold tracking-tighter">
                    {res.status}
                  </td>
                </tr>
              ))}

              {reservations.length === 0 && (
                <tr>
                  <td
                    colSpan={5}
                    className="py-10 text-center text-sm text-stone-500"
                  >
                    No recent reservations found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <p className="mt-3 text-xs text-stone-600 sm:hidden">
          Swipe horizontally to view all reservation details.
        </p>
      </section>
    </main>
  );
};

export default DashboardPage;
