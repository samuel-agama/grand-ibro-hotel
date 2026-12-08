"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { BranchId, formatNaira, HOTEL_DATA, RoomCategory, RoomFilter } from "@/data/hotelData";

interface Room3DCarouselProps {
  filter: RoomFilter;
  onFilterChange: (filter: RoomFilter) => void;
  onReserve: (branch: BranchId, roomId: string) => void;
  category?: RoomCategory | "All";
  onCategoryChange?: (category: RoomCategory | "All") => void;
}

const categoryFilters: (RoomCategory | "All")[] = [
  "All",
  "Standard",
  "Executive",
  "Suite",
];

export function Room3DCarousel({
  filter,
  onFilterChange,
  onReserve,
  category = "All",
  onCategoryChange,
}: Room3DCarouselProps) {
  const [angle, setAngle] = useState(0);
  const [activeRoomId, setActiveRoomId] = useState<string | null>(null);
  const [isMobile, setIsMobile] = useState(false);
  const [isStepping, setIsStepping] = useState(false);
  const rooms = useMemo(
    () =>
      HOTEL_DATA.rooms.filter(
        (room) =>
          (filter === "all" || room.branch === filter) &&
          (category === "All" || room.category === category),
      ),
    [category, filter],
  );
  const activeRoom = HOTEL_DATA.rooms.find((room) => room.id === activeRoomId);
  const radius = rooms.length === 6 ? (isMobile ? 265 : 380) : isMobile ? 205 : 275;
  const cardAngle = 360 / Math.max(rooms.length, 1);

  useEffect(() => {
    const updateViewport = () => setIsMobile(window.innerWidth < 640);
    updateViewport();
    window.addEventListener("resize", updateViewport);
    return () => window.removeEventListener("resize", updateViewport);
  }, []);

  useEffect(() => {
    if (activeRoom || isStepping || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    let frame = 0;
    let frameId = 0;
    const tick = () => {
      frame += 1;
      if (frame % 2 === 0) setAngle((current) => current - 0.32);
      frameId = window.requestAnimationFrame(tick);
    };
    frameId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frameId);
  }, [activeRoom, isStepping]);

  useEffect(() => {
    if (!activeRoom) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveRoomId(null);
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [activeRoom]);

  function stepCarousel(degrees: number) {
    setIsStepping(true);
    setAngle((current) => current + degrees);
    window.setTimeout(() => setIsStepping(false), 620);
  }

  const reserveActiveRoom = () => {
    if (!activeRoom) return;
    setActiveRoomId(null);
    onReserve(activeRoom.branch, activeRoom.id);
  };

  return (
    <section
      id="rooms"
      className="mx-auto max-w-7xl overflow-hidden px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="reveal-up mb-8 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div>
          <span className="mb-2.5 inline-block rounded-full border border-eclipse-slate/35 bg-eclipse-mist/20 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-eclipse-twilight">
            Rooms &amp; Suites
          </span>
          <h2 className="font-display text-3xl font-extrabold leading-tight text-eclipse-void sm:text-5xl">
            Explore Beautiful <span className="text-eclipse-slate">Interiors.</span>
          </h2>
        </div>

        <div className="inline-flex max-w-full self-start shrink-0 rounded-full border border-eclipse-slate/35 bg-eclipse-mist/25 p-1.5 lg:self-end">
          {([
            ["all", "All Rooms (6)"],
            ["main", "Main Hotel (3)"],
            ["annex", "Annex (3)"],
          ] as [RoomFilter, string][]).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => onFilterChange(id)}
              aria-pressed={filter === id}
              className={`cursor-pointer whitespace-nowrap rounded-full px-3 py-2 text-[10px] font-bold transition-all sm:px-4 sm:text-xs ${
                filter === id
                  ? "bg-eclipse-void text-white shadow-sm"
                  : "text-eclipse-twilight hover:text-eclipse-void"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {onCategoryChange && (
        <div className="mb-5 flex flex-wrap items-center gap-2">
          <span className="mr-1 text-xs font-bold uppercase tracking-wider text-eclipse-twilight">
            Category
          </span>
          {categoryFilters.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => onCategoryChange(item)}
              aria-pressed={category === item}
              className={`rounded-full border px-3.5 py-1.5 text-xs font-bold transition-colors ${
                category === item
                  ? "border-eclipse-void bg-eclipse-void text-white"
                  : "border-eclipse-slate/35 bg-white text-eclipse-twilight hover:border-eclipse-slate"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      )}

      <div className="relative overflow-hidden rounded-[32px] border border-eclipse-slate/50 bg-eclipse-void px-4 py-10 shadow-2xl sm:px-8 sm:py-12">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(134,134,172,0.22),transparent_65%)]" />
        <div className="carousel-3d-stage">
          <div
            className="carousel-3d-ring"
            style={{ transform: `rotateY(${angle}deg)` }}
          >
            {rooms.map((room, index) => {
              const isMain = room.branch === "main";
              return (
                <article
                  key={room.id}
                  role="button"
                  tabIndex={0}
                  aria-label={`View ${room.name}`}
                  onPointerEnter={(event) => {
                    if (event.pointerType === "mouse") setActiveRoomId(room.id);
                  }}
                  onClick={() => setActiveRoomId(room.id)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      setActiveRoomId(room.id);
                    }
                  }}
                  style={{
                    transform: `rotateY(${index * cardAngle}deg) translateZ(${radius}px)`,
                  }}
                  className="carousel-3d-card group bg-eclipse-void p-5"
                >
                  <div className="absolute inset-0 z-0">
                    <Image
                      src={room.image}
                      alt={room.name}
                      fill
                      sizes="305px"
                      unoptimized
                      onError={(event) => {
                        event.currentTarget.src = `https://placehold.co/600x800/0F0E47/FFFFFF?text=${encodeURIComponent(room.name)}`;
                      }}
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-eclipse-void/95 via-eclipse-twilight/35 to-eclipse-void/25" />
                  </div>
                  <div className="relative z-10 flex items-center justify-between gap-2">
                    <span
                      className={`rounded-full border px-3 py-1 text-[11px] font-bold shadow-md ${
                        isMain
                          ? "border-eclipse-mist bg-eclipse-mist text-eclipse-void"
                          : "border-eclipse-mist/60 bg-eclipse-twilight text-white"
                      }`}
                    >
                      {isMain ? "Main Hotel" : "Annex"}
                    </span>
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-xs font-bold text-eclipse-void shadow-md">
                      ↗
                    </span>
                  </div>
                  <div className="relative z-10 text-white">
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-eclipse-mist">
                      {room.tier}
                    </span>
                    <h3 className="mt-0.5 font-display text-xl font-bold leading-tight text-white sm:text-2xl">
                      {room.name}
                    </h3>
                    <div className="mt-3 flex items-center justify-between border-t border-eclipse-mist/25 pt-2.5">
                      <span className="font-display text-lg font-bold text-eclipse-mist">
                        {formatNaira(room.priceNaira)}
                        <span className="font-sans text-[10px] font-normal text-white/75">
                          {" "}
                          / night
                        </span>
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
        <div className="relative z-20 mt-3 flex items-center justify-end gap-2.5 px-4 sm:px-8">
          <button
            type="button"
            onClick={() => stepCarousel(-60)}
            aria-label="Rotate Left"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-eclipse-mist/45 bg-eclipse-twilight/90 text-white transition-colors hover:bg-eclipse-mist hover:text-eclipse-void"
          >
            ←
          </button>
          <button
            type="button"
            onClick={() => stepCarousel(60)}
            aria-label="Rotate Right"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-eclipse-mist/45 bg-eclipse-twilight/90 text-white transition-colors hover:bg-eclipse-mist hover:text-eclipse-void"
          >
            →
          </button>
        </div>
      </div>

      <div
        id="roomFullscreenOverlay"
        aria-hidden={!activeRoom}
        onClick={(event) => {
          if (event.target === event.currentTarget) setActiveRoomId(null);
        }}
        className={`fixed inset-0 z-50 flex items-center justify-center bg-eclipse-void/90 p-4 backdrop-blur-xl sm:p-8 ${
          activeRoom ? "is-open" : ""
        }`}
      >
        {activeRoom && (
          <div
            id="roomFullscreenCard"
            role="dialog"
            aria-modal="true"
            aria-labelledby="fsRoomTitle"
            onPointerLeave={(event) => {
              if (event.pointerType === "mouse") setActiveRoomId(null);
            }}
            className="relative flex h-[82vh] max-h-[720px] w-full max-w-5xl flex-col justify-between overflow-y-auto rounded-[32px] border-2 border-eclipse-mist/65 bg-eclipse-twilight p-6 text-white shadow-[0_0_50px_rgba(134,134,172,0.35)] sm:p-10"
          >
            <div className="absolute inset-0 z-0">
              <Image
                src={activeRoom.image}
                alt=""
                fill
                sizes="100vw"
                unoptimized
                className="scale-105 object-cover transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-eclipse-void via-eclipse-twilight/55 to-eclipse-void/45" />
            </div>
            <div className="relative z-10 flex items-center justify-between gap-4">
              <div className="flex min-w-0 items-center gap-2.5">
                <span className="rounded-full bg-eclipse-mist px-4 py-1.5 text-xs font-bold text-eclipse-void shadow-md">
                  {HOTEL_DATA.branches[activeRoom.branch].fullName}
                </span>
                <span className="hidden truncate rounded-full border border-eclipse-mist/35 bg-eclipse-void/85 px-4 py-1.5 text-xs text-white/90 backdrop-blur-md sm:inline-block">
                  {HOTEL_DATA.branches[activeRoom.branch].address}
                </span>
              </div>
              <button
                type="button"
                autoFocus
                onClick={() => setActiveRoomId(null)}
                className="shrink-0 cursor-pointer rounded-full border border-eclipse-mist/40 bg-eclipse-void/80 px-4 py-2 text-xs font-bold text-white backdrop-blur-md transition-colors hover:bg-eclipse-mist hover:text-eclipse-void"
              >
                Close ×
              </button>
            </div>
            <div className="relative z-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div className="max-w-2xl">
                <span className="text-xs font-bold uppercase tracking-[0.22em] text-eclipse-mist">
                  {activeRoom.specs}
                </span>
                <h3
                  id="fsRoomTitle"
                  className="mt-1 font-display text-3xl font-extrabold leading-tight text-white sm:text-5xl"
                >
                  {activeRoom.name}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/85 sm:text-base">
                  {activeRoom.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {activeRoom.amenities.map((amenity) => (
                    <span
                      key={amenity}
                      className="rounded-full border border-eclipse-mist/45 bg-eclipse-void/80 px-3.5 py-1 text-xs font-bold text-white backdrop-blur-md"
                    >
                      {amenity}
                    </span>
                  ))}
                </div>
              </div>
              <div className="flex shrink-0 flex-col items-start gap-4 sm:flex-row sm:items-center lg:flex-col lg:items-end">
                <div className="lg:text-right">
                  <span className="block text-[11px] font-bold uppercase tracking-widest text-eclipse-mist">
                    Direct Naira Rate
                  </span>
                  <span className="font-display text-3xl font-extrabold text-white sm:text-4xl">
                    {formatNaira(activeRoom.priceNaira)}
                  </span>
                  <span className="text-xs text-white/75"> / night</span>
                </div>
                <button
                  type="button"
                  onClick={reserveActiveRoom}
                  className="cursor-pointer rounded-full bg-eclipse-mist px-7 py-3.5 text-xs font-bold text-eclipse-void shadow-xl transition-all hover:bg-white sm:text-sm"
                >
                  Reserve This Room ↗
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
