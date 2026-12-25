"use client";

import { deleteMenu } from "@/actions/menu";
import { deleteReservation } from "@/actions/reserve";
import { Trash2 } from "lucide-react";
import React, { useState } from "react";

export default function DeleteButton({
  id,
  item,
}: {
  id: number;
  item: string;
}): React.ReactNode {
  const [loading, setLoading] = useState(false);

  const handleDelete = async () => {
    if (loading) return;

    try {
      setLoading(true);

      if (item === "reservation") {
        await deleteReservation(id);
      } else if (item === "menu") {
        await deleteMenu(id);
      }
    } catch (error) {
      console.error("Failed to delete item:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleDelete}
      disabled={loading}
      aria-label={`Delete ${item}`}
      title={`Delete ${item}`}
      className="
        inline-flex items-center justify-center
        w-10 h-10 min-w-10
        sm:w-11 sm:h-11
        p-2
        bg-[#231F16]
        border border-[#332D21]
        rounded-lg
        text-light
        hover:text-red-500
        hover:border-red-500
        active:scale-95
        focus-visible:outline-none
        focus-visible:ring-2
        focus-visible:ring-red-500
        disabled:opacity-50
        disabled:cursor-not-allowed
        transition-all duration-200
        touch-manipulation
      "
    >
      <Trash2
        size={18}
        className={loading ? "animate-pulse" : ""}
      />
    </button>
  );
}
