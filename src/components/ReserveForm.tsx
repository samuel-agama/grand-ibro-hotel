"use client";

import { FormEvent, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { SiteMotion } from "@/components/SiteMotion";
import { SiteToast } from "@/components/Toast";
import { BranchId, formatNaira, HOTEL_DATA } from "@/data/hotelData";

function localDateString(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function addDays(date: string, days: number) {
  const result = new Date(`${date}T00:00:00`);
  result.setDate(result.getDate() + days);
  return localDateString(result);
}

export function ReserveForm({
  initialRoom,
  initialBranch,
}: {
  initialRoom?: string;
  initialBranch: BranchId;
}) {
  const router = useRouter();
  const startingRoom = HOTEL_DATA.rooms.find((room) => room.id === initialRoom);
  const startingBranch = startingRoom?.branch ?? initialBranch;
  const startingRoomId =
    startingRoom?.branch === startingBranch
      ? startingRoom.id
      : HOTEL_DATA.rooms.find((room) => room.branch === startingBranch)?.id ??
        HOTEL_DATA.rooms[0].id;
  const [branch, setBranch] = useState<BranchId>(startingBranch);
  const [roomId, setRoomId] = useState(startingRoomId);
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState(1);
  const [guestName, setGuestName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [requestReady, setRequestReady] = useState(false);
  const [today, setToday] = useState("");

  const branchRooms = useMemo(
    () => HOTEL_DATA.rooms.filter((room) => room.branch === branch),
    [branch],
  );
  const room = branchRooms.find((item) => item.id === roomId) ?? branchRooms[0];
  const dateDifference =
    checkIn && checkOut
      ? (Date.parse(`${checkOut}T00:00:00Z`) - Date.parse(`${checkIn}T00:00:00Z`)) /
        (24 * 60 * 60 * 1000)
      : 0;
  const nights = Number.isInteger(dateDifference) && dateDifference > 0 ? dateDifference : 0;
  const total = room.priceNaira * nights;
  const inquiry = encodeURIComponent(
    [
      "Hello Grand Ibro Hotel & Annex, I would like to enquire about a reservation.",
      `Guest: ${guestName || "Not provided"}`,
      `Property: ${HOTEL_DATA.branches[branch].fullName}`,
      `Room: ${room.name}`,
      `Dates: ${checkIn || "Not selected"} to ${checkOut || "Not selected"} (${nights} nights)`,
      `Guests: ${guests}`,
      `Estimated total: ${formatNaira(total)}`,
      `Phone: ${phone || "Not provided"}`,
      `Email: ${email || "Not provided"}`,
    ].join("\n"),
  );

  function syncQuery(nextBranch: BranchId, nextRoom: string) {
    router.replace(
      `/reserve?branch=${nextBranch}&room=${encodeURIComponent(nextRoom)}`,
      { scroll: false },
    );
  }

  function changeBranch(nextBranch: BranchId) {
    const firstRoom = HOTEL_DATA.rooms.find((item) => item.branch === nextBranch);
    if (!firstRoom) return;
    setBranch(nextBranch);
    setRoomId(firstRoom.id);
    setGuests((current) => Math.min(current, firstRoom.guests));
    setRequestReady(false);
    syncQuery(nextBranch, firstRoom.id);
  }

  function changeRoom(nextRoomId: string) {
    const nextRoom = branchRooms.find((item) => item.id === nextRoomId);
    if (!nextRoom) return;
    setRoomId(nextRoom.id);
    setGuests((current) => Math.min(current, nextRoom.guests));
    setRequestReady(false);
    syncQuery(branch, nextRoom.id);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setRequestReady(true);
  }

  return (
    <div className="min-h-screen bg-eclipse-daylight text-eclipse-void">
      <SiteMotion />
      <div className="rounded-b-[28px] bg-eclipse-void pb-6 sm:rounded-b-[36px]">
        <Navbar activeBranch={branch} onBranchChange={changeBranch} />
        <div className="mx-auto max-w-7xl px-5 pb-12 pt-10 text-white sm:px-10 sm:pb-16">
          <p className="text-xs font-bold uppercase tracking-[0.24em] text-eclipse-mist">
            Direct Reservation Desk
          </p>
          <h1 className="mt-3 font-display text-4xl font-extrabold sm:text-6xl">
            Plan Your Stay
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/75 sm:text-base">
            Choose a property, room, and dates to prepare your Naira reservation estimate.
          </p>
        </div>
      </div>

      <main className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-[1.15fr_0.85fr]">
        <form
          onSubmit={handleSubmit}
          className="space-y-6 rounded-[28px] border border-eclipse-slate/35 bg-white p-5 shadow-sm sm:p-8"
        >
          <div>
            <h2 className="font-display text-2xl font-bold text-eclipse-void">
              Stay Details
            </h2>
            <p className="mt-1 text-sm text-eclipse-twilight/80">
              All fields are for this frontend preview only.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="text-xs font-bold uppercase tracking-wider text-eclipse-twilight">
              Property branch
              <select
                value={branch}
                onChange={(event) => changeBranch(event.target.value as BranchId)}
                className="mt-1.5 w-full rounded-xl border border-eclipse-slate/40 bg-white px-3.5 py-3 text-sm font-bold normal-case tracking-normal text-eclipse-void focus:border-eclipse-slate focus:outline-none"
              >
                {(["main", "annex"] as BranchId[]).map((id) => (
                  <option key={id} value={id}>
                    {HOTEL_DATA.branches[id].fullName}
                  </option>
                ))}
              </select>
            </label>
            <label className="text-xs font-bold uppercase tracking-wider text-eclipse-twilight">
              Room / suite
              <select
                value={room.id}
                onChange={(event) => changeRoom(event.target.value)}
                className="mt-1.5 w-full rounded-xl border border-eclipse-slate/40 bg-white px-3.5 py-3 text-sm font-bold normal-case tracking-normal text-eclipse-void focus:border-eclipse-slate focus:outline-none"
              >
                {branchRooms.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.name} — {formatNaira(item.priceNaira)} / night
                  </option>
                ))}
              </select>
            </label>
            <label className="text-xs font-bold uppercase tracking-wider text-eclipse-twilight">
              Check-in
              <input
                type="date"
                required
                min={today || undefined}
                value={checkIn}
                onFocus={() => {
                  if (!today) setToday(localDateString(new Date()));
                }}
                onChange={(event) => {
                  const nextDate = event.target.value;
                  setCheckIn(nextDate);
                  if (checkOut && checkOut <= nextDate) {
                    setCheckOut(nextDate ? addDays(nextDate, 1) : "");
                  }
                  setRequestReady(false);
                }}
                className="mt-1.5 w-full rounded-xl border border-eclipse-slate/40 bg-white px-3.5 py-3 text-sm font-bold text-eclipse-void focus:border-eclipse-slate focus:outline-none"
              />
            </label>
            <label className="text-xs font-bold uppercase tracking-wider text-eclipse-twilight">
              Check-out
              <input
                type="date"
                required
                min={checkIn ? addDays(checkIn, 1) : today ? addDays(today, 1) : undefined}
                value={checkOut}
                onFocus={() => {
                  if (!today) setToday(localDateString(new Date()));
                }}
                onChange={(event) => {
                  setCheckOut(event.target.value);
                  setRequestReady(false);
                }}
                className="mt-1.5 w-full rounded-xl border border-eclipse-slate/40 bg-white px-3.5 py-3 text-sm font-bold text-eclipse-void focus:border-eclipse-slate focus:outline-none"
              />
            </label>
            <label className="text-xs font-bold uppercase tracking-wider text-eclipse-twilight sm:col-span-2">
              Guests
              <select
                value={guests}
                onChange={(event) => setGuests(Number(event.target.value))}
                className="mt-1.5 w-full rounded-xl border border-eclipse-slate/40 bg-white px-3.5 py-3 text-sm font-bold normal-case tracking-normal text-eclipse-void focus:border-eclipse-slate focus:outline-none"
              >
                {Array.from({ length: room.guests }, (_, index) => index + 1).map((count) => (
                  <option key={count} value={count}>
                    {count} {count === 1 ? "guest" : "guests"}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="border-t border-eclipse-mist/45 pt-5">
            <h2 className="font-display text-xl font-bold text-eclipse-void">
              Guest Contact
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <label className="text-xs font-bold uppercase tracking-wider text-eclipse-twilight sm:col-span-2">
                Full name
                <input
                  type="text"
                  autoComplete="name"
                  required
                  value={guestName}
                  onChange={(event) => setGuestName(event.target.value)}
                  placeholder="Name on the reservation"
                  className="mt-1.5 w-full rounded-xl border border-eclipse-slate/40 bg-white px-3.5 py-3 text-sm font-normal normal-case tracking-normal text-eclipse-void placeholder:text-eclipse-mist focus:border-eclipse-slate focus:outline-none"
                />
              </label>
              <label className="text-xs font-bold uppercase tracking-wider text-eclipse-twilight">
                Phone / WhatsApp
                <input
                  type="tel"
                  autoComplete="tel"
                  required
                  value={phone}
                  onChange={(event) => setPhone(event.target.value)}
                  placeholder="+234 ..."
                  className="mt-1.5 w-full rounded-xl border border-eclipse-slate/40 bg-white px-3.5 py-3 text-sm font-normal normal-case tracking-normal text-eclipse-void placeholder:text-eclipse-mist focus:border-eclipse-slate focus:outline-none"
                />
              </label>
              <label className="text-xs font-bold uppercase tracking-wider text-eclipse-twilight">
                Email
                <input
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="you@example.com"
                  className="mt-1.5 w-full rounded-xl border border-eclipse-slate/40 bg-white px-3.5 py-3 text-sm font-normal normal-case tracking-normal text-eclipse-void placeholder:text-eclipse-mist focus:border-eclipse-slate focus:outline-none"
                />
              </label>
            </div>
          </div>
          <button
            type="submit"
            className="w-full cursor-pointer rounded-full bg-eclipse-void px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-eclipse-twilight"
          >
            Prepare Reservation Request
          </button>
          {requestReady && (
            <p role="status" className="text-sm text-eclipse-slate">
              Your request preview is ready. No reservation has been placed.
            </p>
          )}
        </form>

        <aside className="h-fit rounded-[28px] border border-eclipse-slate/50 bg-eclipse-void p-6 text-white shadow-xl sm:sticky sm:top-8 sm:p-8">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-eclipse-mist">
            Frontend Preview
          </p>
          <h2 className="mt-2 font-display text-2xl font-extrabold">
            Reservation Request Summary
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-white/75">
            Estimate only; rates and availability must be confirmed by the hotel.
          </p>
          <div className="mt-6 space-y-4 border-y border-eclipse-slate/60 py-5 text-sm">
            <SummaryRow label="Property" value={HOTEL_DATA.branches[branch].fullName} />
            <SummaryRow label="Room" value={room.name} />
            <SummaryRow label="Dates" value={`${checkIn || "—"} to ${checkOut || "—"}`} />
            <SummaryRow label="Duration" value={`${nights} ${nights === 1 ? "night" : "nights"}`} />
            <SummaryRow label="Guests" value={String(guests)} />
            <SummaryRow label="Nightly rate" value={formatNaira(room.priceNaira)} />
          </div>
          <div className="mt-5 flex items-end justify-between gap-4">
            <span className="text-sm text-eclipse-mist">Estimated total</span>
            <span className="font-display text-2xl font-extrabold">{formatNaira(total)}</span>
          </div>
          <a
            href={`https://wa.me/?text=${inquiry}`}
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-flex w-full items-center justify-center rounded-full border border-eclipse-mist/60 px-4 py-3 text-sm font-bold text-white transition hover:border-white hover:bg-eclipse-twilight"
          >
            Send inquiry via WhatsApp
          </a>
          <p className="mt-3 text-center text-xs leading-relaxed text-eclipse-mist">
            No live booking, payment, or database connection.
          </p>
        </aside>
      </main>
      <Footer />
      <SiteToast />
    </div>
  );
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-4">
      <span className="text-eclipse-mist">{label}</span>
      <span className="text-right font-semibold text-white">{value}</span>
    </div>
  );
}
