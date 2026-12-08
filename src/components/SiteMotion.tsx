"use client";

import { useEffect } from "react";

export function SiteMotion() {
  useEffect(() => {
    const heroTimers: number[] = [];
    document.querySelectorAll<HTMLElement>("[data-hero-stagger]").forEach((element) => {
      const order = Number(element.dataset.heroStagger) || 0;
      heroTimers.push(
        window.setTimeout(() => element.classList.add("is-visible"), 180 + order * 115),
      );
    });

    const revealElements = document.querySelectorAll<HTMLElement>(
      ".reveal-left, .reveal-right, .reveal-up",
    );
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -60px 0px" },
    );
    revealElements.forEach((element) => revealObserver.observe(element));

    const bgLayer = document.getElementById("heroParallaxBg");
    const watermarkLayer = document.getElementById("heroParallaxWatermark");
    const fgLayer = document.getElementById("heroParallaxFg");
    const editorialHeading = document.getElementById("editorialIlluminatedHeading");
    const illumWords = editorialHeading?.querySelectorAll<HTMLElement>(".illum-word") ?? [];
    let ticking = false;

    function onScrollFrame() {
      const scrollY = window.scrollY;
      const viewportHeight = window.innerHeight;
      if (scrollY < viewportHeight * 1.25) {
        if (bgLayer) bgLayer.style.transform = `translate3d(0, ${scrollY * 0.34}px, 0)`;
        if (watermarkLayer) {
          watermarkLayer.style.transform = `translate3d(0, ${scrollY * 0.18}px, 0)`;
        }
        if (fgLayer) fgLayer.style.transform = `translate3d(0, ${scrollY * -0.08}px, 0)`;
      }

      if (editorialHeading && illumWords.length > 0) {
        const rect = editorialHeading.getBoundingClientRect();
        const progress = Math.min(
          1,
          Math.max(0, (viewportHeight * 0.85 - rect.top) / (viewportHeight * 0.45)),
        );
        illumWords.forEach((word, index) => {
          word.style.opacity = progress >= index / illumWords.length ? "1" : "0.32";
        });
      }
      ticking = false;
    }

    function onScroll() {
      if (ticking) return;
      window.requestAnimationFrame(onScrollFrame);
      ticking = true;
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScrollFrame();

    return () => {
      heroTimers.forEach(window.clearTimeout);
      revealObserver.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return null;
}
