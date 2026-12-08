"use client";

import Image from "next/image";
import { useState } from "react";
import { BranchId, HOTEL_DATA } from "@/data/hotelData";
import { Navbar } from "@/components/Navbar";
import { showToast } from "@/components/Toast";

const imageFallback = (text: string) =>
  `https://placehold.co/1200x800/0F0E47/FFFFFF?text=${encodeURIComponent(text)}`;

function HotelImage({
  src,
  alt,
  fallback,
  sizes = "100vw",
  className,
}: {
  src: string;
  alt: string;
  fallback: string;
  sizes?: string;
  className: string;
}) {
  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      unoptimized
      onError={(event) => {
        event.currentTarget.src = imageFallback(fallback);
      }}
      className={className}
    />
  );
}

export function HeroSection({
  activeBranch,
  onBranchChange,
  onExplore,
  onReserve,
}: {
  activeBranch: BranchId;
  onBranchChange: (branch: BranchId) => void;
  onExplore: (branch: BranchId) => void;
  onReserve: () => void;
}) {
  const branch = HOTEL_DATA.branches[activeBranch];

  function toggleBranch() {
    onBranchChange(activeBranch === "main" ? "annex" : "main");
  }

  return (
    <div className="bg-eclipse-daylight px-3 pt-3 sm:px-5 sm:pt-5">
      <section
        id="top"
        className="relative flex h-[92vh] min-h-[640px] max-h-[920px] w-full flex-col justify-between overflow-hidden rounded-[28px] border border-eclipse-slate/45 bg-eclipse-void shadow-2xl sm:rounded-[36px]"
      >
        <div id="heroParallaxBg" className="pointer-events-none absolute inset-0 z-0">
          <HotelImage
            src={HOTEL_DATA.images.hero}
            alt="Grand Ibro Hotel & Annex Luxury Lobby in Wuse Zone 5, Abuja"
            fallback="Grand Ibro Hotel & Annex"
            sizes="100vw"
            className="hero-bg-sharp h-full w-full scale-[1.12] object-cover object-center opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-eclipse-void/85 via-eclipse-twilight/55 to-eclipse-void/95" />
          <div className="absolute inset-0 bg-gradient-to-r from-eclipse-void/92 via-eclipse-twilight/45 to-transparent" />
        </div>

        <div
          id="heroParallaxWatermark"
          className="pointer-events-none absolute inset-x-0 top-[20%] z-0 flex select-none justify-center overflow-hidden"
        >
          <span className="whitespace-nowrap font-display text-[15vw] font-extrabold leading-none tracking-tight text-white/[0.06]">
            GRAND IBRO
          </span>
        </div>

        <div className="relative z-30 pt-5 sm:pt-7">
          <Navbar
            activeBranch={activeBranch}
            onBranchChange={onBranchChange}
            onReserve={onReserve}
            isHome
          />
        </div>
        <div
          id="heroParallaxFg"
          className="relative z-20 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-between px-5 pb-6 pt-6 sm:px-10 sm:pb-10 sm:pt-10"
        >
          <div className="my-auto max-w-4xl">
            <p
              data-hero-stagger="1"
              className="hero-stagger mb-3 text-[11px] font-bold uppercase tracking-[0.28em] text-eclipse-mist sm:text-xs"
            >
              WUSE ZONE 5 &bull; ABUJA
            </p>
            <h1
              data-hero-stagger="2"
              className="hero-stagger font-display text-4xl font-extrabold leading-[0.98] tracking-tight text-white sm:text-6xl lg:text-[5.25rem]"
            >
              PLACES MADE
              <br />
              <span className="text-eclipse-mist">FOR COMFORT.</span>
            </h1>
          </div>

          <div className="grid grid-cols-1 items-end gap-6 pt-4 lg:grid-cols-12">
            <div data-hero-stagger="3" className="hero-stagger lg:col-span-5">
              <p className="max-w-sm text-xs leading-relaxed text-white/85 sm:text-sm">
                Executive rooms and suites in Wuse Zone 5, Abuja—built for rest, 24/7 power,
                and effortless stays.
              </p>
            </div>
            <div
              data-hero-stagger="4"
              className="hero-stagger hidden flex-col items-center justify-end pb-1 lg:col-span-3 lg:flex"
            >
              <a
                href="#pillars"
                className="group flex flex-col items-center gap-2 text-white/75 transition-colors hover:text-eclipse-mist"
              >
                <span className="text-[10px] font-bold uppercase tracking-[0.28em]">
                  SCROLL TO DISCOVER
                </span>
                <span className="h-7 w-px bg-eclipse-mist/60 transition-colors group-hover:bg-white" />
              </a>
            </div>
            <div
              data-hero-stagger="5"
              className="hero-stagger w-full max-w-xs lg:col-span-4 lg:justify-self-end"
            >
              <div className="rounded-2xl border border-eclipse-mist/45 bg-eclipse-twilight/85 p-4 shadow-2xl backdrop-blur-xl sm:p-5">
                <div className="mb-1.5 flex items-center justify-between text-[11px] text-eclipse-mist">
                  <span className="font-bold uppercase tracking-wider">Featured location</span>
                  <div className="flex items-center gap-2 font-bold">
                    <button
                      type="button"
                      onClick={toggleBranch}
                      aria-label="Previous featured location"
                      className="cursor-pointer transition-colors hover:text-white"
                    >
                      ←
                    </button>
                    <span className="text-white">{branch.counter}</span>
                    <button
                      type="button"
                      onClick={toggleBranch}
                      aria-label="Next featured location"
                      className="cursor-pointer transition-colors hover:text-white"
                    >
                      →
                    </button>
                  </div>
                </div>
                <div key={activeBranch} className="branch-fade">
                  <h2 className="font-display text-xl font-bold leading-tight text-white">
                    {branch.fullName}
                  </h2>
                  <p className="mt-1 truncate text-xs text-white/75">{branch.address}</p>
                </div>
                <div className="mt-3.5 flex items-center justify-between border-t border-eclipse-slate/60 pt-3">
                  <button
                    type="button"
                    onClick={() => onExplore(activeBranch)}
                    className="flex w-full cursor-pointer items-center justify-between text-xs font-bold text-eclipse-mist transition-colors hover:text-white"
                  >
                    <span>Explore location</span>
                    <span>↗</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export function PillarsSection({
  onSelectBranch,
}: {
  onSelectBranch: (branch: BranchId) => void;
}) {
  return (
    <section
      id="pillars"
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        <div className="reveal-up" style={{ transitionDelay: "0ms" }}>
          <button
            type="button"
            onClick={() => onSelectBranch("main")}
            className="pillar-zoom-card flex h-full w-full cursor-pointer flex-col justify-between rounded-[24px] border border-eclipse-slate/60 bg-eclipse-void p-7 text-left text-white sm:p-8"
          >
            <div>
              <span className="inline-block border-b border-eclipse-mist/40 pb-0.5 font-display text-lg font-bold text-eclipse-mist">
                01
              </span>
              <h3 className="mt-5 font-display text-2xl font-bold leading-tight text-white sm:text-3xl">
                Main Hotel
                <span className="mt-1 block text-lg font-semibold text-eclipse-mist sm:text-xl">
                  Michael Okpara St
                </span>
              </h3>
              <p className="mt-3.5 text-sm leading-relaxed text-white/80">
                Our flagship Wuse Zone 5 address featuring executive suites, a 250-seat
                conference &amp; banquet hall, and immediate access to Abuja’s Central
                Business District.
              </p>
            </div>
            <div className="mt-8 flex items-center justify-between border-t border-eclipse-slate/50 pt-4 text-xs font-bold text-eclipse-mist">
              <span>View Main Hotel Rooms</span>
              <span>↗</span>
            </div>
          </button>
        </div>

        <div className="reveal-up" style={{ transitionDelay: "90ms" }}>
          <button
            type="button"
            onClick={() => onSelectBranch("annex")}
            className="pillar-zoom-card flex h-full w-full cursor-pointer flex-col justify-between rounded-[24px] border-2 border-eclipse-slate/40 bg-white p-7 text-left text-eclipse-void shadow-sm sm:p-8"
          >
            <div>
              <span className="inline-block border-b border-eclipse-slate/35 pb-0.5 font-display text-lg font-bold text-eclipse-slate">
                02
              </span>
              <h3 className="mt-5 font-display text-2xl font-bold leading-tight text-eclipse-void sm:text-3xl">
                Grand Ibro Annex
                <span className="mt-1 block text-lg font-semibold text-eclipse-slate sm:text-xl">
                  Sokode Crescent
                </span>
              </h3>
              <p className="mt-3.5 text-sm leading-relaxed text-eclipse-twilight/85">
                Tucked along tranquil Sokode Crescent in the Wuse Zone 5 / Jabi
                corridor—tailored for quieter executive retreats and swift access to Jabi Lake
                Mall &amp; Utako.
              </p>
            </div>
            <div className="mt-8 flex items-center justify-between border-t border-eclipse-mist/35 pt-4 text-xs font-bold text-eclipse-slate">
              <span>View Annex Rooms</span>
              <span>↗</span>
            </div>
          </button>
        </div>

        <div className="reveal-up" style={{ transitionDelay: "180ms" }}>
          <button
            type="button"
            onClick={() =>
              document.getElementById("amenities")?.scrollIntoView({ behavior: "smooth" })
            }
            className="pillar-zoom-card flex h-full w-full cursor-pointer flex-col justify-between rounded-[24px] border border-eclipse-mist/45 bg-eclipse-twilight p-7 text-left text-white sm:p-8"
          >
            <div>
              <span className="inline-block border-b border-eclipse-mist/40 pb-0.5 font-display text-lg font-bold text-eclipse-mist">
                03
              </span>
              <h3 className="mt-5 font-display text-2xl font-bold leading-tight text-white sm:text-3xl">
                24/7 Power &amp;
                <span className="mt-1 block text-lg font-semibold text-eclipse-mist sm:text-xl">
                  Executive Security
                </span>
              </h3>
              <p className="mt-3.5 text-sm leading-relaxed text-white/85">
                Dual soundproof backup generators, fiber Wi-Fi, gated armed security, and
                all-day Nigerian &amp; continental dining across both locations.
              </p>
            </div>
            <div className="mt-8 flex items-center justify-between border-t border-eclipse-slate/50 pt-4 text-xs font-bold text-eclipse-mist">
              <span>Explore Amenities</span>
              <span>↗</span>
            </div>
          </button>
        </div>
      </div>

      <div className="reveal-up mx-auto mt-20 max-w-5xl text-center sm:mt-24">
        <span className="mb-5 inline-block rounded-full border border-eclipse-slate/35 bg-eclipse-mist/20 px-4 py-1 text-[11px] font-bold uppercase tracking-[0.22em] text-eclipse-twilight">
          Where Luxury Meets Abuja Hospitality
        </span>
        <h2
          id="editorialIlluminatedHeading"
          className="font-display text-3xl font-extrabold leading-[1.14] text-eclipse-void sm:text-5xl lg:text-[3.5rem]"
        >
          <span className="illum-word">Creating</span>{" "}
          <span className="illum-word">Memorable</span>{" "}
          <span className="illum-word">Stays</span>{" "}
          <span className="illum-word">With</span>{" "}
          <span className="img-zoom-frame relative mx-1.5 my-1 inline-block h-10 w-24 align-middle overflow-hidden rounded-full border-2 border-eclipse-slate shadow-md sm:h-12 sm:w-28">
            <HotelImage
              src={HOTEL_DATA.images.editorial}
              alt="Grand Ibro Suite Interior"
              fallback="Suite"
              className="h-full w-full object-cover"
            />
          </span>{" "}
          <span className="illum-word text-eclipse-slate">Sophisticated</span>{" "}
          <span className="illum-word text-eclipse-slate">Design</span>{" "}
          <span className="illum-word">&amp;</span>{" "}
          <span className="illum-word">Genuine</span>{" "}
          <span className="illum-word">Abuja</span>{" "}
          <span className="illum-word">Hospitality.</span>
        </h2>
      </div>
    </section>
  );
}

export function EventsBanner({
  onReserve,
}: {
  onReserve: () => void;
}) {
  return (
    <section id="amenities" className="px-3 py-8 sm:px-5 sm:py-12">
      <div className="group reveal-up relative mx-auto flex min-h-[360px] max-w-7xl items-center overflow-hidden rounded-[28px] border border-eclipse-slate/50 bg-eclipse-void p-7 shadow-xl sm:min-h-[420px] sm:rounded-[36px] sm:p-14">
        <div className="img-zoom-frame absolute inset-0 z-0">
          <HotelImage
            src={HOTEL_DATA.images.events}
            alt="Grand Ibro Executive Dining and Banquet Hall"
            fallback="Grand Ibro Banquet & Dining"
            className="h-full w-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-eclipse-void/95 via-eclipse-twilight/70 to-transparent" />
        </div>
        <div className="relative z-10 max-w-xl text-white">
          <span className="text-xs font-bold uppercase tracking-[0.22em] text-eclipse-mist">
            Events, Dining &amp; Comfort
          </span>
          <h2 className="mt-2 font-display text-3xl font-extrabold leading-tight sm:text-5xl">
            Enjoy Refined Comfort In{" "}
            <span className="text-eclipse-mist">Every Abuja Stay.</span>
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-white/85 sm:text-base">
            From 250-capacity conference and banquet halls on Michael Okpara Street to
            all-day signature dining and 24/7 room service.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={onReserve}
              className="cursor-pointer rounded-full bg-eclipse-mist px-6 py-3.5 text-xs font-bold text-eclipse-void transition-all hover:bg-white sm:text-sm"
            >
              Book Your Stay
            </button>
            <a
              href={`https://wa.me/?text=${encodeURIComponent("Hello Grand Ibro Hotel, I would like to enquire about a conference or event.")}`}
              target="_blank"
              rel="noreferrer"
              className="cursor-pointer rounded-full border border-eclipse-mist/50 bg-eclipse-twilight/80 px-6 py-3.5 text-xs font-bold text-white backdrop-blur-md transition-all hover:bg-eclipse-slate sm:text-sm"
            >
              Conference Inquiry
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function LocationsShowcase({
  activeBranch,
  onBranchChange,
  onReserve,
}: {
  activeBranch: BranchId;
  onBranchChange: (branch: BranchId) => void;
  onReserve: (branch?: BranchId) => void;
}) {
  const [copyLabel, setCopyLabel] = useState("Copy Street Address");
  const branch = HOTEL_DATA.branches[activeBranch];

  async function copyAddress() {
    try {
      await navigator.clipboard.writeText(branch.address);
      setCopyLabel("Address Copied!");
      showToast(`Copied: ${branch.address}`);
      window.setTimeout(() => setCopyLabel("Copy Street Address"), 2200);
    } catch {
      showToast("Could not copy the address. Please copy it manually.");
    }
  }

  return (
    <section
      id="locations"
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="reveal-up lg:col-span-5">
          <div className="img-zoom-frame relative h-[430px] w-full rounded-[28px] border border-eclipse-slate/45 bg-eclipse-void shadow-lg sm:h-[500px]">
            <HotelImage
              src={HOTEL_DATA.images.lounge}
              alt="Grand Ibro Signature Restaurant & Lounge"
              fallback="Grand Ibro Signature Lounge"
              sizes="(min-width: 1024px) 42vw, 100vw"
              className="h-full w-full object-cover"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-eclipse-void/90 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 text-white">
              <span className="text-[11px] font-bold uppercase tracking-widest text-eclipse-mist">
                Central Wuse Zone 5 Axis
              </span>
              <p className="mt-1 font-display text-xl font-bold leading-snug">
                The Ibro Signature Lounge &amp; Dining
              </p>
            </div>
          </div>
        </div>

        <div
          id="locationDetailsPanel"
          className="reveal-up lg:col-span-7"
        >
          <div key={activeBranch} className="branch-fade">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="inline-block rounded-full border border-eclipse-slate/35 bg-eclipse-mist/20 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-eclipse-twilight">
                Strategic Abuja Access
              </span>
              <div className="inline-flex rounded-full border border-eclipse-slate/35 bg-eclipse-mist/25 p-1">
                {(["main", "annex"] as BranchId[]).map((id) => (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={activeBranch === id}
                    onClick={() => onBranchChange(id)}
                    className={`cursor-pointer rounded-full px-3.5 py-1 text-xs font-bold transition-all ${
                      activeBranch === id
                        ? "bg-eclipse-void text-white"
                        : "text-eclipse-twilight hover:text-eclipse-void"
                    }`}
                  >
                    {id === "main" ? "Main Hotel" : "Annex"}
                  </button>
                ))}
              </div>
            </div>

            <h2 className="mt-4 font-display text-3xl font-extrabold leading-tight text-eclipse-void sm:text-5xl">
              {branch.fullName} —{" "}
              <span className="text-eclipse-slate">{branch.headlineAccent}</span>
            </h2>
            <p className="mt-2.5 text-sm font-bold text-eclipse-void sm:text-base">
              {branch.address}
            </p>
            <p className="mt-3.5 text-sm leading-relaxed text-eclipse-twilight/85 sm:text-base">
              {branch.directions}
            </p>

            <div className="mt-7 grid grid-cols-3 gap-3 sm:gap-4">
              {HOTEL_DATA.landmarks.map((landmark) => (
                <div
                  key={landmark.id}
                  tabIndex={0}
                  className="distance-glow-card cursor-default rounded-2xl p-3 text-center sm:p-5"
                >
                  <p className="font-display text-lg font-extrabold leading-tight text-eclipse-void sm:text-2xl">
                    {branch.driveTimes[landmark.id]}
                  </p>
                  <p className="mt-1.5 text-[9px] font-bold uppercase tracking-wider text-eclipse-slate sm:text-[11px]">
                    {landmark.shortLabel}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onReserve(activeBranch)}
                className="cursor-pointer rounded-full bg-eclipse-void px-6 py-3 text-xs font-bold text-white shadow-md transition-colors hover:bg-eclipse-twilight sm:text-sm"
              >
                Reserve This Location
              </button>
              <button
                type="button"
                onClick={copyAddress}
                className="cursor-pointer rounded-full border border-eclipse-slate/45 bg-white px-5 py-3 text-xs font-bold text-eclipse-void transition-colors hover:bg-eclipse-mist/25 sm:text-sm"
              >
                {copyLabel}
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-2">
        {(["main", "annex"] as BranchId[]).map((id, index) => {
          const item = HOTEL_DATA.branches[id];
          const active = activeBranch === id;
          const image = id === "main" ? HOTEL_DATA.images.mainProperty : HOTEL_DATA.images.annexProperty;
          return (
            <div key={id} className={index === 0 ? "reveal-left" : "reveal-right"}>
              <article
                role="button"
                tabIndex={0}
                aria-pressed={active}
                onClick={() => onBranchChange(id)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") onBranchChange(id);
                }}
                className={`group flex h-full cursor-pointer flex-col justify-between rounded-[26px] border-2 bg-white p-5 shadow-md transition-all duration-300 sm:p-7 ${
                  active
                    ? "border-eclipse-slate ring-4 ring-eclipse-mist/25"
                    : "border-eclipse-mist/45 hover:border-eclipse-slate"
                }`}
              >
                <div>
                  <div className="img-zoom-frame relative h-60 w-full rounded-[20px] bg-eclipse-void">
                    <HotelImage
                      src={image}
                      alt={`${item.fullName} - ${item.address}`}
                      fallback={item.fullName}
                      sizes="(min-width: 1024px) 45vw, 100vw"
                      className="h-full w-full object-cover"
                    />
                    {active && (
                      <span className="absolute right-4 top-4 rounded-full border border-eclipse-mist/50 bg-eclipse-void px-3.5 py-1 text-xs font-bold text-white shadow-md">
                        ✓ Active Location
                      </span>
                    )}
                  </div>
                  <div className="mt-5">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-display text-2xl font-bold leading-tight text-eclipse-void">
                        {item.fullName}
                      </h3>
                      <span className="text-sm font-bold text-eclipse-slate">
                        From ₦{id === "main" ? "38,000" : "35,000"} / night
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs font-semibold text-eclipse-twilight/80 sm:text-sm">
                      {item.address}
                    </p>
                  </div>
                </div>
                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-eclipse-mist/35 pt-4">
                  <span className="text-xs font-bold text-eclipse-slate">
                    {id === "main" ? "Flagship • 250-Seat Banquet" : "Quiet Crescent • Near Jabi Mall"}
                  </span>
                  <button
                    type="button"
                    onClick={(event) => {
                      event.stopPropagation();
                      onReserve(id);
                    }}
                    className={`cursor-pointer rounded-full px-5 py-2 text-xs font-bold text-white transition-colors ${
                      id === "main"
                        ? "bg-eclipse-void hover:bg-eclipse-slate"
                        : "bg-eclipse-twilight hover:bg-eclipse-slate"
                    }`}
                  >
                    Reserve This Location
                  </button>
                </div>
              </article>
            </div>
          );
        })}
      </div>

      <div className="mt-16 grid grid-cols-1 items-stretch gap-6 md:grid-cols-3">
        <FeatureCard
          image={HOTEL_DATA.images.elegantRooms}
          alt="Elegant Guest Rooms"
          label="01 • Comfort"
          title="Elegant Rooms"
          copy="Thoughtfully appointed rooms with ergonomic workspaces, silent split AC, and crisp hotel-grade linens."
        />
        <FeatureCard
          image={HOTEL_DATA.images.premiumSuites}
          alt="Premium Diplomatic & Royal Suites"
          label="02 • Flagship"
          title="Premium Suites"
          copy="Expansive Diplomatic and Royal Suites featuring private living lounges, VIP airport protocol options, and complimentary breakfast."
          dark
        />
        <FeatureCard
          image={HOTEL_DATA.images.exclusiveServices}
          alt="Exclusive Corporate & Concierge Services"
          label="03 • Concierge"
          title="Exclusive Services"
          copy="24/7 front-desk concierge, corporate group invoicing, laundry express, and secure gated parking at both branches."
          twilight
        />
      </div>
    </section>
  );
}

function FeatureCard({
  image,
  alt,
  label,
  title,
  copy,
  dark = false,
  twilight = false,
}: {
  image: string;
  alt: string;
  label: string;
  title: string;
  copy: string;
  dark?: boolean;
  twilight?: boolean;
}) {
  const colors = dark
    ? "border-2 border-eclipse-mist/65 bg-eclipse-void text-white shadow-xl"
    : twilight
      ? "border border-eclipse-mist/40 bg-eclipse-twilight text-white shadow-md"
      : "border border-eclipse-slate/35 bg-white text-eclipse-void shadow-sm";

  return (
    <div className="reveal-up" style={{ transitionDelay: dark ? "100ms" : twilight ? "200ms" : "0ms" }}>
      <article className={`pillar-zoom-card flex h-full flex-col justify-between rounded-[24px] p-6 ${colors}`}>
        <div className="img-zoom-frame relative h-44 w-full rounded-2xl bg-eclipse-void">
          <HotelImage
            src={image}
            alt={alt}
            fallback={title}
            className="h-full w-full object-cover"
          />
        </div>
        <div className="mt-5">
          <span className="text-xs font-bold uppercase tracking-wider text-eclipse-slate">
            {label}
          </span>
          <h3 className={`mt-1 font-display text-2xl font-bold leading-tight ${dark || twilight ? "text-white" : "text-eclipse-void"}`}>
            {title}
          </h3>
          <p className={`mt-2 text-xs leading-relaxed sm:text-sm ${dark || twilight ? "text-white/80" : "text-eclipse-twilight/80"}`}>
            {copy}
          </p>
        </div>
      </article>
    </div>
  );
}
