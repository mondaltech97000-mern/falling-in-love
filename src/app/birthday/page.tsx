"use client";

import { useState } from "react";
import { Cake, Gift, Heart, Sparkles } from "lucide-react";
import Navbar from "@/components/Navbar";

const confetti = Array.from({ length: 45 }, (_, i) => ({
  left: `${(i * 19) % 100}%`,
  delay: `${(i % 15) * 0.12}s`,
  duration: `${3 + (i % 4)}s`,
  color: ["#e6c28a", "#f7c9d4", "#e8668b", "#fff6ee"][i % 4],
}));

const bokeh = Array.from({ length: 18 }, (_, i) => ({
  left: `${(i * 37) % 100}%`,
  top: `${(i * 53) % 100}%`,
  size: 6 + (i % 5) * 5,
  delay: `${(i % 6) * 0.7}s`,
}));

export default function BirthdayPage() {
  const [showWish, setShowWish] = useState(false);

  return (
    <main className="relative min-h-screen overflow-hidden bg-[radial-gradient(ellipse_at_top,#3b2a14_0%,#1a0d10_45%,#0b0608_100%)] px-5 pb-16 text-ivory">
      <Navbar />

      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {bokeh.map((dot, i) => (
          <span
            key={i}
            className="bokeh"
            style={{ left: dot.left, top: dot.top, width: dot.size, height: dot.size, animationDelay: dot.delay }}
          />
        ))}
      </div>

      {showWish && (
        <div className="pointer-events-none fixed inset-0 z-[60] overflow-hidden" aria-hidden="true">
          {confetti.map((piece, i) => (
            <span
              key={i}
              className="confetti"
              style={{ left: piece.left, background: piece.color, animationDelay: piece.delay, animationDuration: piece.duration }}
            />
          ))}
        </div>
      )}

      <section className="relative z-10 mx-auto flex min-h-svh max-w-5xl flex-col items-center justify-center pb-10 pt-32 text-center">
        {/* Candles */}
        <div className="animate-fade mb-4 flex items-end gap-4" aria-hidden="true">
          {[40, 56, 72, 56, 40].map((height, i) => (
            <div key={i} className="relative w-2.5 rounded-sm bg-gradient-to-b from-ivory to-gold" style={{ height }}>
              <span className="flame" style={{ animationDelay: `${i * 0.15}s` }} />
            </div>
          ))}
        </div>

        <div className="animate-heart-pop mb-7 flex h-20 w-20 items-center justify-center rounded-full border border-gold/50 text-gold shadow-[0_0_45px_rgba(230,194,138,0.35)]">
          <Cake size={38} strokeWidth={1.2} />
        </div>

        <p className="animate-fade-up mb-4 text-[11px] uppercase tracking-[0.4em] text-gold sm:text-sm">
          A special day for someone special
        </p>

        <h1 className="animate-fade-up stagger-2 font-serif text-5xl leading-tight sm:text-7xl md:text-8xl">
          Happy Birthday
        </h1>

        <p className="name-glow animate-fade-up stagger-3 px-4 py-2 font-script text-7xl text-blush sm:text-8xl md:text-9xl">
          Disha
        </p>

        <p className="animate-fade-up stagger-3 font-serif text-2xl italic text-gold">My Love</p>

        <div className="rose-divider my-8 w-48" />

        <p className="animate-fade-up stagger-4 max-w-2xl text-base leading-8 text-ivory/75 sm:text-lg">
          Today is not just another day. It is the day someone
          incredibly special came into this world and made my
          world more beautiful.
        </p>

        <button
          type="button"
          onClick={() => setShowWish(!showWish)}
          aria-expanded={showWish}
          className="luxury-button mt-10 text-sm"
        >
          {showWish ? "Close My Wish" : "Open Your Birthday Wish"}
          <Gift size={19} />
        </button>

        {showWish && (
          <div className="luxury-card animate-section mt-9 w-full max-w-2xl p-7 sm:p-10">
            <Sparkles className="animate-soft-float mx-auto mb-5 text-gold" size={30} />

            <h2 className="mb-5 font-serif text-3xl italic text-gold">A Wish From My Heart</h2>

            <p className="text-base leading-8 text-ivory/80">
              May your smile always shine brighter than the stars.
              May your dreams come true, your heart stay happy,
              and every new day bring you countless reasons to smile.
              You deserve all the beautiful things this world has to offer.
            </p>

            <div className="mt-7 flex justify-center gap-3 text-rose-luxe">
              {[0, 1, 2].map((i) => (
                <Heart key={i} size={18} fill="currentColor" className="animate-heartbeat" />
              ))}
            </div>

            <p className="mt-5 font-script text-3xl text-blush">With all my love, forever.</p>
          </div>
        )}

        <div className="mt-14 flex items-center gap-2 text-xs tracking-[0.25em] text-gold/70">
          <Sparkles size={14} />
          MADE WITH LOVE
          <Sparkles size={14} />
        </div>
      </section>

      <style jsx>{`
        .bokeh {
          position: absolute;
          border-radius: 50%;
          background: #e6c28a;
          filter: blur(3px);
          opacity: 0.15;
          animation: bokehGlow 4s ease-in-out infinite alternate;
        }
        @keyframes bokehGlow {
          to { opacity: 0.6; transform: translateY(-18px) scale(1.3); }
        }
        .flame {
          position: absolute;
          top: -20px;
          left: -2px;
          width: 14px;
          height: 20px;
          border-radius: 50% 50% 45% 45%;
          background: linear-gradient(to top, #f97316, #fde047, #fff);
          box-shadow: 0 0 22px 6px rgba(255, 180, 60, 0.55);
          transform-origin: bottom center;
          animation: flicker 0.7s ease-in-out infinite alternate;
        }
        @keyframes flicker {
          from { transform: rotate(-7deg) scale(0.9); }
          to { transform: rotate(7deg) scale(1.12); }
        }
        .name-glow {
          text-shadow: 0 0 18px rgba(232, 102, 139, 0.7), 0 0 45px rgba(230, 194, 138, 0.45);
        }
        .confetti {
          position: absolute;
          top: -20px;
          width: 8px;
          height: 14px;
          border-radius: 2px;
          animation: confettiFall linear both;
        }
        @keyframes confettiFall {
          to { transform: translate3d(40px, 110vh, 0) rotate(720deg); opacity: 0; }
        }
        @media (prefers-reduced-motion: reduce) {
          .confetti { display: none; }
        }
      `}</style>
    </main>
  );
}