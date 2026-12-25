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
    <div className="flex min-h-screen w-full overflow-x-hidden bg-[#120F08] font-work text-[#E0D7C6]">
      {!isLoginPage && <Sidebar />}

      <main
        className={`
          min-w-0 flex-1
          w-full
          ${!isLoginPage ? "min-h-screen" : ""}
        `}
      >
        {children}
      </main>
    </div>
  );
}
