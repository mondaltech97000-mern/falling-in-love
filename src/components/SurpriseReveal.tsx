"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Heart, Sparkles } from "lucide-react";

const burst = Array.from({ length: 12 }, (_, i) => {
  const angle = (i / 12) * Math.PI * 2;
  return { x: Math.round(Math.cos(angle) * 130), y: Math.round(Math.sin(angle) * 110) };
});

export default function SurpriseReveal() {
  const [revealed, setRevealed] = useState(false);

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden px-5 py-24 text-ivory">
      <Sparkles size={45} className="animate-soft-float absolute left-8 top-20 text-gold/40" />
      <Heart size={55} className="animate-float absolute bottom-20 right-8 text-rose-luxe/40" />

      <div className="relative z-10 mx-auto max-w-2xl text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-5 text-[11px] uppercase tracking-[0.4em] text-gold"
        >
          A Little Surprise
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-10 font-serif text-4xl md:text-6xl"
        >
          A Secret From My Heart
        </motion.h2>

        <div className="relative mb-10 flex justify-center">
          <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
            <Heart
              size={90}
              strokeWidth={1}
              className="animate-heartbeat fill-rose-luxe text-blush drop-shadow-[0_0_35px_rgba(232,102,139,0.8)]"
            />
          </motion.div>

          {revealed &&
            burst.map((point, i) => (
              <motion.span
                key={i}
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 text-xl text-gold"
                initial={{ x: 0, y: 0, opacity: 1 }}
                animate={{ x: point.x, y: point.y, opacity: 0 }}
                transition={{ duration: 1.4, ease: "easeOut" }}
              >
                ♥
              </motion.span>
            ))}
        </div>

        <button
          type="button"
          onClick={() => setRevealed(!revealed)}
          aria-expanded={revealed}
          className="luxury-button text-sm tracking-widest"
        >
          {revealed ? "CLOSE MY LETTER" : "OPEN YOUR SURPRISE ♡"}
        </button>

        <AnimatePresence>
          {revealed && (
            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              transition={{ duration: 0.6 }}
              className="luxury-card mt-12 p-7 md:p-12"
            >
              <Heart size={30} className="mx-auto mb-6 fill-rose-luxe text-rose-luxe" />
              <h3 className="mb-6 font-script text-4xl text-blush">My Dearest Love,</h3>
              <p className="leading-8 text-ivory/80">
                Today, I just want to remind you how special you are to me.
                You make my ordinary days beautiful and my happiest moments
                even more meaningful.
                <br /><br />
                I may not have the perfect words to express everything,
                but I promise to keep choosing you, appreciating you,
                and making beautiful memories with you.
                <br /><br />
                Happy Birthday, My Love. ❤️
              </p>
              <p className="mt-8 font-serif text-2xl italic text-gold">Forever Yours ♡</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}