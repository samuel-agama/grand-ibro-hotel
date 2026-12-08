"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import { BranchId, formatNaira, HOTEL_DATA } from "@/data/hotelData";

function nightsBetween(checkIn: string, checkOut: string) {
  if (!checkIn || !checkOut) return 1;
  const start = Date.parse(`${checkIn}T00:00:00Z`);
  const end = Date.parse(`${checkOut}T00:00:00Z`);
  const difference = (end - start) / (24 * 60 * 60 * 1000);
  return difference > 0 ? Math.round(difference) : 1;
}

export function BookingModal({
  isOpen,
  initialBranch,
  initialRoomId,
  initialCheckIn,
  initialCheckOut,
  onClose,
}: {
  isOpen: boolean;
  initialBranch: BranchId;
  initialRoomId?: string;
  initialCheckIn: string;
  initialCheckOut: string;
  onClose: () => void;
}) {
  const requestedRoom = HOTEL_DATA.rooms.find((item) => item.id === initialRoomId);
  const startingBranch = requestedRoom?.branch ?? initialBranch;
  const startingRoom =
    requestedRoom?.branch === startingBranch
      ? requestedRoom
      : HOTEL_DATA.rooms.find((item) => item.branch === startingBranch) ?? HOTEL_DATA.rooms[0];
  const [branch, setBranch] = useState<BranchId>(startingBranch);
  const [roomId, setRoomId] = useState(startingRoom.id);
  const [checkIn, setCheckIn] = useState(initialCheckIn);
  const [checkOut, setCheckOut] = useState(initialCheckOut);
  const [guestName, setGuestName] = useState("");
  const [phone, setPhone] = useState("");
  const [isConfirmed, setIsConfirmed] = useState(false);

  const branchRooms = useMemo(
    () => HOTEL_DATA.rooms.filter((room) => room.branch === branch),
    [branch],
  );
  const room = branchRooms.find((item) => item.id === roomId) ?? branchRooms[0];
  const nights = nightsBetween(checkIn, checkOut);
  const total = room.priceNaira * nights;

  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  function handleBranchChange(nextBranch: BranchId) {
    const nextRoom = HOTEL_DATA.rooms.find((item) => item.branch === nextBranch);
    if (!nextRoom) return;
    setBranch(nextBranch);
    setRoomId(nextRoom.id);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsConfirmed(true);
  }

  const whatsappMessage = encodeURIComponent(
    [
      "Hello Grand Ibro Reservations, I would like to enquire about a reservation:",
      `Property: ${HOTEL_DATA.branches[branch].fullName} (${HOTEL_DATA.branches[branch].address})`,
      `Room: ${room.name}`,
      `Check-in: ${checkIn}`,
      `Check-out: ${checkOut}`,
      `Subtotal estimate: ${formatNaira(total)}`,
      `Guest: ${guestName}`,
      `Phone: ${phone}`,
    ].join("\n"),
  );

  return (
    <div
      id="bookingModal"
      aria-hidden={!isOpen}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      className={`fixed inset-0 z-50 items-center justify-center bg-eclipse-void/85 p-4 backdrop-blur-md ${
        isOpen ? "flex" : "hidden"
      }`}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="bookingModalTitle"
        className="relative flex max-h-[92vh] w-full max-w-xl flex-col overflow-hidden rounded-[28px] border-2 border-eclipse-slate/45 bg-eclipse-daylight shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-eclipse-slate/45 bg-eclipse-void px-6 py-5 text-white">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-eclipse-mist">
              Direct Reservation Desk
            </span>
            <h2
              id="bookingModalTitle"
              className="mt-0.5 font-display text-xl font-extrabold leading-tight sm:text-2xl"
            >
              Grand Ibro Hotel &amp; Annex
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="cursor-pointer rounded-full bg-eclipse-twilight p-2 text-white transition-colors hover:bg-eclipse-mist hover:text-eclipse-void"
          >
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        <div className="space-y-5 overflow-y-auto p-6">
          {!isConfirmed ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-wider text-eclipse-twilight">
                  Property Branch
                </label>
                <div className="grid grid-cols-2 gap-2.5">
                  {(["main", "annex"] as BranchId[]).map((id) => {
                    const selected = branch === id;
                    return (
                      <button
                        key={id}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => handleBranchChange(id)}
                        className={`cursor-pointer rounded-2xl border-2 p-3 text-left transition-all ${
                          selected
                            ? "border-eclipse-slate bg-white shadow-sm"
                            : "border-eclipse-mist/40 bg-white/60"
                        }`}
                      >
                        <span className="block text-xs font-bold text-eclipse-void">
                          {id === "main" ? "Main Hotel" : "Grand Ibro Annex"}
                        </span>
                        <span className="block truncate text-[11px] text-eclipse-twilight/75">
                          {id === "main" ? "1960/2121 Michael Okpara St" : "Plot 36 Sokode Crescent"}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <label className="block text-[11px] font-bold uppercase tracking-wider text-eclipse-twilight">
                Room / Suite Category
                <select
                  value={room.id}
                  onChange={(event) => setRoomId(event.target.value)}
                  className="mt-1 w-full rounded-xl border border-eclipse-slate/40 bg-white px-3.5 py-2.5 text-sm font-bold text-eclipse-void focus:border-eclipse-slate focus:outline-none"
                >
                  {branchRooms.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.name} — {formatNaira(item.priceNaira)}/night
                    </option>
                  ))}
                </select>
              </label>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <label className="block text-[11px] font-bold uppercase tracking-wider text-eclipse-twilight">
                  Check-In
                  <input
                    type="date"
                    required
                    value={checkIn}
                    onChange={(event) => setCheckIn(event.target.value)}
                    className="mt-1 w-full rounded-xl border border-eclipse-slate/40 bg-white px-3.5 py-2.5 text-sm font-bold text-eclipse-void focus:border-eclipse-slate focus:outline-none"
                  />
                </label>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-eclipse-twilight">
                  Check-Out
                  <input
                    type="date"
                    required
                    value={checkOut}
                    onChange={(event) => setCheckOut(event.target.value)}
                    className="mt-1 w-full rounded-xl border border-eclipse-slate/40 bg-white px-3.5 py-2.5 text-sm font-bold text-eclipse-void focus:border-eclipse-slate focus:outline-none"
                  />
                </label>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <label className="block text-[11px] font-bold uppercase tracking-wider text-eclipse-twilight">
                  Guest Full Name
                  <input
                    type="text"
                    autoComplete="name"
                    required
                    value={guestName}
                    onChange={(event) => setGuestName(event.target.value)}
                    placeholder="e.g. Alhaji Yusuf Bello"
                    className="mt-1 w-full rounded-xl border border-eclipse-slate/40 bg-white px-3.5 py-2.5 text-sm text-eclipse-void focus:border-eclipse-slate focus:outline-none"
                  />
                </label>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-eclipse-twilight">
                  Phone / WhatsApp
                  <input
                    type="tel"
                    autoComplete="tel"
                    required
                    value={phone}
                    onChange={(event) => setPhone(event.target.value)}
                    placeholder="+234 803 000 0000"
                    className="mt-1 w-full rounded-xl border border-eclipse-slate/40 bg-white px-3.5 py-2.5 text-sm text-eclipse-void focus:border-eclipse-slate focus:outline-none"
                  />
                </label>
              </div>

              <div className="flex items-center justify-between rounded-2xl border border-eclipse-slate/50 bg-eclipse-void p-4 text-white">
                <div>
                  <p className="text-xs font-bold text-white/85">
                    {nights} Night{nights === 1 ? "" : "s"} &bull;{" "}
                    {HOTEL_DATA.branches[branch].shortName}
                  </p>
                  <p className="mt-0.5 text-[11px] text-eclipse-mist">
                    Complimentary breakfast &amp; 24/7 power included
                  </p>
                </div>
                <div className="text-right">
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-eclipse-mist">
                    Naira Subtotal
                  </span>
                  <span className="font-display text-2xl font-extrabold text-white sm:text-3xl">
                    {formatNaira(total)}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 pt-1 sm:grid-cols-2">
                <button
                  type="submit"
                  className="w-full cursor-pointer rounded-full bg-eclipse-void px-5 py-3.5 text-xs font-bold text-white shadow-md transition-all hover:bg-eclipse-twilight sm:text-sm"
                >
                  Prepare Reservation Preview
                </button>
                <a
                  href={`https://wa.me/?text=${whatsappMessage}`}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full cursor-pointer rounded-full border border-eclipse-slate/45 bg-white px-5 py-3.5 text-center text-xs font-bold text-eclipse-void transition-all hover:bg-eclipse-mist/25 sm:text-sm"
                >
                  Send via WhatsApp
                </a>
              </div>
              <p className="text-center text-[11px] leading-relaxed text-eclipse-twilight/80">
                Frontend preview only. No reservation, payment, or database request is
                created.
              </p>
            </form>
          ) : (
            <div className="space-y-4">
              <div className="flex items-start gap-3 rounded-2xl border border-eclipse-slate bg-eclipse-mist/20 p-4">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-eclipse-void text-xs font-bold text-white">
                  ✓
                </span>
                <div>
                  <h3 className="font-display text-xl font-bold leading-tight text-eclipse-void">
                    Reservation Request Preview
                  </h3>
                  <p className="mt-1 text-xs text-eclipse-twilight/80">
                    No reservation has been placed. Contact the hotel to confirm availability.
                  </p>
                </div>
              </div>
              <div className="space-y-2 rounded-2xl border border-eclipse-slate/35 bg-white p-4 text-xs sm:text-sm">
                <SummaryRow label="Guest Name" value={guestName} />
                <SummaryRow label="Phone" value={phone} />
                <SummaryRow label="Property" value={HOTEL_DATA.branches[branch].fullName} />
                <SummaryRow label="Address" value={HOTEL_DATA.branches[branch].address} />
                <SummaryRow label="Room Category" value={room.name} />
                <SummaryRow label="Dates" value={`${checkIn} → ${checkOut}`} />
                <div className="flex justify-between border-t border-eclipse-slate/35 pt-2 text-base">
                  <span className="font-bold text-eclipse-void">Naira Subtotal:</span>
                  <span className="font-display text-xl font-extrabold text-eclipse-slate">
                    {formatNaira(total)}
                  </span>
                </div>
              </div>
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setIsConfirmed(false)}
                  className="flex-1 cursor-pointer rounded-full border border-eclipse-slate/40 bg-white py-3 text-xs font-bold text-eclipse-void hover:bg-eclipse-mist/20"
                >
                  Edit Details
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="flex-1 cursor-pointer rounded-full bg-eclipse-void py-3 text-xs font-bold text-white hover:bg-eclipse-twilight"
                >
                  Done
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-4">
      <span className="shrink-0 text-eclipse-twilight/70">{label}:</span>
      <span className="text-right font-medium text-eclipse-void">{value}</span>
    </div>
  );
}
