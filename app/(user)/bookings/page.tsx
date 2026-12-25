import React from "react";
import {
  Calendar,
  Clock,
  Users,
  Phone,
  User,
} from "lucide-react";
import { getAllReservations } from "@/actions/reserve";
import { Reservation } from "@/types/reservation";

const ReservationListPage = async (): Promise<React.ReactNode> => {
  const reservations = await getAllReservations("newest");

  return (
    <div className="min-h-screen w-full bg-dark-light text-white font-work px-4 py-8 sm:px-6 sm:py-10 md:px-10 md:py-12 lg:px-12">
      <header className="w-full max-w-6xl mx-auto mb-10 sm:mb-12 md:mb-16">
        <h1 className="text-3xl sm:text-4xl md:text-5xl mt-2 tracking-tight leading-tight">
          Upcoming{" "}
          <span className="text-primary">Reservations</span>
        </h1>

        <p className="mt-3 text-sm sm:text-base text-gray-400">
          Manage and view your upcoming reservations.
        </p>
      </header>

      <main className="w-full max-w-4xl mx-auto grid grid-cols-1 gap-4 sm:gap-5 md:gap-6">
        {reservations.length === 0 ? (
          <div className="border border-gray-800 bg-dark rounded-sm p-8 sm:p-12 text-center">
            <Calendar className="mx-auto mb-4 text-gray-500" size={32} />
            <h2 className="text-lg sm:text-xl text-white">
              No reservations found
            </h2>
            <p className="text-sm text-gray-400 mt-2">
              Your upcoming reservations will appear here.
            </p>
          </div>
        ) : (
          reservations.map((res: Reservation) => (
            <div
              key={res.id}
              className="group relative w-full min-w-0 bg-dark border border-gray-800 p-5 sm:p-6 md:p-8 rounded-sm hover:border-[#F3B340]/40 transition-all duration-300 hover:-translate-y-1"
            >
              {/* Status */}
              <div className="flex justify-end mb-5 sm:absolute sm:top-6 sm:right-8 sm:mb-0">
                <div className="flex items-center gap-2">
                  <span
                    className={`text-[10px] sm:text-xs uppercase tracking-widest font-bold ${
                      res.status === "Confirmed"
                        ? "text-green-500"
                        : "text-[#F3B340]"
                    }`}
                  >
                    {res.status}
                  </span>

                  <div
                    className={`w-1.5 h-1.5 rounded-full ${
                      res.status === "Confirmed"
                        ? "bg-green-500"
                        : "bg-primary animate-pulse"
                    }`}
                  />
                </div>
              </div>

              {/* Customer */}
              <div className="flex items-center gap-3 mb-6 sm:mb-8 min-w-0 sm:pr-28">
                <div className="shrink-0 w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center bg-dark group-hover:border-[#F3B340]/50 transition-colors">
                  <User
                    size={18}
                    className="text-gray-400 group-hover:text-[#F3B340] transition-colors"
                  />
                </div>

                <h2 className="text-lg sm:text-xl tracking-wide break-words min-w-0">
                  {res.name}
                </h2>
              </div>

              {/* Reservation Details */}
              <div className="space-y-4 sm:space-y-5">
                <div className="flex items-start gap-3 sm:gap-4 text-gray-400 min-w-0">
                  <Calendar
                    size={16}
                    className="text-primary shrink-0 mt-0.5"
                  />
                  <span className="text-sm sm:text-base font-light tracking-wide break-words min-w-0">
                    {new Date(res.date).toLocaleString()}
                  </span>
                </div>

                <div className="flex items-center gap-3 sm:gap-4 text-gray-400">
                  <Clock size={16} className="text-primary shrink-0" />
                  <span className="text-sm sm:text-base font-light tracking-wide">
                    {res.time}
                  </span>
                </div>

                <div className="flex items-center gap-3 sm:gap-4 text-gray-400">
                  <Users size={16} className="text-primary shrink-0" />
                  <span className="text-sm sm:text-base font-light tracking-wide">
                    {res.guests} Guests
                  </span>
                </div>

                {/* Phone */}
                <div className="flex items-start gap-3 sm:gap-4 text-gray-400 pt-4 border-t border-gray-800 mt-4 group-hover:border-[#F3B340]/20 transition-colors min-w-0">
                  <Phone
                    size={14}
                    className="text-gray-600 shrink-0 mt-0.5"
                  />
                  <span className="text-xs sm:text-sm break-all min-w-0">
                    {res.phone}
                  </span>
                </div>
              </div>
            </div>
          ))
        )}
      </main>
    </div>
  );
};

export default ReservationListPage;
