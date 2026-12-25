import React from "react";
import Image from "next/image";
import {
  MapPin,
  Phone,
  Award,
  Aperture,
  Share2,
} from "lucide-react";
import Logo from "@/assets/icons/Icon.png";

export default function Footer(): React.ReactNode {
  return (
    <footer className="bg-dark text-[#a3a3a3] py-12 sm:py-14 lg:py-16 px-4 sm:px-6 md:px-10 lg:px-16 xl:px-24">
      <div className="max-w-7xl mx-auto w-full">

        {/* Main Footer */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[2.2fr_0.9fr_0.9fr] gap-10 sm:gap-12 lg:gap-14 mb-12 lg:mb-16">

          {/* Brand & Newsletter */}
          <div className="space-y-5 sm:space-y-6">
            <div className="flex items-center gap-2 text-white">
              <Image
                src={Logo}
                width={18}
                height={24}
                alt="Gourmet Haven logo"
                className="shrink-0"
              />
              <span className="text-xl sm:text-2xl font-bold">
                Gourmet Haven
              </span>
            </div>

            <p className="text-sm sm:text-base leading-relaxed max-w-sm">
              Stay informed on seasonal menus, exclusive events, and culinary
              insights from our head chef.
            </p>

            <form
              className="flex flex-col xs:flex-row sm:flex-row gap-3 w-full max-w-md"
            >
              <label htmlFor="footer-email" className="sr-only">
                Email address
              </label>

              <input
                id="footer-email"
                type="email"
                placeholder="Email address"
                required
                className="bg-[#6B7280]/40 border border-gray-800 rounded-lg px-4 py-3 w-full min-w-0 text-sm text-white placeholder:text-gray-400 focus:outline-none focus:border-[#F4AF25] transition-colors"
              />

              <button
                type="submit"
                className="bg-primary text-black font-bold text-sm sm:text-base px-6 py-3 rounded-lg hover:bg-[#e0a22a] active:scale-95 transition-all whitespace-nowrap"
              >
                Join
              </button>
            </form>
          </div>

          {/* Find Us */}
          <div className="space-y-5 sm:space-y-6">
            <h3 className="text-white font-bold tracking-widest text-xs sm:text-sm uppercase">
              Find Us
            </h3>

            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin
                  className="text-primary shrink-0 mt-1"
                  size={18}
                />
                <address className="not-italic text-sm leading-6">
                  123 Culinary Ave,
                  <br />
                  London, UK SW1A 1AA
                </address>
              </div>

              <div className="flex items-center gap-3">
                <Phone
                  className="text-primary shrink-0"
                  size={18}
                />
                <a
                  href="tel:+442079460000"
                  className="text-sm hover:text-white transition-colors break-all"
                >
                  +44 20 7946 0000
                </a>
              </div>
            </div>
          </div>

          {/* Opening Hours */}
          <div className="space-y-5 sm:space-y-6">
            <h3 className="text-white font-bold tracking-widest text-xs sm:text-sm uppercase">
              Opening Hours
            </h3>

            <div className="space-y-3 text-sm">
              <div className="flex justify-between gap-4">
                <span>Mon - Thu:</span>
                <span className="text-white whitespace-nowrap">
                  17:00 - 23:00
                </span>
              </div>

              <div className="flex justify-between gap-4">
                <span>Fri - Sat:</span>
                <span className="text-white whitespace-nowrap">
                  17:00 - 01:00
                </span>
              </div>

              <div className="flex justify-between gap-4">
                <span>Sunday:</span>
                <span className="text-white whitespace-nowrap">
                  12:00 - 22:00
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="pt-7 sm:pt-8 border-t border-gray-900 flex flex-col sm:flex-row justify-between items-center gap-5 sm:gap-4 text-center sm:text-left">

          <p className="text-[10px] sm:text-xs tracking-[0.15em] sm:tracking-[0.2em] uppercase leading-relaxed">
            © {new Date().getFullYear()} GOURMET HAVEN.
            ALL RIGHTS RESERVED.
          </p>

          <div className="flex gap-5 sm:gap-6 items-center">
            <a
              href="#"
              aria-label="Awards"
              className="hover:text-white transition-colors"
            >
              <Award size={20} />
            </a>

            <a
              href="#"
              aria-label="Instagram"
              className="hover:text-white transition-colors"
            >
              <Aperture size={20} />
            </a>

            <a
              href="#"
              aria-label="Share"
              className="hover:text-white transition-colors"
            >
              <Share2 size={20} />
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}
