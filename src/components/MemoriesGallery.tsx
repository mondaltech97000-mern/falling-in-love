"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Heart } from "lucide-react";

const memories = [
  { image: "/pic1.jpeg", title: "Our Beautiful Moments", subtitle: "Every moment with you is special.", tilt: -3 },
  { image: "/pic2.jpeg", title: "Your Beautiful Smile", subtitle: "My favourite view, always.", tilt: 2 },
  { image: "/pic3.jpeg", title: "Little Memories", subtitle: "Little moments, endless happiness.", tilt: -2 },
];

export default function MemoriesGallery() {
  return (
    <section className="overflow-hidden px-5 py-24 text-ivory md:px-12">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-14 text-center"
        >
          <p className="mb-4 text-[11px] uppercase tracking-[0.4em] text-gold">Our Little World</p>
          <h2 className="font-serif text-4xl md:text-6xl">Memories I Treasure</h2>
          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-ivory/70">
            Every picture tells a story, and every story reminds me how lucky I am to have you.
          </p>
          <Heart size={24} className="animate-heartbeat mx-auto mt-6 fill-rose-luxe text-rose-luxe" />
        </motion.div>

        <div className="mx-auto grid max-w-sm gap-10 md:max-w-none md:grid-cols-3">
          {memories.map((memory, index) => (
            <motion.figure
              key={memory.image}
              initial={{ opacity: 0, y: 40, rotate: 0 }}
              whileInView={{ opacity: 1, y: 0, rotate: memory.tilt }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              whileHover={{ y: -10, rotate: 0, scale: 1.03 }}
              className="rounded-md bg-[#fbf5ea] p-3 pb-5 text-center text-[#5a3328] shadow-[0_25px_55px_rgba(0,0,0,0.5)]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={memory.image}
                alt={memory.title}
                loading="lazy"
                className="aspect-[4/5] w-full rounded-sm object-cover"
              />
              <figcaption>
                <h3 className="mt-4 font-script text-3xl">{memory.title}</h3>
                <p className="mt-1 text-xs tracking-wide text-[#8e6256]">{memory.subtitle}</p>
              </figcaption>
            </motion.figure>
          ))}
        </div>

        <div className="mt-14 text-center">
          <Link href="/memories" className="luxury-button text-sm">
            See All Our Memories
            <ArrowRight size={17} />
          </Link>
        </div>
      </div>
    </section>
  );
}