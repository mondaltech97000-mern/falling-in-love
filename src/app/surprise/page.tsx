"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Gift, Heart, Home, Infinity, LockKeyhole, Mail, RotateCcw, Send, Sparkles, X } from "lucide-react";
import Navbar from "@/components/Navbar";

// ✏️ EDIT YOUR 10 GIFTS HERE.
// "image" is optional. Put the picture in the public folder and write "/file-name.png".
const gifts: { title: string; message: string; image?: string }[] = [
  { title: "Your First Gift", message: "This one is just for you, Disha. Happy Birthday, my love! ❤️", image: "/gitf.png" },
  { title: "A Warm Hug", message: "Redeem this for one long, warm hug, any time you want." },
  { title: "A Sweet Treat", message: "Your favourite dessert, chosen by you and brought by me. 🍰" },
  { title: "A Sunset Walk", message: "One slow evening, just you, me and a beautiful sky. 🌅" },
  { title: "Movie Night", message: "You pick the movie. I bring the snacks. No complaints! 🍿" },
  { title: "A Red Rose", message: "A rose for the girl who makes my world bloom. 🌹" },
  { title: "My Full Attention", message: "One whole day of listening to all your stories." },
  { title: "A Dinner Date", message: "Dress up, because my favourite person deserves a special evening." },
  { title: "One Wish", message: "Tell me one wish, and I will try my best to make it come true. ✨" },
  { title: "My Heart", message: "The last gift was always yours. I love you, Disha. 💖" },
];

const snow = Array.from({ length: 40 }, (_, i) => ({
  left: `${(i * 47) % 100}%`,
  delay: `${-((i * 1.7) % 16)}s`,
  duration: `${10 + (i % 9)}s`,
  size: 2 + (i % 4),
}));

const letter = [
  "Happy Birthday, my love! Today is all about you, the beautiful person who makes my world brighter.",
  "If I could wrap all my feelings into a thousand snowflakes, I would let them fall around you just to remind you how special you are to me.",
  "Your smile makes my days brighter, your happiness means everything to me, and every little moment with you becomes a beautiful memory.",
  "I may not have the perfect words to express everything I feel, but I want you to know that you are incredibly special to me.",
  "I wish you endless happiness, beautiful dreams, countless smiles and a lifetime filled with love.",
  "No matter how many winters pass, I hope we keep making beautiful memories together.",
];

export default function SurprisePage() {
  const [count, setCount] = useState(0);
  const [active, setActive] = useState<number | null>(null);
  const [letterOpen, setLetterOpen] = useState(false);
  const [showFinale, setShowFinale] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);

  const allOpened = count === gifts.length;
  const gift = active === null ? null : gifts[active];

  useEffect(() => {
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActive(null);
        setLetterOpen(false);
      }
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, []);

  const openGift = (index: number) => {
    if (index > count) return;
    if (index === count) setCount(count + 1);
    setImageFailed(false);
    setActive(index);
  };

  const reset = () => {
    setCount(0);
    setActive(null);
    setLetterOpen(false);
    setShowFinale(false);
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-[radial-gradient(ellipse_at_top,#1e3a66_0%,#0d1a33_45%,#050a17_100%)] px-4 pb-20 text-ivory">
      <Navbar />

      <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true">
        {snow.map((flake, i) => (
          <span
            key={i}
            className="snow"
            style={{ left: flake.left, width: flake.size, height: flake.size, animationDelay: flake.delay, animationDuration: flake.duration }}
          />
        ))}
      </div>

      {!showFinale ? (
        <section className="relative z-10 mx-auto max-w-5xl pt-32 text-center md:pt-40">
          <p className="animate-fade-up text-[11px] uppercase tracking-[0.45em] text-[#c9d6ee]">A little winter magic</p>
          <h1 className="animate-fade-up stagger-2 mt-5 font-serif text-5xl leading-tight md:text-7xl">
            A Special
            <span className="block py-2 font-script text-5xl text-blush md:text-7xl">Surprise For Disha</span>
          </h1>
          <p className="animate-fade-up stagger-3 mx-auto mt-4 max-w-xl leading-8 text-[#c9d6ee]">
            Somewhere between a million stars and a thousand snowflakes, there is a little surprise waiting just for you, Disha. Made with all my love. ❤️
          </p>

          {/* PROGRESS */}
          <p className="mt-10 text-[11px] tracking-[0.3em] text-[#c9d6ee]" aria-live="polite">
            {count} OF {gifts.length} GIFTS OPENED
          </p>
          <div className="mx-auto mt-3 h-2 max-w-sm overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#c9d6ee] to-[#e8668b] transition-all duration-700"
              style={{ width: `${(count / gifts.length) * 100}%` }}
            />
          </div>

          {/* 10 GIFTS */}
          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {gifts.map((item, index) => {
              const opened = index < count;
              const locked = index > count;

              return (
                <button
                  type="button"
                  key={item.title}
                  onClick={() => openGift(index)}
                  disabled={locked}
                  aria-label={locked ? `Gift ${index + 1}, locked` : `Open gift ${index + 1}`}
                  className={`flex aspect-square flex-col items-center justify-center gap-3 rounded-3xl border p-3 backdrop-blur-md transition duration-300 active:scale-95 ${
                    opened
                      ? "border-[#e8668b]/60 bg-[#e8668b]/20"
                      : locked
                        ? "border-white/10 bg-white/[0.04] opacity-50"
                        : "ready border-[#c9d6ee] bg-white/10 hover:-translate-y-2"
                  }`}
                >
                  {opened ? (
                    <Heart size={38} className="animate-heart-pop fill-rose-luxe text-rose-luxe" />
                  ) : locked ? (
                    <LockKeyhole size={32} className="text-[#c9d6ee]" />
                  ) : (
                    <Gift size={42} strokeWidth={1.3} className="animate-float text-blush" />
                  )}
                  <span className="font-serif text-base leading-tight">
                    {opened ? item.title : `Gift ${index + 1}`}
                  </span>
                </button>
              );
            })}
          </div>

          {allOpened && (
            <div className="luxury-card animate-section mx-auto mt-12 max-w-xl p-7 sm:p-10">
              <h2 className="font-serif text-3xl italic text-blush">You Are My Favourite Surprise ❤️</h2>
              <p className="mt-5 leading-8">
                Every snowfall reminds me that beautiful things happen unexpectedly. And the most beautiful thing in my life is having you in it, Disha.
              </p>
              <p className="mt-6 font-script text-3xl text-blush">Forever Yours ❤️</p>
              <button type="button" onClick={() => setLetterOpen(true)} className="luxury-button mt-7 text-sm">
                <Mail size={18} />
                Read My Love Letter
              </button>
            </div>
          )}

          {count > 0 && (
            <button type="button" onClick={reset} className="mt-8 inline-flex min-h-11 items-center gap-2 text-sm text-[#c9d6ee]">
              <RotateCcw size={16} />
              Start Again
            </button>
          )}
        </section>
      ) : (
        <section className="luxury-card animate-section relative z-10 mx-auto mt-28 max-w-3xl px-5 py-16 text-center sm:px-12">
          <Heart size={90} className="animate-heartbeat mx-auto fill-rose-luxe text-blush drop-shadow-[0_0_30px_rgba(232,102,139,0.8)]" />
          <p className="mt-8 text-[11px] uppercase tracking-[0.45em] text-blush">A wish from my heart</p>
          <h1 className="mt-5 font-serif text-5xl leading-tight sm:text-7xl">
            Happy Birthday
            <span className="block py-2 font-script text-6xl text-blush sm:text-8xl">Disha ❤️</span>
          </h1>
          <div className="rose-divider mx-auto my-7 w-32" />
          <p className="mx-auto max-w-xl font-serif text-xl leading-9">
            May your life always be filled with beautiful moments, endless happiness, warm hugs and countless reasons to smile.
          </p>
          <p className="mx-auto mt-6 max-w-lg text-sm leading-8 text-ivory/70">
            You deserve all the happiness in the world. Thank you for being such a beautiful part of this little story.
          </p>
          <Infinity size={42} className="mx-auto my-8 text-gold" />
          <h2 className="font-serif text-3xl italic text-blush">You Are My Forever.</h2>
          <p className="mt-4 text-xs tracking-widest text-ivory/60">WITH ALL MY LOVE, ALWAYS ❤️</p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <button type="button" onClick={reset} className="luxury-button text-sm">
              <RotateCcw size={16} />
              Relive The Surprise
            </button>
            <Link href="/" className="inline-flex min-h-12 items-center gap-2 rounded-full border border-blush/40 px-7 text-sm">
              <Home size={16} />
              Back Home
            </Link>
          </div>
        </section>
      )}

      {/* GIFT POPUP */}
      {gift && (
        <div className="overlay" role="dialog" aria-modal="true" aria-label={gift.title}>
          <div className="pop luxury-card relative my-auto w-full max-w-md p-7 text-center">
            <button
              type="button"
              onClick={() => setActive(null)}
              aria-label="Close gift"
              className="absolute right-3 top-3 flex h-11 w-11 items-center justify-center rounded-full bg-white/10"
            >
              <X size={20} />
            </button>
            <Sparkles size={32} className="animate-soft-float mx-auto text-gold" />
            <p className="mt-4 text-[11px] tracking-[0.35em] text-[#c9d6ee]">
              GIFT {(active ?? 0) + 1} OF {gifts.length}
            </p>
            <h2 className="mt-3 font-serif text-3xl text-blush">{gift.title}</h2>

            {gift.image && !imageFailed ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={gift.image}
                alt={gift.title}
                onError={() => setImageFailed(true)}
                className="mx-auto mt-5 max-h-[40vh] w-auto rounded-2xl border border-gold/40 object-contain"
              />
            ) : (
              <Gift size={90} strokeWidth={1} className="animate-float mx-auto mt-6 text-blush" />
            )}

            <p className="mt-5 leading-8">{gift.message}</p>
            <button type="button" onClick={() => setActive(null)} className="luxury-button mt-6 text-sm">
              Keep This Gift 💝
            </button>
          </div>
        </div>
      )}

      {/* LOVE LETTER */}
      {letterOpen && (
        <div className="overlay" role="dialog" aria-modal="true" aria-label="Love letter">
          <div className="pop my-auto w-full max-w-lg rounded-2xl bg-gradient-to-br from-[#fff9f5] to-[#fce4e8] p-7 text-[#674653] shadow-2xl sm:p-11">
            <p className="text-center text-[11px] uppercase tracking-[0.35em] text-[#a34f69]">A letter from my heart</p>
            <h2 className="mt-4 text-center font-script text-4xl text-[#a34f69]">My Dearest Disha ❤️</h2>
            <div className="mt-6 space-y-5 font-serif text-lg leading-8">
              {letter.map((text) => (
                <p key={text}>{text}</p>
              ))}
              <p className="text-right italic">
                With all my love,
                <span className="block font-script text-3xl not-italic text-[#a34f69]">Forever Yours ❤️</span>
              </p>
            </div>
            <div className="mt-8 flex flex-col items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setLetterOpen(false);
                  setShowFinale(true);
                  window.scrollTo({ top: 0 });
                }}
                className="luxury-button text-sm"
              >
                <Send size={16} />
                Keep This Love Forever
              </button>
              <button type="button" onClick={() => setLetterOpen(false)} className="min-h-11 text-sm">
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        .snow {
          position: absolute;
          top: -10px;
          border-radius: 50%;
          background: #fff;
          box-shadow: 0 0 8px 1px rgba(220, 235, 255, 0.8);
          opacity: 0.7;
          animation: snowfall linear infinite;
        }
        @keyframes snowfall {
          100% { transform: translate3d(40px, 110vh, 0); }
        }
        .ready {
          box-shadow: 0 0 35px rgba(201, 214, 238, 0.45);
        }
        .overlay {
          position: fixed;
          inset: 0;
          z-index: 70;
          display: flex;
          justify-content: center;
          overflow-y: auto;
          padding: 24px 16px;
          background: rgba(3, 7, 18, 0.88);
          animation: fade 0.3s ease both;
        }
        .pop {
          height: fit-content;
          animation: pop 0.6s cubic-bezier(0.2, 0.9, 0.3, 1.3) both;
        }
        @keyframes fade {
          from { opacity: 0; }
        }
        @keyframes pop {
          from { opacity: 0; transform: translateY(40px) scale(0.8); }
        }
        @media (prefers-reduced-motion: reduce) {
          .snow { display: none; }
        }
      `}</style>
    </main>
  );
}