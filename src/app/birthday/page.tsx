"use client";

import { useState } from "react";
import { Gift, Heart, RotateCcw, Sparkles, Wind } from "lucide-react";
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

// Messages hidden inside the balloons. Change them as you like.
const balloons = [
  { color: "#e8668b", message: "Your smile is my favourite 😊" },
  { color: "#e6c28a", message: "You make my world shine ✨" },
  { color: "#a78bfa", message: "I am so lucky to have you 🍀" },
  { color: "#ff9a8b", message: "Stay happy, always 🌸" },
  { color: "#7dd3c0", message: "I love you, Disha ❤️" },
];

function PartyPanda({ flip = false }: { flip?: boolean }) {
  return (
    <svg viewBox="0 0 120 140" className="h-auto w-full" style={{ transform: flip ? "scaleX(-1)" : undefined }} aria-hidden="true">
      <ellipse cx="38" cy="124" rx="17" ry="12" fill="#1c1418" />
      <ellipse cx="82" cy="124" rx="17" ry="12" fill="#1c1418" />
      <ellipse cx="60" cy="106" rx="32" ry="28" fill="#fffdf9" />
      <ellipse cx="30" cy="100" rx="10" ry="18" fill="#1c1418" transform="rotate(30 30 100)" />
      <ellipse cx="94" cy="92" rx="10" ry="19" fill="#1c1418" transform="rotate(48 94 92)" />
      <circle cx="30" cy="36" r="13" fill="#1c1418" />
      <circle cx="90" cy="36" r="13" fill="#1c1418" />
      <ellipse cx="60" cy="62" rx="40" ry="34" fill="#fffdf9" />
      <ellipse cx="43" cy="60" rx="10" ry="12" fill="#1c1418" transform="rotate(35 43 60)" />
      <ellipse cx="77" cy="60" rx="10" ry="12" fill="#1c1418" transform="rotate(-35 77 60)" />
      <circle cx="45" cy="58" r="3.5" fill="#fff" />
      <circle cx="75" cy="58" r="3.5" fill="#fff" />
      <ellipse cx="60" cy="72" rx="6" ry="4" fill="#1c1418" />
      <path d="M50 79 Q60 92 70 79Z" fill="#e8668b" />
      <circle cx="31" cy="76" r="6" fill="#f7a8bc" />
      <circle cx="89" cy="76" r="6" fill="#f7a8bc" />
      <path d="M42 33 L60 2 L78 33Z" fill="#e6c28a" />
      <path d="M50 20 L69 18 M46 27 L74 25" stroke="#e8668b" strokeWidth="4" />
      <circle cx="60" cy="4" r="6" fill="#f7c9d4" />
    </svg>
  );
}

export default function BirthdayPage() {
  const [blown, setBlown] = useState(false);
  const [showWish, setShowWish] = useState(false);
  const [popped, setPopped] = useState<number[]>([]);

  const allPopped = popped.length === balloons.length;
  const latest = popped.length ? balloons[popped[popped.length - 1]] : null;

  const stepLabel = (number: number, title: string, done: boolean) => (
    <p className="mb-5 inline-flex items-center gap-3 rounded-full border border-gold/40 bg-white/5 py-2 pl-2 pr-5 text-[11px] uppercase tracking-[0.25em] text-gold">
      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gold font-bold text-plum">
        {done ? "✓" : number}
      </span>
      {title}
    </p>
  );

  return (
    <main className="relative min-h-screen overflow-hidden bg-[radial-gradient(ellipse_at_top,#4d361a_0%,#220f16_45%,#0b0608_100%)] px-4 pb-16 text-ivory">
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

      {(blown || allPopped) && (
        <div key={allPopped ? "balloons" : "cake"} className="pointer-events-none fixed inset-0 z-[60] overflow-hidden" aria-hidden="true">
          {confetti.map((piece, i) => (
            <span
              key={i}
              className="confetti"
              style={{ left: piece.left, background: piece.color, animationDelay: piece.delay, animationDuration: piece.duration }}
            />
          ))}
        </div>
      )}

      {/* HERO */}
      <section className="relative z-10 mx-auto max-w-4xl pt-28 text-center md:pt-36">
        <p className="animate-fade-up mb-4 text-[11px] uppercase tracking-[0.35em] text-gold sm:text-sm">
          A special day for someone special
        </p>
        <h1 className="animate-fade-up stagger-2 font-serif text-5xl leading-tight sm:text-7xl md:text-8xl">
          <span className="text-gold-shimmer inline-block px-2 pb-2">Happy Birthday</span>
        </h1>
        <p className="name-glow animate-fade-up stagger-3 py-1 font-script text-8xl text-blush md:text-9xl">Disha</p>
        <p className="animate-fade-up stagger-3 font-serif text-2xl italic text-gold">My Love</p>
        <p className="animate-fade-up stagger-4 mx-auto mt-6 max-w-2xl leading-8 text-ivory/75 sm:text-lg">
          Today is not just another day. It is the day someone incredibly special came into this world and made my world more beautiful.
        </p>
      </section>

      {/* STEP 1: CAKE */}
      <section className="relative z-10 mx-auto mt-14 max-w-3xl text-center">
        <div className="luxury-card px-3 py-9 sm:px-8">
          {stepLabel(1, "Blow the candles", blown)}

          <div className="flex items-end justify-center gap-1 sm:gap-4">
            <div className="hop w-20 shrink-0 sm:w-32">
              <PartyPanda />
            </div>

            {/* Three layer cake */}
            <div className="flex flex-col items-center" aria-hidden="true">
              <div className="mb-0 flex items-end gap-3">
                {[30, 40, 30].map((height, i) => (
                  <div key={i} className="relative w-2 rounded-sm bg-gradient-to-b from-ivory to-gold" style={{ height }}>
                    {!blown ? <span className="flame" style={{ animationDelay: `${i * 0.2}s` }} /> : <span className="smoke" />}
                  </div>
                ))}
              </div>
              <div className="tier h-10 w-20 sm:w-24" />
              <div className="tier h-12 w-28 sm:w-36" />
              <div className="tier h-14 w-36 sm:w-48">
                <span className="relative font-script text-2xl text-[#7a1f30]">Disha</span>
              </div>
              <div className="h-3 w-40 rounded-full bg-gradient-to-r from-[#b8914f] via-[#f4dfae] to-[#b8914f] sm:w-56" />
            </div>

            <div className="hop late w-20 shrink-0 sm:w-32">
              <PartyPanda flip />
            </div>
          </div>

          {!blown ? (
            <>
              <p className="mt-6 text-sm text-ivory/70">Close your eyes, make a wish, then tap below 👇</p>
              <button type="button" onClick={() => setBlown(true)} className="luxury-button mt-4 text-sm">
                <Wind size={18} />
                Blow the Candles
              </button>
            </>
          ) : (
            <div aria-live="polite">
              <p className="animate-heart-pop mt-6 font-script text-3xl text-blush">May your wish come true! 🎉</p>
              <button type="button" onClick={() => setBlown(false)} className="mt-2 inline-flex min-h-11 items-center gap-2 text-sm text-gold">
                <RotateCcw size={15} />
                Light them again
              </button>
            </div>
          )}
        </div>
      </section>

      {/* STEP 2: WISH */}
      <section className="relative z-10 mx-auto mt-14 max-w-2xl text-center">
        {stepLabel(2, "Open my wish", showWish)}
        <div>
          <button type="button" onClick={() => setShowWish(!showWish)} aria-expanded={showWish} className="luxury-button text-sm">
            {showWish ? "Close My Wish" : "Open Your Birthday Wish"}
            <Gift size={19} />
          </button>
        </div>

        {showWish && (
          <div className="luxury-card animate-section mt-8 p-7 sm:p-10">
            <Sparkles className="animate-soft-float mx-auto mb-5 text-gold" size={30} />
            <h2 className="mb-5 font-serif text-3xl italic text-gold">A Wish From My Heart</h2>
            <p className="leading-8 text-ivory/80">
              May your smile always shine brighter than the stars. May your dreams come true, your heart stay happy, and every new day bring you countless reasons to smile. You deserve all the beautiful things this world has to offer.
            </p>
            <div className="mt-7 flex justify-center gap-3 text-rose-luxe">
              {[0, 1, 2].map((i) => (
                <Heart key={i} size={18} fill="currentColor" className="animate-heartbeat" />
              ))}
            </div>
            <p className="mt-5 font-script text-3xl text-blush">With all my love, forever.</p>
          </div>
        )}
      </section>

      {/* STEP 3: BALLOONS */}
      <section className="relative z-10 mx-auto mt-14 max-w-3xl text-center">
        {stepLabel(3, "Pop the balloons", allPopped)}
        <p className="text-sm text-ivory/70">
          Each balloon hides a message. {popped.length} of {balloons.length} popped.
        </p>

        <div className="mt-6 flex h-36 items-start justify-center gap-2 sm:gap-6">
          {balloons.map((balloon, i) => (
            <button
              type="button"
              key={balloon.color}
              onClick={() => !popped.includes(i) && setPopped([...popped, i])}
              aria-label={popped.includes(i) ? `Balloon ${i + 1}, popped` : `Pop balloon ${i + 1}`}
              className="float flex h-32 w-14 flex-col items-center sm:w-20"
              style={{ animationDelay: `${i * -0.6}s` }}
            >
              {popped.includes(i) ? (
                <span className="animate-heart-pop mt-6 text-3xl">💥</span>
              ) : (
                <>
                  <span className="balloon h-16 w-12 sm:h-20 sm:w-16" style={{ background: balloon.color }} />
                  <span className="h-12 w-px bg-ivory/40" />
                </>
              )}
            </button>
          ))}
        </div>

        <div className="min-h-20" aria-live="polite">
          {latest && (
            <p key={latest.message} className="animate-heart-pop font-script text-3xl text-blush">
              {latest.message}
            </p>
          )}
        </div>
        {popped.length > 0 && (
          <button type="button" onClick={() => setPopped([])} className="inline-flex min-h-11 items-center gap-2 text-sm text-gold">
            <RotateCcw size={15} />
            Fill the balloons again
          </button>
        )}

        <p className="mt-10 flex items-center justify-center gap-2 text-xs tracking-[0.25em] text-gold/70">
          <Sparkles size={14} />
          MADE WITH LOVE
          <Sparkles size={14} />
        </p>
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
        .name-glow {
          text-shadow: 0 0 18px rgba(232, 102, 139, 0.7), 0 0 45px rgba(230, 194, 138, 0.45);
        }
        .hop {
          animation: hop 1.4s ease-in-out infinite;
        }
        .late {
          animation-delay: -0.7s;
        }
        @keyframes hop {
          50% { transform: translateY(-14px); }
        }
        .tier {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 14px 14px 6px 6px;
          background: linear-gradient(#fff6ee 0 26%, #f7b6c6 26%, #e8859f);
          box-shadow: 0 8px 18px rgba(0, 0, 0, 0.35);
        }
        .flame {
          position: absolute;
          top: -17px;
          left: -2px;
          width: 12px;
          height: 17px;
          border-radius: 50% 50% 45% 45%;
          background: linear-gradient(to top, #f97316, #fde047, #fff);
          box-shadow: 0 0 20px 6px rgba(255, 180, 60, 0.55);
          transform-origin: bottom center;
          animation: flicker 0.7s ease-in-out infinite alternate;
        }
        @keyframes flicker {
          from { transform: rotate(-7deg) scale(0.9); }
          to { transform: rotate(7deg) scale(1.12); }
        }
        .smoke {
          position: absolute;
          top: -10px;
          left: 1px;
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #ddd;
          animation: smoke 1.8s ease-out 3 both;
        }
        @keyframes smoke {
          from { opacity: 0.8; }
          to { opacity: 0; transform: translateY(-34px) scale(2.6); }
        }
        .float {
          animation: floating 3s ease-in-out infinite;
        }
        @keyframes floating {
          50% { transform: translateY(-12px) rotate(4deg); }
        }
        .balloon {
          border-radius: 50% 50% 48% 48%;
          box-shadow: inset -8px -10px 16px rgba(0, 0, 0, 0.25), inset 8px 8px 14px rgba(255, 255, 255, 0.45);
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