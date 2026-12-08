"use client";

import { useCallback, useState } from "react";
import { BookingModal } from "@/components/BookingModal";
import { EventsBanner, HeroSection, LocationsShowcase, PillarsSection } from "@/components/HotelSections";
import { Footer } from "@/components/Footer";
import { Room3DCarousel } from "@/components/Room3DCarousel";
import { SiteMotion } from "@/components/SiteMotion";
import { SiteToast } from "@/components/Toast";
import { BranchId, RoomFilter } from "@/data/hotelData";

function dateOffset(offset: number) {
  const date = new Date();
  date.setDate(date.getDate() + offset);
  return [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, "0"),
    String(date.getDate()).padStart(2, "0"),
  ].join("-");
}

export default function HomePage() {
  const [activeBranch, setActiveBranch] = useState<BranchId>("main");
  const [roomFilter, setRoomFilter] = useState<RoomFilter>("all");
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingBranch, setBookingBranch] = useState<BranchId>("main");
  const [bookingRoomId, setBookingRoomId] = useState<string | undefined>();
  const [bookingDates, setBookingDates] = useState({ checkIn: "", checkOut: "" });
  const [bookingSession, setBookingSession] = useState(0);

  const openBooking = useCallback(
    (branch: BranchId = activeBranch, roomId?: string) => {
      setBookingBranch(branch);
      setBookingRoomId(roomId);
      setBookingDates({ checkIn: dateOffset(1), checkOut: dateOffset(3) });
      setBookingSession((session) => session + 1);
      setBookingOpen(true);
    },
    [activeBranch],
  );
  const closeBooking = useCallback(() => setBookingOpen(false), []);

  function selectBranchAndScroll(branch: BranchId) {
    setActiveBranch(branch);
    setRoomFilter(branch);
    document.getElementById("rooms")?.scrollIntoView({ behavior: "smooth" });
  }

  function changeBranch(branch: BranchId) {
    setActiveBranch(branch);
  }

  return (
    <div className="min-h-screen bg-eclipse-daylight text-eclipse-void">
      <SiteMotion />
      <main>
        <HeroSection
          activeBranch={activeBranch}
          onBranchChange={changeBranch}
          onExplore={selectBranchAndScroll}
          onReserve={() => openBooking()}
        />
        <PillarsSection onSelectBranch={selectBranchAndScroll} />
        <Room3DCarousel
          filter={roomFilter}
          onFilterChange={setRoomFilter}
          onReserve={openBooking}
        />
        <EventsBanner onReserve={() => openBooking()} />
        <LocationsShowcase
          activeBranch={activeBranch}
          onBranchChange={changeBranch}
          onReserve={(branch) => openBooking(branch ?? activeBranch)}
        />
      </main>
      <Footer isHome />
      <BookingModal
        key={bookingSession}
        isOpen={bookingOpen}
        initialBranch={bookingBranch}
        initialRoomId={bookingRoomId}
        initialCheckIn={bookingDates.checkIn}
        initialCheckOut={bookingDates.checkOut}
        onClose={closeBooking}
      />
      <SiteToast />
    </div>
  );
}
