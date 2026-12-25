"use client";

import Image from "next/image";
import NavIcon from "@/assets/icons/Icon.png";
import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Header(): React.ReactNode {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Menu", href: "/menu" },
    { name: "Reservations", href: "/bookings" },
    { name: "About", href: "/about" },
  ];

  return (
    <header className="border-b border-b-[#6B7280]">
      <nav className="bg-dark text-white px-4 sm:px-6 lg:px-12 xl:px-16 py-4 md:py-5 flex items-center justify-between">

        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2 shrink-0"
          onClick={() => setIsOpen(false)}
        >
          <Image
            src={NavIcon}
            alt="Gourmet Haven Logo"
            width={18}
            height={24}
            priority
          />
          <span className="text-lg sm:text-xl font-bold tracking-tight whitespace-nowrap">
            Gourmet Haven
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-8 xl:gap-10">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="hover:text-[#F4AF25] transition-colors text-sm"
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Desktop Buttons */}
        <div className="hidden lg:flex items-center gap-3">
          <Link
            href="/reserve"
            className="bg-primary hover:bg-[#e69f26] text-black font-bold py-3 px-5 xl:px-6 rounded-full transition-all text-sm whitespace-nowrap"
          >
            Reserve Now
          </Link>

          <Link
            href="/login"
            className="bg-primary hover:bg-[#e69f26] text-black font-bold py-3 px-5 xl:px-6 rounded-full transition-all text-sm whitespace-nowrap"
          >
            Admin Login
          </Link>
        </div>

        {/* Mobile / Tablet Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden p-2 rounded-md hover:bg-white/10 transition-colors"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
        >
          {isOpen ? (
            <X size={26} />
          ) : (
            <Menu size={26} />
          )}
        </button>
      </nav>

      {/* Mobile / Tablet Dropdown */}
      <div
        className={`lg:hidden bg-dark text-white overflow-hidden transition-all duration-300 ease-in-out ${
          isOpen
            ? "max-h-96 opacity-100"
            : "max-h-0 opacity-0"
        }`}
      >
        <div className="px-5 sm:px-8 py-5 flex flex-col gap-5">

          {/* Navigation Links */}
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="text-sm hover:text-[#F4AF25] transition-colors"
            >
              {link.name}
            </Link>
          ))}

          {/* Mobile Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 pt-3 border-t border-white/20">
            <Link
              href="/reserve"
              onClick={() => setIsOpen(false)}
              className="bg-primary hover:bg-[#e69f26] text-black font-bold py-3 px-6 rounded-full text-sm text-center transition-all"
            >
              Reserve Now
            </Link>

            <Link
              href="/login"
              onClick={() => setIsOpen(false)}
              className="bg-primary hover:bg-[#e69f26] text-black font-bold py-3 px-6 rounded-full text-sm text-center transition-all"
            >
              Admin Login
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
