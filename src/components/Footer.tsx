"use client";

import Image from "next/image";
import Link from "next/link";
import { FormEvent, useState } from "react";
import { HOTEL_DATA } from "@/data/hotelData";
import { showToast } from "@/components/Toast";

export function Footer({ isHome = false }: { isHome?: boolean }) {
  const [email, setEmail] = useState("");
  const sectionHref = (section: string) => (isHome ? `#${section}` : `/#${section}`);
  const conciergeText = encodeURIComponent(
    "Hello Grand Ibro Concierge, I have an inquiry regarding Grand Ibro Hotel & Annex in Abuja.",
  );
  const links = [
    { href: sectionHref("top"), label: "Home" },
    { href: sectionHref("rooms"), label: "Rooms & Suites" },
    { href: sectionHref("locations"), label: "Main Hotel & Annex" },
    { href: sectionHref("amenities"), label: "Banquet & Dining" },
  ];

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    showToast(`Inquiry preview prepared for ${email}. No message was sent.`);
    setEmail("");
  }

  return (
    <>
      <footer id="contact" className="px-3 pb-3 sm:px-5 sm:pb-5">
        <div className="relative overflow-hidden rounded-[28px] border border-eclipse-slate/50 bg-eclipse-void px-6 pb-6 pt-14 text-white shadow-2xl sm:rounded-[36px] sm:px-12 sm:pb-6 sm:pt-20">
          <div className="pointer-events-none absolute inset-0 z-0">
            <Image
              src={HOTEL_DATA.images.footer}
              alt="Grand Ibro Hotel Chandelier Lobby"
              fill
              sizes="100vw"
              unoptimized
              onError={(event) => {
                event.currentTarget.src =
                  "https://placehold.co/1600x800/0F0E47/FFFFFF?text=Grand+Ibro+Hotels+Abuja";
              }}
              className="object-cover opacity-20"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-eclipse-void/92 via-eclipse-twilight/90 to-eclipse-void" />
          </div>

          <div className="relative z-10 mx-auto max-w-6xl">
            <div className="grid grid-cols-1 gap-10 border-b border-eclipse-slate/45 pb-12 md:grid-cols-12">
              <div className="space-y-3 md:col-span-3">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-eclipse-mist">
                  Navigation
                </p>
                <ul className="space-y-2 text-sm text-white/80">
                  {links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="transition-colors hover:text-eclipse-mist"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-4 md:col-span-5">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-eclipse-mist">
                  Our Abuja Locations
                </p>
                <div className="space-y-3 text-sm">
                  <div>
                    <p className="font-bold text-white">Grand Ibro Main Hotel</p>
                    <p className="text-white/75">
                      {HOTEL_DATA.branches.main.address}
                    </p>
                  </div>
                  <div>
                    <p className="font-bold text-white">Grand Ibro Annex</p>
                    <p className="text-white/75">
                      {HOTEL_DATA.branches.annex.address}
                    </p>
                  </div>
                  <p className="pt-1 text-xs font-bold text-eclipse-mist">
                    24/7 Front Desk: +234 (0) 800 GRAND IBRO &bull;
                    {" "}reservations@grandibrohotels.com
                  </p>
                </div>
              </div>

              <div className="space-y-3 md:col-span-4">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-eclipse-mist">
                  Direct Concierge &amp; Rates
                </p>
                <p className="text-sm leading-relaxed text-white/75">
                  Request corporate group tariffs or send your email for seasonal executive
                  offers.
                </p>
                <form
                  onSubmit={handleSubmit}
                  className="flex items-center rounded-full border border-eclipse-mist/40 bg-eclipse-twilight/90 p-1.5 backdrop-blur-md"
                >
                  <label className="sr-only" htmlFor="footerEmailInput">
                    Email address
                  </label>
                  <input
                    type="email"
                    id="footerEmailInput"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="Enter your email..."
                    required
                    className="w-full bg-transparent px-3.5 py-2 text-xs text-white placeholder-white/45 focus:outline-none sm:text-sm"
                  />
                  <button
                    type="submit"
                    className="shrink-0 cursor-pointer rounded-full bg-eclipse-mist px-4 py-2.5 text-xs font-bold text-eclipse-void transition-colors hover:bg-white"
                  >
                    Send
                  </button>
                </form>
                <a
                  href={`https://wa.me/?text=${conciergeText}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex cursor-pointer items-center gap-2 pt-1 text-xs font-bold text-eclipse-mist transition-colors hover:text-white"
                >
                  <span>Message 24/7 WhatsApp Desk ↗</span>
                </a>
              </div>
            </div>

            <div className="flex flex-col items-center justify-between gap-2 pt-5 text-xs text-eclipse-mist/85 sm:flex-row">
              <span>© 2026 Grand Ibro Hotel &amp; Annex Abuja. All rights reserved.</span>
              <span>Wuse Zone 5 • Michael Okpara St &amp; Sokode Crescent</span>
            </div>
            <div className="mt-4 select-none overflow-hidden text-center">
              <p className="whitespace-nowrap font-display text-[8.5vw] font-extrabold leading-[0.92] tracking-tight text-white/[0.12]">
                GRAND IBRO HOTELS
              </p>
            </div>
          </div>
        </div>
      </footer>

      <a
        href={`https://wa.me/?text=${conciergeText}`}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with Grand Ibro WhatsApp Concierge"
        className="fixed bottom-5 right-5 z-40 flex items-center gap-2.5 rounded-full border border-eclipse-mist/60 bg-eclipse-void px-4 py-3.5 text-white shadow-2xl transition-all hover:scale-105 hover:bg-eclipse-mist hover:text-eclipse-void"
      >
        <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-eclipse-mist" />
        <span className="text-xs font-bold sm:text-sm">WhatsApp Concierge</span>
      </a>
    </>
  );
}
