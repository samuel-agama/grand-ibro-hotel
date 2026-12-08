"use client";

import Link from "next/link";
import { BranchId, HOTEL_DATA } from "@/data/hotelData";

interface NavbarProps {
  activeBranch: BranchId;
  onBranchChange: (branch: BranchId) => void;
  onReserve?: () => void;
  isHome?: boolean;
}

export function Navbar({
  activeBranch,
  onBranchChange,
  onReserve,
  isHome = false,
}: NavbarProps) {
  const sectionHref = (section: string) => (isHome ? `#${section}` : `/#${section}`);
  const brandHref = isHome ? "#top" : "/";

  return (
    <header
      {...(isHome ? { "data-hero-stagger": "0" } : {})}
      className={`${isHome ? "hero-stagger" : ""} relative z-30 px-5 pt-5 sm:px-10 sm:pt-7`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4">
        <Link href={brandHref} className="group flex flex-col leading-none">
          <span className="font-display text-xl font-extrabold tracking-tight text-white sm:text-2xl">
            GRAND IBRO
          </span>
          <span className="mt-1 text-[9px] font-bold uppercase tracking-[0.34em] text-eclipse-mist">
            HOTEL &amp; ANNEX
          </span>
        </Link>

        <div className="hidden items-center gap-8 text-xs font-bold uppercase tracking-wider text-white/85 md:flex">
          <Link href={sectionHref("rooms")} className="transition-colors hover:text-eclipse-mist">
            Rooms
          </Link>
          <Link
            href={sectionHref("locations")}
            className="transition-colors hover:text-eclipse-mist"
          >
            Locations
          </Link>
          <Link
            href={sectionHref("amenities")}
            className="transition-colors hover:text-eclipse-mist"
          >
            Amenities
          </Link>
          <Link
            href={isHome ? "#contact" : "/#contact"}
            className="transition-colors hover:text-eclipse-mist"
          >
            Contact
          </Link>
        </div>

        <div className="flex items-center gap-2.5 sm:gap-3.5">
          <div className="hidden items-center rounded-full border border-eclipse-slate/60 bg-eclipse-twilight/80 p-1 backdrop-blur-md sm:inline-flex">
            {(["main", "annex"] as BranchId[]).map((branch) => (
              <button
                key={branch}
                type="button"
                aria-pressed={activeBranch === branch}
                onClick={() => onBranchChange(branch)}
                className={`cursor-pointer rounded-full px-3.5 py-1 text-[11px] font-bold transition-all ${
                  activeBranch === branch
                    ? "bg-eclipse-mist text-eclipse-void"
                    : "text-white/80 hover:text-white"
                }`}
              >
                {HOTEL_DATA.branches[branch].shortName}
              </button>
            ))}
          </div>
          {onReserve ? (
            <button
              type="button"
              onClick={onReserve}
              className="flex cursor-pointer items-center gap-2 rounded-full bg-eclipse-mist px-5 py-2.5 text-xs font-bold text-eclipse-void shadow-lg transition-all hover:bg-white"
            >
              <span>Reserve</span>
              <span aria-hidden="true">↗</span>
            </button>
          ) : (
            <Link
              href="/reserve"
              className="flex items-center gap-2 rounded-full bg-eclipse-mist px-5 py-2.5 text-xs font-bold text-eclipse-void shadow-lg transition-all hover:bg-white"
            >
              <span>Reserve</span>
              <span aria-hidden="true">↗</span>
            </Link>
          )}
        </div>
      </nav>
    </header>
  );
}
