"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  CalendarDays,
  LayoutDashboard,
  LogOut,
  PlusCircle,
  Settings,
  UtensilsCrossed,
  Menu,
  X,
} from "lucide-react";

import NavIcon from "@/assets/icons/Icon.png";
import NavItem from "./sidebar-navitem";
import { logoutHandler } from "@/actions/auth";

export default function Sidebar(): React.ReactNode {
  const [isOpen, setIsOpen] = useState(false);

  const closeSidebar = () => setIsOpen(false);

  return (
    <>
      {/* Mobile Header */}
      <header className="md:hidden fixed top-0 left-0 w-full z-50 bg-[#1a1610] border-b border-stone-800/50 px-5 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Image
            src={NavIcon}
            alt="Gourmet Haven Logo"
            width={18}
            height={24}
          />
          <div>
            <h1 className="font-bold text-lg leading-tight">
              GourmetAdmin
            </h1>
            <p className="text-[10px] uppercase tracking-widest text-stone-500">
              Management Suite
            </p>
          </div>
        </div>

        <button
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={isOpen}
          className="p-2 rounded-lg hover:bg-stone-800 transition-colors"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </header>

      {/* Mobile Overlay */}
      {isOpen && (
        <div
          onClick={closeSidebar}
          className="md:hidden fixed inset-0 bg-black/60 z-40"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed md:sticky top-0 left-0 z-40
          h-screen shrink-0 overflow-y-auto bg-[#1a1610]
          flex flex-col
          border-r border-stone-800/50
          p-4 sm:p-6
          w-64
          transition-transform duration-300 ease-in-out
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
          md:translate-x-0
          md:w-20 lg:w-64
        `}
      >
        {/* Logo */}
        <div className="hidden md:flex items-center gap-3 mb-10">
          <Image
            src={NavIcon}
            alt="Gourmet Haven Logo"
            width={18}
            height={24}
          />

          <div className="hidden lg:block">
            <h1 className="font-bold text-lg leading-tight">
              GourmetAdmin
            </h1>
            <p className="text-[10px] uppercase tracking-widest text-stone-500">
              Management Suite
            </p>
          </div>
        </div>

        {/* Mobile Sidebar Logo */}
        <div className="flex md:hidden items-center gap-3 mb-10">
          <Image
            src={NavIcon}
            alt="Gourmet Haven Logo"
            width={18}
            height={24}
          />
          <div>
            <h1 className="font-bold text-lg leading-tight">
              GourmetAdmin
            </h1>
            <p className="text-[10px] uppercase tracking-widest text-stone-500">
              Management Suite
            </p>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-2">
          <div onClick={closeSidebar}>
            <NavItem
              icon={<LayoutDashboard size={20} />}
              label="Dashboard"
              href="/dashboard"
            />
          </div>

          <div onClick={closeSidebar}>
            <NavItem
              icon={<PlusCircle size={20} />}
              label="Add Food"
              href="/addmenu"
            />
          </div>

          <div onClick={closeSidebar}>
            <NavItem
              icon={<UtensilsCrossed size={20} />}
              label="Food List"
              href="/menulist"
            />
          </div>

          <div onClick={closeSidebar}>
            <NavItem
              icon={<CalendarDays size={20} />}
              label="Reservations"
              href="/reservations"
            />
          </div>
        </nav>

        {/* Bottom Navigation */}
        <div className="mt-auto space-y-4">
          <div onClick={closeSidebar}>
            <NavItem
              icon={<Settings size={20} />}
              label="Settings"
              href="/settings"
            />
          </div>

          <button
            className="w-full bg-[#2a1a15] text-red-400 py-3 px-2 rounded-xl flex items-center justify-center gap-2 font-medium hover:bg-red-950/30 transition-colors"
            onClick={logoutHandler}
          >
            <LogOut size={18} />
            <span className="md:hidden lg:inline">Logout</span>
            <span className="hidden md:inline lg:hidden"> </span>
          </button>
        </div>
      </aside>
    </>
  );
}
