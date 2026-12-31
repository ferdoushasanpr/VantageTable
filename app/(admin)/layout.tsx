"use client";

import Sidebar from "@/components/sidebar/sidebar";
import { usePathname } from "next/navigation";
import React from "react";

export default function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const pathname = usePathname();
  const isLoginPage = pathname === "/login";

  return (
    <div
      className={`flex w-full bg-[#120F08] font-work text-[#E0D7C6] ${
        isLoginPage
          ? "min-h-screen overflow-x-hidden"
          : "h-screen overflow-hidden"
      }`}
    >
      {!isLoginPage && <Sidebar />}

      <main
        className={`
          min-w-0 flex-1
          w-full
          ${!isLoginPage ? "h-full overflow-y-auto overflow-x-hidden" : ""}
        `}
      >
        {children}
      </main>
    </div>
  );
}
