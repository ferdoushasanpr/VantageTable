import React from "react";

export default function Loading(): React.ReactNode {
  return (
    <main
      className="
        flex min-h-screen min-h-[100dvh]
        w-full items-center justify-center
        bg-white dark:bg-dark
        px-4 py-6
      "
      role="status"
      aria-label="Loading"
    >
      <div className="relative flex items-center justify-center">
        <div
          className="
            h-8 w-8
            rounded-full
            border-[3px]
            border-slate-200
            border-t-gray-600
            animate-spin
            sm:h-10 sm:w-10
            sm:border-4
            md:h-12 md:w-12
            lg:h-14 lg:w-14
          "
          aria-hidden="true"
        />

        <span className="sr-only">Loading...</span>
      </div>
    </main>
  );
}
