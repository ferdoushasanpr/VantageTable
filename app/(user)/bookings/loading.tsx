import React from "react";

export default function Loading(): React.ReactNode {
  return (
    <div className="flex min-h-screen min-h-[100dvh] w-full items-center justify-center overflow-hidden bg-white px-4 dark:bg-dark">
      <div className="relative flex items-center justify-center">
        <div
          role="status"
          aria-label="Loading"
          className="
            h-8 w-8
            xs:h-10 xs:w-10
            sm:h-12 sm:w-12
            md:h-14 md:w-14
            lg:h-16 lg:w-16
            rounded-full
            border-[3px] sm:border-4
            border-slate-200
            border-t-gray-600
            dark:border-slate-700
            dark:border-t-gray-300
            animate-spin
            motion-reduce:animate-none
          "
        />
        <span className="sr-only">Loading...</span>
      </div>
    </div>
  );
}
