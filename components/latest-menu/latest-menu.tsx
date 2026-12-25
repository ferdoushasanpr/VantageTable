import MenuCard from "./menu-card";
import { Flame, Leaf, Microwave, MoveRight } from "lucide-react";
import WagyuSteakImage from "@/assets/images/Wagyu-Steak.png";
import TrufflePastaImage from "@/assets/images/Truffle-Pasta.png";
import SearedScallopsImage from "@/assets/images/Seared-Scallops.png";
import Link from "next/link";
import React from "react";

export default function LatestMenu(): React.ReactNode {
  return (
    <section className="bg-dark/90 py-12 sm:py-16 lg:py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col gap-6 my-8 sm:my-10 md:flex-row md:items-end md:justify-between">
          <div>
            <h6 className="font-bold uppercase text-primary text-xs sm:text-sm py-2 tracking-wider">
              Curated Selection
            </h6>

            <h3 className="text-white font-bold text-2xl sm:text-3xl lg:text-4xl">
              Our Signature Dishes
            </h3>
          </div>

          <Link
            href="/menu"
            className="flex items-center gap-2 self-start md:self-auto group"
          >
            <span className="font-bold text-sm sm:text-md text-primary">
              View Full Menu
            </span>

            <MoveRight
              className="text-primary transition-transform duration-300 group-hover:translate-x-1"
              size={20}
            />
          </Link>
        </div>

        {/* Menu Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-10 justify-items-center">
          
          <MenuCard
            image={WagyuSteakImage}
            title="Wagyu Steak"
            price={120}
            desc="A5 Miyazaki Wagyu, silk truffle mash, vintage red wine reduction, and micro-greens."
            recommendationIcon={
              <Flame className="text-light" width={18} height={18} />
            }
            recommendation="chef's recommendation"
          />

          <MenuCard
            image={TrufflePastaImage}
            title="Truffle Pasta"
            price={45}
            desc="Handmade tagliatelle, fresh black truffle shavings, aged parmesan cream, and organic herbs."
            recommendationIcon={
              <Leaf className="text-light" width={18} height={18} />
            }
            recommendation="Vegetarian Option"
          />

          <MenuCard
            image={SearedScallopsImage}
            title="Seared Scallops"
            price={38}
            desc="Hokkaido jumbo scallops, smoky cauliflower purée, pancetta crisp, and lemon oil."
            recommendationIcon={
              <Microwave className="text-light" width={18} height={18} />
            }
            recommendation="Fresh Catch"
          />

        </div>
      </div>
    </section>
  );
}
