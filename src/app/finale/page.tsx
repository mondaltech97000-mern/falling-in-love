"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Heart,
  Sparkles,
  Stars,
  Gift,
  Cake,
  Flame,
  PartyPopper,
  ArrowLeft,
  ArrowRight,
  Crown,
  Flower2,
  Infinity,
} from "lucide-react";
import Navbar from "@/components/Navbar";

const fireworks = [
  { left: "14%", top: "18%", delay: "0s", color: "#e6c28a" },
  { left: "84%", top: "14%", delay: "1.1s", color: "#fb7185" },
  { left: "72%", top: "58%", delay: "2.2s", color: "#f7c9d4" },
  { left: "22%", top: "70%", delay: "1.7s", color: "#e6c28a" },
];

const hearts = Array.from({ length: 14 }, (_, i) => ({
  id: i,
  left: `${(i * 23 + 5) % 100}%`,
  delay: `${i * 0.9}s`,
  duration: `${9 + (i % 5)}s`,
}));

const lights = Array.from({ length: 25 }, (_, i) => ({
  id: i,
  left: `${(i * 37) % 100}%`,
  top: `${(i * 47) % 100}%`,
  delay: `${(i % 7) * 0.6}s`,
}));

const confetti = Array.from({ length: 65 }, (_, i) => ({
  id: i,
  left: `${(i * 19) % 100}%`,
  delay: `${(i % 15) * 0.15}s`,
  duration: `${3 + (i % 5)}s`,
}));

export default function FinalePage() {
  const [wishOpened, setWishOpened] = useState(false);
  const [candlesBlown, setCandlesBlown] = useState(false);
  const [celebrating, setCelebrating] = useState(false);
  const [finalMessage, setFinalMessage] = useState(false);

  const startCelebration = () => {
    setCelebrating(true);
    setCandlesBlown(true);
    setWishOpened(true);
  };

  const resetCelebration = () => {
    setCelebrating(false);
    setCandlesBlown(false);
    setWishOpened(false);
    setFinalMessage(false);
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-[linear-gradient(180deg,#050205_0%,#26050f_45%,#050205_100%)] text-ivory">

      {/* FIREWORKS SKY */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true">
        {fireworks.map((firework, index) => (
          <div key={index} className="absolute" style={{ left: firework.left, top: firework.top }}>
            {Array.from({ length: 14 }, (_, ray) => (
              <span key={ray} className="ray" style={{ transform: `rotate(${ray * (360 / 14)}deg)` }}>
                <span className="spark" style={{ background: firework.color, animationDelay: firework.delay }} />
              </span>
            ))}
          </div>
        ))}

        {hearts.map((heart) => (
          <span
            key={heart.id}
            className="final-heart absolute bottom-[-40px] text-rose-500/40"
            style={{ left: heart.left, animationDelay: heart.delay, animationDuration: heart.duration }}
          >
            ♥
          </span>
        ))}

        {lights.map((light) => (
          <span
            key={light.id}
            className="fairy-light absolute rounded-full bg-amber-200"
            style={{ left: light.left, top: light.top, animationDelay: light.delay }}
          />
        ))}
      </div>

      {/* CELEBRATION CONFETTI */}
      {celebrating && (
        <div className="pointer-events-none fixed inset-0 z-[60] overflow-hidden">
          {confetti.map((piece) => (
            <span
              key={piece.id}
              className="confetti-piece absolute top-[-20px]"
              style={{
                left: piece.left,
                animationDelay: piece.delay,
                animationDuration: piece.duration,
              }}
            >
              {piece.id % 3 === 0
                ? "❤️"
                : piece.id % 3 === 1
                  ? "✨"
                  : "🌸"}
            </span>
          ))}
        </div>
      )}

      <Navbar />

      {/* HERO */}
      <section className="relative z-10 mx-auto max-w-5xl px-5 pb-20 pt-32 text-center md:pt-40">

        <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-gold/30 bg-white/[0.06] px-5 py-3 text-xs tracking-[0.25em] text-gold shadow-sm backdrop-blur-xl">
          <Sparkles size={15} />
          THE GRAND FINALE
          <Sparkles size={15} />
        </div>

        <p className="font-serif text-xl italic text-gold">
          A special day for a special soul ❤️
        </p>

        <h1 className="mt-6 font-serif text-5xl leading-tight text-ivory md:text-8xl">
          Happy Birthday,
          <br />
          <span className="text-gold-shimmer inline-block px-3 pb-2 italic">
            Disha!
          </span>
        </h1>

        <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-ivory/75 md:text-lg">
          Today the world celebrates your existence,
          and I celebrate the beautiful happiness
          that your presence brings into my life.
        </p>

        <div className="mx-auto mt-10 flex items-center justify-center gap-3 text-rose-400">
          <span className="h-px w-14 bg-gold/40" />
          <Heart size={19} fill="currentColor" />
          <span className="h-px w-14 bg-gold/40" />
        </div>

        <p className="mt-8 font-serif text-2xl italic text-gold">
          Today is all about you. ♡
        </p>
      </section>

      {/* BIRTHDAY CAKE */}
      <section className="relative z-10 mx-auto max-w-4xl px-5 pb-24">

        <div className="rounded-[35px] border border-gold/30 bg-white/[0.06] p-7 text-center shadow-[0_20px_70px_rgba(153,90,90,0.10)] backdrop-blur-xl md:p-12">

          <div className="mb-8 flex items-center justify-center gap-3 text-gold">
            <Stars size={20} />
            <span className="text-xs tracking-[0.25em]">
              A CAKE MADE WITH LOVE
            </span>
            <Stars size={20} />
          </div>

          <div className="relative mx-auto flex h-64 w-full max-w-sm items-end justify-center">

            {/* CANDLES */}
            <div className="absolute bottom-[155px] z-20 flex gap-8">
              {[1, 2, 3].map((candle) => (
                <div
                  key={candle}
                  className="relative flex h-14 w-3 items-start justify-center rounded-sm bg-gradient-to-r from-rose-200 via-[#fff2e9] to-rose-300 shadow-sm"
                >
                  {!candlesBlown && (
                    <span className="candle-flame absolute -top-6 h-6 w-4 rounded-full bg-gradient-to-t from-orange-500 via-yellow-300 to-white shadow-[0_0_18px_rgba(255,180,60,0.8)]" />
                  )}
                </div>
              ))}
            </div>

            {/* CAKE */}
            <div className="relative z-10 mb-4 flex h-32 w-64 items-end justify-center rounded-t-[45px] rounded-b-2xl border border-gold/30 bg-gradient-to-b from-[#fff2e8] via-[#f5d1c5] to-[#e9aaa0] shadow-[0_20px_40px_rgba(153,90,90,0.18)]">

              <div className="absolute left-0 right-0 top-9 h-5 rounded-full bg-[#fff8f0] shadow-sm" />

              <div className="absolute bottom-5 flex items-center gap-3">
                <Heart size={19} fill="#bd8584" className="text-gold" />
                <span className="font-serif text-2xl italic text-[#a76d70]">
                  Disha
                </span>
                <Heart size={19} fill="#bd8584" className="text-gold" />
              </div>

              <div className="absolute -bottom-4 left-[-10px] right-[-10px] h-7 rounded-full border border-gold/30 bg-gradient-to-r from-[#eab8ad] to-[#f5d1c5]" />
            </div>

            <div className="absolute bottom-0 h-4 w-80 rounded-full bg-gradient-to-r from-[#d7a69a] to-[#eac1b4] shadow-lg" />

            <Sparkles
              size={23}
              className="absolute left-5 top-14 text-gold"
            />
            <Sparkles
              size={19}
              className="absolute right-7 top-8 text-rose-400"
            />
          </div>

          <h2 className="mt-9 font-serif text-3xl text-ivory md:text-4xl">
            Make a Beautiful Wish
          </h2>

          <p className="mx-auto mt-4 max-w-md leading-7 text-ivory/75">
            Close your eyes, make a wish,
            and let this special moment belong to you.
          </p>

          {!candlesBlown ? (
            <button
              onClick={startCelebration}
              className="mt-8 inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#9f1239] to-[#c2862f] px-9 py-4 text-sm font-semibold text-white shadow-lg transition hover:-translate-y-1 hover:shadow-xl"
            >
              <Flame size={18} />
              Blow the Candles
              <Sparkles size={17} />
            </button>
          ) : (
            <div className="mt-8 rounded-2xl bg-rose-950/50 p-6">
              <PartyPopper size={35} className="mx-auto text-gold" />

              <h3 className="mt-4 font-serif text-2xl text-ivory">
                Happy Birthday, Disha! 🎂
              </h3>

              <p className="mt-3 leading-7 text-ivory/75">
                May every beautiful wish in your heart
                find its way into your life.
              </p>

              <button
                onClick={resetCelebration}
                className="mt-5 inline-flex items-center gap-2 text-sm text-gold underline underline-offset-4"
              >
                <ArrowLeft size={15} />
                Celebrate Again
              </button>
            </div>
          )}
        </div>
      </section>

      {/* BIRTHDAY WISH */}
      <section className="relative z-10 mx-auto max-w-4xl px-5 pb-24">

        <div className="rounded-[32px] border border-gold/30 bg-gradient-to-br from-[#3a0a18]/80 via-black/60 to-[#2a1a08]/80 p-8 text-center shadow-[0_20px_70px_rgba(153,90,90,0.08)] backdrop-blur-xl md:p-14">

          <Gift size={43} className="mx-auto text-gold" />

          <p className="mt-7 text-xs tracking-[0.3em] text-gold">
            YOUR SPECIAL BIRTHDAY WISH
          </p>

          <h2 className="mt-5 font-serif text-3xl text-ivory md:text-5xl">
            A Wish From My Heart
          </h2>

          {!wishOpened ? (
            <>
              <p className="mx-auto mt-5 max-w-lg leading-8 text-ivory/75">
                There is a special birthday message waiting
                for you. Open it to see what my heart wishes for you.
              </p>

              <button
                onClick={() => setWishOpened(true)}
                className="mt-8 inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#9f1239] to-[#c2862f] px-9 py-4 text-sm font-semibold text-white shadow-lg transition hover:-translate-y-1"
              >
                <Gift size={18} />
                Open Birthday Wish
              </button>
            </>
          ) : (
            <div className="birthday-reveal mt-8 rounded-2xl bg-black/40 p-7 md:p-9">
              <Heart
                size={36}
                fill="currentColor"
                className="mx-auto text-rose-400"
              />

              <h3 className="mt-5 font-serif text-3xl italic text-ivory">
                My Dear Disha,
              </h3>

              <div className="mt-6 space-y-5 leading-8 text-ivory/75">
                <p>
                  May your life always be filled with happiness,
                  peace, beautiful opportunities and endless smiles.
                </p>

                <p>
                  May you achieve every dream you work for,
                  discover new reasons to smile, and always
                  remember how precious you are.
                </p>

                <p>
                  Keep shining, keep growing, and never stop
                  being the wonderful person you are.
                </p>
              </div>

              <p className="mt-7 font-serif text-2xl italic text-gold">
                You deserve all the happiness in the world. ❤️
              </p>
            </div>
          )}
        </div>
      </section>

      {/* FINAL LOVE MESSAGE */}
      <section className="relative z-10 mx-auto max-w-5xl px-5 pb-28">

        <div className="overflow-hidden rounded-[35px] border border-gold/30 bg-white/[0.06] p-8 text-center shadow-[0_20px_70px_rgba(153,90,90,0.10)] backdrop-blur-xl md:p-14">

          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-rose-950/50">
            <Crown size={32} className="text-gold" />
          </div>

          <p className="mt-7 text-xs tracking-[0.3em] text-gold">
            THE LAST PAGE OF THIS LITTLE SURPRISE
          </p>

          <h2 className="mt-5 font-serif text-4xl leading-tight text-ivory md:text-6xl">
            My Favourite
            <br />
            <span className="italic text-gold">
              Person. Always.
            </span>
          </h2>

          <div className="mx-auto mt-8 h-px max-w-xs bg-gradient-to-r from-transparent via-gold to-transparent" />

          <p className="mx-auto mt-8 max-w-2xl leading-8 text-ivory/75">
            Disha, this little website is only a small way
            of showing how special you are.
            Every page, every animation, every little message
            was made to bring a smile to your face.
          </p>

          <p className="mx-auto mt-5 max-w-2xl leading-8 text-ivory/75">
            Birthdays come once a year, but I hope you always
            feel celebrated, appreciated and loved.
            May this be one of many beautiful memories.
          </p>

          <Heart
            size={42}
            fill="currentColor"
            className="mx-auto mt-9 text-rose-400"
          />

          <p className="mt-5 font-serif text-2xl italic text-gold">
            Happy Birthday, Disha. ❤️
          </p>

          {!finalMessage ? (
            <button
              onClick={() => setFinalMessage(true)}
              className="mt-9 inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#9f1239] to-[#c2862f] px-9 py-4 text-sm font-semibold text-white shadow-lg transition hover:-translate-y-1"
            >
              <Heart size={17} fill="currentColor" />
              One Last Message
              <Sparkles size={17} />
            </button>
          ) : (
            <div className="birthday-reveal mt-9 rounded-2xl bg-rose-950/50 p-7">
              <Infinity size={39} className="mx-auto text-gold" />

              <p className="mt-5 font-serif text-3xl italic text-ivory">
                This is not goodbye.
              </p>

              <p className="mt-4 leading-8 text-ivory/75">
                It's simply another beautiful beginning.
                Here's to more smiles, more memories,
                and more reasons to celebrate you.
              </p>

              <p className="mt-5 font-serif text-xl text-gold">
                With love, always. ♡
              </p>
            </div>
          )}

          <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-black/40 px-7 py-3 text-sm text-gold transition hover:bg-rose-950/50"
            >
              <ArrowLeft size={16} />
              Our Home
            </Link>

            <Link
              href="/memories"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#9f1239] to-[#c2862f] px-7 py-3 text-sm font-semibold text-white shadow-lg transition hover:-translate-y-1"
            >
              Relive Our Memories
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="relative z-10 border-t border-gold/30 px-5 py-9 text-center">
        <div className="flex items-center justify-center gap-2 text-gold">
          <Flower2 size={17} />
          <p className="font-serif text-lg italic">
            Made with endless love for Disha
          </p>
          <Heart size={16} fill="currentColor" />
        </div>

        <p className="mt-3 text-xs tracking-[0.2em] text-gold/70">
          ONE SPECIAL DAY · ONE SPECIAL PERSON · ENDLESS LOVE
        </p>
      </footer>

      {/* FINALE ANIMATIONS */}
      <style jsx>{`
        .ray {
          position: absolute;
          width: 0;
          height: 0;
        }

        .spark {
          position: absolute;
          width: 3px;
          height: 14px;
          border-radius: 4px;
          opacity: 0;
          animation: burst 3.2s ease-out infinite;
        }

        @keyframes burst {
          0% { transform: translateY(0) scaleY(0.4); opacity: 0; }
          10% { opacity: 1; }
          60% { opacity: 0.8; }
          100% { transform: translateY(-95px) scaleY(1); opacity: 0; }
        }

        .final-heart {
          opacity: 0;
          animation: finalHeartFloat linear infinite;
        }

        @keyframes finalHeartFloat {
          0% { transform: translateY(0); opacity: 0; }
          20% { opacity: 0.7; }
          100% { transform: translateY(-110vh); opacity: 0; }
        }

        .fairy-light {
          width: 4px;
          height: 4px;
          opacity: 0.3;
          box-shadow: 0 0 10px 2px rgba(255, 210, 140, 0.5);
          animation: fairyGlow 2.5s ease-in-out infinite alternate;
        }

        @keyframes fairyGlow {
          to { opacity: 0.9; transform: scale(1.5); }
        }

        .candle-flame {
          transform-origin: bottom center;
          animation: flameMove 0.8s ease-in-out infinite alternate;
        }

        @keyframes flameMove {
          from { transform: rotate(-8deg) scale(0.9); }
          to { transform: rotate(8deg) scale(1.1); }
        }

        .confetti-piece {
          animation: confettiFall linear both;
        }

        @keyframes confettiFall {
          0% { transform: translateY(-20px) rotate(0deg); opacity: 1; }
          100% { transform: translateY(110vh) rotate(720deg); opacity: 0; }
        }

        .birthday-reveal {
          animation: birthdayReveal 0.7s ease both;
        }

        @keyframes birthdayReveal {
          from { opacity: 0; transform: translateY(25px) scale(0.96); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }

        @media (prefers-reduced-motion: reduce) {
          .spark,
          .final-heart,
          .fairy-light,
          .candle-flame,
          .confetti-piece {
            animation: none;
          }
        }
      `}</style>
    </main>
  );
}