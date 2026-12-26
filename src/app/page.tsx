"use client";

import { useEffect } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import RomanticParticles from "@/components/RomanticParticles";

import {
  Heart,
  Gift,
  Sparkles,
  Images,
  Mail,
  Gamepad2,
  Infinity,
  ArrowUpRight,
  ChevronDown,
} from "lucide-react";

const experiences = [
  {
    number: "01",
    title: "Birthday Celebration",
    description: "A beautiful day dedicated entirely to you.",
    href: "/birthday",
    icon: Gift,
  },
  {
    number: "02",
    title: "A Special Surprise",
    description: "Something magical is waiting for you.",
    href: "/surprise",
    icon: Sparkles,
  },
  {
    number: "03",
    title: "Our Memories",
    description: "Little moments that mean everything.",
    href: "/memories",
    icon: Images,
  },
  {
    number: "04",
    title: "Love Letters",
    description: "Words that come straight from my heart.",
    href: "/letters",
    icon: Mail,
  },
  {
    number: "05",
    title: "Love Games",
    description: "A little fun in our world of love.",
    href: "/games",
    icon: Gamepad2,
  },
  {
    number: "06",
    title: "Forever & Always",
    description: "One promise, a thousand lifetimes.",
    href: "/forever",
    icon: Infinity,
  },
];

const floatingHearts = [
  { left: "5%", delay: "0s", duration: "17s", size: "17px" },
  { left: "14%", delay: "5s", duration: "21s", size: "12px" },
  { left: "25%", delay: "2s", duration: "19s", size: "20px" },
  { left: "37%", delay: "8s", duration: "23s", size: "14px" },
  { left: "49%", delay: "3s", duration: "18s", size: "16px" },
  { left: "61%", delay: "7s", duration: "22s", size: "11px" },
  { left: "72%", delay: "1s", duration: "20s", size: "19px" },
  { left: "84%", delay: "6s", duration: "24s", size: "14px" },
  { left: "94%", delay: "4s", duration: "19s", size: "18px" },
];

export default function Home() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    document
      .querySelectorAll(".reveal-on-scroll")
      .forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  return (
    <main className="relative isolate min-h-screen overflow-hidden text-ivory">
      <RomanticParticles />

      {/* FLOATING HEARTS */}
      <div
        className="pointer-events-none fixed inset-0 z-[1] overflow-hidden"
        aria-hidden="true"
      >
        {floatingHearts.map((heart, index) => (
          <span
            key={index}
            className="floating-heart absolute select-none"
            style={{
              left: heart.left,
              bottom: "-10vh",
              fontSize: heart.size,
              animationDelay: heart.delay,
              animationDuration: heart.duration,
            }}
          >
            ♡
          </span>
        ))}
      </div>

      <Navbar />

      {/* HERO */}
      <section className="relative z-10 flex min-h-svh items-center justify-center px-5 pb-16 pt-28">
        <div className="pointer-events-none absolute -left-32 top-32 h-80 w-80 animate-glow rounded-full bg-rose-luxe/20 blur-[100px]" />
        <div className="pointer-events-none absolute -right-32 bottom-20 h-96 w-96 animate-glow rounded-full bg-gold/15 blur-[110px]" />

        <div className="relative z-10 mx-auto max-w-5xl text-center">
          <div className="glass-effect stagger-1 mb-8 inline-flex animate-fade-up items-center gap-2 rounded-full px-5 py-2.5">
            <Sparkles size={14} className="animate-soft-float text-gold" />
            <span className="text-[10px] tracking-[0.3em] text-gold">
              MADE WITH ALL MY LOVE
            </span>
          </div>

          <p className="stagger-2 animate-fade-up font-script text-4xl text-blush sm:text-5xl">
            For my Disha
          </p>

          <h1 className="stagger-3 mt-2 animate-fade-up font-serif text-6xl leading-[1.05] sm:text-7xl md:text-8xl lg:text-9xl">
            Falling in
            <br />
            <span className="text-gold-shimmer inline-block px-3 pb-3 italic">
              Love.
            </span>
          </h1>

          <p className="stagger-4 mx-auto mt-6 max-w-xl animate-fade-up text-sm leading-8 text-ivory/70 md:text-base">
            A little world created especially for you, Disha. Filled with
            beautiful moments, unexpected surprises, sweet memories and
            everything my heart wants to say.
          </p>

          <div className="stagger-5 mt-10 flex animate-fade-up flex-col items-center justify-center gap-4 sm:flex-row">
            <a href="#explore" className="luxury-button w-full max-w-xs text-sm sm:w-auto">
              Explore Our World
              <ArrowUpRight size={17} />
            </a>

            <Link
              href="/surprise"
              className="love-button glass-effect flex min-h-12 w-full max-w-xs items-center justify-center rounded-full px-8 text-sm text-gold sm:w-auto"
            >
              Open Your Surprise ♡
            </Link>
          </div>

          <div className="stagger-6 mt-14 flex animate-fade-up flex-col items-center gap-3 text-gold/70">
            <span className="text-[9px] tracking-[0.4em]">SCROLL TO EXPLORE</span>
            <ChevronDown size={18} className="animate-bounce" />
          </div>
        </div>
      </section>

      {/* EXPERIENCE CARDS */}
      <section id="explore" className="relative z-10 px-5 py-20 md:px-12 md:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 text-center">
            <p className="reveal-on-scroll mb-4 text-[10px] tracking-[0.45em] text-gold">
              YOUR LITTLE SURPRISES
            </p>

            <h2 className="reveal-on-scroll font-serif text-4xl md:text-6xl">
              A World Made for You
            </h2>

            <p className="reveal-on-scroll mx-auto mt-5 max-w-lg text-sm leading-7 text-ivory/65">
              Six little chapters, each holding something special. Choose where
              our story takes you.
            </p>

            <div className="reveal-on-scroll rose-divider mx-auto mt-7 w-40" />
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {experiences.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.number}
                  className="reveal-on-scroll"
                  style={{ animationDelay: `${(index % 3) * 150}ms` }}
                >
                  <Link
                    href={item.href}
                    className="love-card luxury-card group flex h-full min-h-[250px] flex-col p-7"
                  >
                    <div className="mb-7 flex items-center justify-between">
                      <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-gold/30 bg-gradient-to-br from-gold/20 to-rose-luxe/20 transition-transform duration-500 group-hover:rotate-6 group-hover:scale-110">
                        <Icon size={25} strokeWidth={1.5} className="text-gold" />
                      </div>

                      <span className="font-serif text-3xl italic text-gold/40">
                        {item.number}
                      </span>
                    </div>

                    <h3 className="font-serif text-2xl transition-colors group-hover:text-gold">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-sm leading-7 text-ivory/65">
                      {item.description}
                    </p>

                    <div className="mt-auto flex items-center justify-between pt-6 text-gold">
                      <span className="text-[10px] tracking-[0.25em]">EXPLORE</span>
                      <ArrowUpRight
                        size={19}
                        className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                      />
                    </div>
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="reveal-on-scroll relative z-10 px-6 pb-12 text-center">
        <div className="rose-divider mb-10" />

        <Heart
          size={23}
          className="mx-auto mb-4 animate-heartbeat fill-rose-luxe text-rose-luxe"
        />

        <p className="font-script text-3xl text-blush">
          Made with love, just for you, Disha ❤️
        </p>

        <p className="mt-4 text-[10px] tracking-[0.3em] text-gold/70">
          ONE STORY · A THOUSAND FEELINGS · FOREVER
        </p>
      </footer>
    </main>
  );
}