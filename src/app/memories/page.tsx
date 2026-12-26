"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight, Heart, X } from "lucide-react";
import Navbar from "@/components/Navbar";

// ✏️ Change the captions to your own memories.
const captions = [
  "Where my smile begins",
  "My favourite person",
  "A moment to keep",
  "Just us",
  "That beautiful smile",
  "My happy place",
  "Little joys",
  "You make it special",
  "A day to remember",
  "Heart full of you",
  "Always you",
  "Sweetest memory",
  "My sunshine",
  "Together is better",
  "Forever starts here",
];

// Photos: public/pic1.jpeg to public/pic15.jpeg
const photos = captions.map((caption, i) => ({ src: `/pic${i + 1}.jpeg`, caption }));

const tilts = ["-rotate-3", "rotate-2", "-rotate-1", "rotate-3", "-rotate-2", "rotate-1"];

export default function MemoriesPage() {
  const [active, setActive] = useState<number | null>(null);
  const touchStart = useRef(0);
  const isOpen = active !== null;

  const move = (step: number) =>
    setActive((current) => (current === null ? null : (current + step + photos.length) % photos.length));

  useEffect(() => {
    if (!isOpen) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActive(null);
      if (event.key === "ArrowRight") move(1);
      if (event.key === "ArrowLeft") move(-1);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen]);

  return (
    <main className="relative min-h-screen overflow-hidden bg-[radial-gradient(ellipse_at_top,#4a2c22_0%,#24130f_50%,#100807_100%)] px-4 pb-16 text-ivory">
      <Navbar />

      <section className="mx-auto max-w-4xl pt-32 text-center md:pt-40">
        <p className="animate-fade-up text-[11px] tracking-[0.45em] text-gold">OUR PHOTO ALBUM</p>
        <h1 className="animate-fade-up stagger-2 mt-4 font-serif text-5xl md:text-7xl">
          Our Memories
          <span className="block py-2 font-script text-5xl text-blush md:text-7xl">with my Disha</span>
        </h1>
        <p className="animate-fade-up stagger-3 mx-auto mt-3 max-w-md leading-8 text-ivory/70">
          Little moments that mean everything. Tap a photo to see it closer.
        </p>
        <div className="rose-divider mx-auto mt-7 w-40" />
      </section>

      {/* POLAROID WALL */}
      <section className="mx-auto mt-12 grid max-w-6xl grid-cols-2 gap-4 sm:gap-7 md:grid-cols-3">
        {photos.map((photo, index) => (
          <div
            key={photo.src}
            className="animate-section"
            style={{ animationDelay: `${(index % 6) * 120}ms` }}
          >
            <button
              type="button"
              onClick={() => setActive(index)}
              aria-label={`Open photo: ${photo.caption}`}
              className={`block w-full rounded-md bg-[#fbf5ea] p-2 pb-3 shadow-[0_20px_45px_rgba(0,0,0,0.5)] transition duration-500 hover:z-10 hover:rotate-0 hover:scale-105 active:scale-95 sm:p-3 ${tilts[index % tilts.length]}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={photo.src}
                alt={photo.caption}
                loading="lazy"
                className="aspect-[4/5] w-full rounded-sm object-cover"
              />
              <span className="mt-2 block font-script text-lg leading-tight text-[#5a3328] sm:text-2xl">
                {photo.caption}
              </span>
            </button>
          </div>
        ))}
      </section>

      <div className="mt-16 text-center">
        <Heart size={32} className="animate-heartbeat mx-auto fill-rose-luxe text-rose-luxe" />
        <p className="mt-4 font-script text-3xl text-blush">And many more to come.</p>
        <Link href="/letters" className="luxury-button mt-8 text-sm">
          Next: Love Letters
          <ArrowRight size={17} />
        </Link>
      </div>

      {/* FULL SCREEN PHOTO */}
      {active !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={photos[active].caption}
          className="animate-fade fixed inset-0 z-[70] flex flex-col items-center justify-center bg-black/95 px-4"
          onTouchStart={(event) => (touchStart.current = event.touches[0].clientX)}
          onTouchEnd={(event) => {
            const distance = event.changedTouches[0].clientX - touchStart.current;
            if (Math.abs(distance) > 50) move(distance < 0 ? 1 : -1);
          }}
        >
          <button
            type="button"
            onClick={() => setActive(null)}
            aria-label="Close photo"
            className="absolute right-4 top-4 flex h-12 w-12 items-center justify-center rounded-full bg-white/10"
          >
            <X size={22} />
          </button>

          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            key={photos[active].src}
            src={photos[active].src}
            alt={photos[active].caption}
            className="animate-fade max-h-[70vh] max-w-full rounded-xl border border-gold/40 object-contain"
          />

          <p className="mt-5 text-center font-script text-3xl text-blush">{photos[active].caption}</p>

          <div className="mt-5 flex items-center gap-6">
            <button
              type="button"
              onClick={() => move(-1)}
              aria-label="Previous photo"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-gold/40 text-gold"
            >
              <ChevronLeft />
            </button>
            <span className="text-xs tracking-widest text-ivory/70">
              {active + 1} / {photos.length}
            </span>
            <button
              type="button"
              onClick={() => move(1)}
              aria-label="Next photo"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-gold/40 text-gold"
            >
              <ChevronRight />
            </button>
          </div>
        </div>
      )}
    </main>
  );
}