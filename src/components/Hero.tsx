"use client";

import { motion } from "framer-motion";
import { Heart, Sparkles } from "lucide-react";
import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const media = gsap.matchMedia(heroRef);

    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(".hero-content > *", {
        y: 35,
        opacity: 0,
        duration: 1.2,
        stagger: 0.2,
        ease: "power3.out",
      });
    });

    return () => media.revert();
  }, []);

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative flex min-h-svh items-center justify-center overflow-hidden px-5 py-28 text-center text-ivory"
    >
      <div className="animate-glow absolute left-0 top-20 h-56 w-56 rounded-full bg-rose-luxe/25 blur-3xl" />
      <div className="animate-glow absolute bottom-10 right-0 h-72 w-72 rounded-full bg-gold/15 blur-3xl" />

      <div className="hero-content relative z-10 mx-auto max-w-4xl">
        <div className="mb-8 flex justify-center">
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="glass-effect rounded-full px-5 py-2.5 text-[11px] uppercase tracking-[0.3em] text-gold"
          >
            <Sparkles size={14} className="mr-2 inline" />
            A Special Story For You
          </motion.div>
        </div>

        <p className="mb-4 font-script text-4xl text-blush">Made with love</p>

        <h1 className="font-serif text-6xl leading-tight md:text-8xl lg:text-9xl">
          Falling in
          <br />
          <span className="text-gold-shimmer inline-block px-3 pb-3 italic">Love</span>
        </h1>

        <div className="my-7 flex items-center justify-center gap-4">
          <span className="rose-divider w-16" />
          <Heart size={20} className="animate-heartbeat fill-rose-luxe text-rose-luxe" />
          <span className="rose-divider w-16" />
        </div>

        <p className="mx-auto max-w-xl leading-8 text-ivory/75 md:text-lg">
          Some stories are written in words.
          <br />
          Ours is written in every heartbeat.
        </p>

        <p className="mt-8 text-[11px] uppercase tracking-[0.3em] text-gold/80">
          A little universe made just for you
        </p>
      </div>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2">
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.8, repeat: Infinity }}
          className="flex flex-col items-center gap-3 text-gold/80"
        >
          <span className="whitespace-nowrap text-[10px] uppercase tracking-[0.3em]">
            Scroll to discover
          </span>
          <div className="h-8 w-px bg-gradient-to-b from-gold to-transparent" />
        </motion.div>
      </div>
    </section>
  );
}