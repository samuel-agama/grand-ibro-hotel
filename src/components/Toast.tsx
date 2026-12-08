"use client";

import { useEffect, useState } from "react";

const toastEventName = "grand-ibro-toast";

export function showToast(message: string) {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent(toastEventName, { detail: message }));
  }
}

export function SiteToast() {
  const [message, setMessage] = useState("");

  useEffect(() => {
    let timeout: number | undefined;
    const handleToast = (event: Event) => {
      const detail = (event as CustomEvent<string>).detail;
      setMessage(detail);
      window.clearTimeout(timeout);
      timeout = window.setTimeout(() => setMessage(""), 2800);
    };

    window.addEventListener(toastEventName, handleToast);
    return () => {
      window.removeEventListener(toastEventName, handleToast);
      window.clearTimeout(timeout);
    };
  }, []);

  return (
    <div
      role="status"
      aria-live="polite"
      className={`pointer-events-none fixed bottom-20 left-1/2 z-[60] -translate-x-1/2 transition-opacity duration-300 ${
        message ? "opacity-100" : "opacity-0"
      }`}
    >
      <div className="flex items-center gap-2 rounded-full border border-eclipse-mist/60 bg-eclipse-void px-5 py-2.5 text-xs font-bold text-white shadow-2xl">
        <span className="h-2 w-2 rounded-full bg-eclipse-mist" />
        <span>{message || " "}</span>
      </div>
    </div>
  );
}
