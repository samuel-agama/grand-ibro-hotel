"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { Room3DCarousel } from "@/components/Room3DCarousel";
import { SiteMotion } from "@/components/SiteMotion";
import { SiteToast } from "@/components/Toast";
import { BranchId, RoomCategory, RoomFilter } from "@/data/hotelData";

export function RoomsBrowser({ initialBranch }: { initialBranch: RoomFilter }) {
  const router = useRouter();
  const [branchFilter, setBranchFilter] = useState<RoomFilter>(initialBranch);
  const [category, setCategory] = useState<RoomCategory | "All">("All");
  const [activeBranch, setActiveBranch] = useState<BranchId>(
    initialBranch === "all" ? "main" : initialBranch,
  );

  function changeFilter(filter: RoomFilter) {
    setBranchFilter(filter);
    if (filter !== "all") setActiveBranch(filter);
    router.replace(`/rooms?branch=${filter}`, { scroll: false });
  }

  function changeHeaderBranch(branch: BranchId) {
    setActiveBranch(branch);
    changeFilter(branch);
  }

  function openReservation(branch: BranchId, roomId: string) {
    router.push(`/reserve?branch=${branch}&room=${encodeURIComponent(roomId)}`);
  }

  return (
    <div className="min-h-screen bg-eclipse-daylight text-eclipse-void">
      <SiteMotion />
      <div className="rounded-b-[28px] bg-eclipse-void pb-6 sm:rounded-b-[36px]">
        <Navbar activeBranch={activeBranch} onBranchChange={changeHeaderBranch} />
        <div className="mx-auto max-w-7xl px-5 pb-12 pt-10 text-white sm:px-10 sm:pb-16">
          <p className="text-xs font-bold uppercase tracking-[0.24em] text-eclipse-mist">
            Wuse Zone 5 • Abuja
          </p>
          <h1 className="mt-3 font-display text-4xl font-extrabold sm:text-6xl">
            Rooms &amp; Suites
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/75 sm:text-base">
            Explore all six thoughtfully appointed rooms and suites at Grand Ibro Main Hotel
            and Annex.
          </p>
        </div>
      </div>
      <main>
        <Room3DCarousel
          filter={branchFilter}
          onFilterChange={changeFilter}
          category={category}
          onCategoryChange={setCategory}
          onReserve={openReservation}
        />
      </main>
      <Footer />
      <SiteToast />
    </div>
  );
}
