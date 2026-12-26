"use client";

import { motion } from "framer-motion";
import { Heart } from "lucide-react";

interface StorySectionProps {
  number: string;
  subtitle: string;
  title: string;
  description: string;
}

export default function StorySection({ number, subtitle, title, description }: StorySectionProps) {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden px-5 py-24 text-ivory">
      <div className="animate-glow absolute left-0 top-1/4 h-64 w-64 rounded-full bg-rose-luxe/20 blur-3xl" />
      <div className="animate-glow absolute bottom-1/4 right-0 h-64 w-64 rounded-full bg-gold/15 blur-3xl" />

      <motion.div
        initial={{ opacity: 0, y: 80, scale: 0.96 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="luxury-card relative z-10 mx-auto w-full max-w-3xl px-6 py-14 text-center md:px-14"
      >
        <span aria-hidden="true" className="absolute left-1/2 top-4 -translate-x-1/2 font-serif text-8xl italic text-gold/10">
          {number}
        </span>
        <span className="relative text-xs tracking-[0.4em] text-gold">{number}</span>

        <div className="my-7 flex justify-center">
          <Heart size={26} className="animate-heartbeat fill-rose-luxe text-rose-luxe" />
        </div>

        <p className="mb-4 text-[11px] uppercase tracking-[0.4em] text-blush">{subtitle}</p>
        <h2 className="font-serif text-4xl leading-tight md:text-6xl">{title}</h2>
        <p className="mx-auto mt-7 max-w-xl leading-8 text-ivory/75 md:text-lg">{description}</p>
        <div className="rose-divider mx-auto mt-10 w-32" />
      </motion.div>
    </section>
  );
}