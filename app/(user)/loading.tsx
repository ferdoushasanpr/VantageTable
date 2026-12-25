import React from "react";

export default function Loading(): React.ReactNode {
  return (
    <div className="flex min-h-[100dvh] w-full items-center justify-center overflow-hidden bg-white px-4 py-6 dark:bg-dark">
      <div className="flex items-center justify-center">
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
            border-4
            border-slate-200
            border-t-gray-600
            animate-spin
            motion-reduce:animate-none
          "
        />
        <span className="sr-only">Loading...</span>
      </div>
    </div>
  );
}
