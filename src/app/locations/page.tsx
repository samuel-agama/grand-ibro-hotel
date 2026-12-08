"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Footer } from "@/components/Footer";
import { LocationsShowcase } from "@/components/HotelSections";
import { Navbar } from "@/components/Navbar";
import { SiteMotion } from "@/components/SiteMotion";
import { SiteToast } from "@/components/Toast";
import { BranchId } from "@/data/hotelData";

export default function LocationsPage() {
  const router = useRouter();
  const [activeBranch, setActiveBranch] = useState<BranchId>("main");

  function openReservation(branch: BranchId = activeBranch) {
    router.push(`/reserve?branch=${branch}`);
  }

  return (
    <div className="min-h-screen bg-eclipse-daylight text-eclipse-void">
      <SiteMotion />
      <div className="rounded-b-[28px] bg-eclipse-void pb-6 sm:rounded-b-[36px]">
        <Navbar activeBranch={activeBranch} onBranchChange={setActiveBranch} />
        <div className="mx-auto max-w-7xl px-5 pb-12 pt-10 text-white sm:px-10 sm:pb-16">
          <p className="text-xs font-bold uppercase tracking-[0.24em] text-eclipse-mist">
            Two Abuja addresses • One warm welcome
          </p>
          <h1 className="mt-3 font-display text-4xl font-extrabold sm:text-6xl">
            Our Locations
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/75 sm:text-base">
            Discover the flagship Main Hotel on Michael Okpara Street and the serene Annex on
            Sokode Crescent.
          </p>
        </div>
      </div>
      <main>
        <LocationsShowcase
          activeBranch={activeBranch}
          onBranchChange={setActiveBranch}
          onReserve={openReservation}
        />
      </main>
      <Footer />
      <SiteToast />
    </div>
  );
}
