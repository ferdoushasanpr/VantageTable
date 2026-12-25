"use client";

import { updateReservationStatus } from "@/actions/reserve";
import { Edit2, Loader2 } from "lucide-react";
import React, { useState } from "react";
import { ReservationStatus } from "@/app/generated/prisma/client";

export default function EditButton({ id }: { id: number }) {
  const [showStatus, setShowStatus] = useState(false);
  const [status, setStatus] = useState<ReservationStatus>("pending");
  const [loading, setLoading] = useState(false);

  const updateStatusHandler = async (
    e: React.ChangeEvent<HTMLSelectElement>
  ) => {
    const value = e.target.value as ReservationStatus;

    try {
      setLoading(true);
      await updateReservationStatus(id, value);
      setStatus(value);
      setShowStatus(false);
    } catch (error) {
      console.error("Failed to update reservation status:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative flex items-center gap-2">
      {showStatus && (
        <div className="absolute right-0 top-full z-50 mt-2 w-40 sm:w-44">
          <select
            value={status}
            onChange={updateStatusHandler}
            disabled={loading}
            className="w-full rounded-lg border border-[#332D21] bg-[#231F16] p-2.5 text-sm text-light outline-none transition-all hover:border-primary focus:border-primary focus:ring-1 focus:ring-primary disabled:opacity-50"
          >
            <option value="pending">Pending</option>
            <option value="confirmed">Confirmed</option>
            <option value="cancelled">Cancelled</option>
            <option value="arrived">Arrived</option>
          </select>
        </div>
      )}

      <button
        type="button"
        onClick={() => setShowStatus((prev) => !prev)}
        disabled={loading}
        aria-label="Edit reservation status"
        aria-expanded={showStatus}
        className="flex min-h-10 min-w-10 items-center justify-center rounded-lg border border-[#332D21] bg-[#231F16] p-2 text-light transition-all hover:border-primary hover:text-primary active:scale-95 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {loading ? (
          <Loader2 size={16} className="animate-spin" />
        ) : (
          <Edit2 size={16} />
        )}
      </button>
    </div>
  );
}
