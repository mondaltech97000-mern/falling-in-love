"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Feather, Heart, Mail, MailOpen, Sparkles } from "lucide-react";
import Navbar from "@/components/Navbar";

const petals = Array.from({ length: 24 }, (_, i) => ({
  left: `${(i * 29) % 100}%`,
  delay: `${(i % 12) * 0.8}s`,
  duration: `${10 + (i % 8)}s`,
  size: `${10 + (i % 12)}px`,
}));

const paragraphs = [
  "I don't know where to begin, because there are so many things I want to tell you. Sometimes even a thousand words aren't enough to explain how special someone can be.",
  "You bring a different kind of happiness into my world. The thought of you can turn an ordinary day into something worth remembering.",
  "I want to celebrate your little achievements, support your biggest dreams, share silly laughs, and create memories that we will smile about years from now.",
  "I cannot promise that every day will be perfect. But I can promise to keep trying, keep caring, keep respecting you, and keep making beautiful moments together.",
  "If life is a book, I hope we get to write many wonderful chapters together.",
];

export default function LettersPage() {
  const [opened, setOpened] = useState(false);

  return (
    <main className="relative min-h-screen overflow-hidden bg-[radial-gradient(ellipse_at_top,#4a1520_0%,#240a10_50%,#120508_100%)] text-ivory">
      <Navbar />

      <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true">
        {petals.map((petal, i) => (
          <span
            key={i}
            className="petal"
            style={{ left: petal.left, fontSize: petal.size, animationDelay: petal.delay, animationDuration: petal.duration }}
          >
            ❀
          </span>
        ))}
      </div>

      {/* HERO */}
      <section className="relative z-10 mx-auto max-w-4xl px-5 pb-14 pt-32 text-center md:pt-40">
        <p className="animate-fade-up text-[11px] tracking-[0.4em] text-gold">WORDS FROM MY HEART</p>
        <p className="animate-fade-up stagger-1 mt-5 font-serif text-xl italic text-blush">
          A thousand words, one special person.
        </p>
        <h1 className="animate-fade-up stagger-2 mt-3 font-serif text-5xl leading-tight md:text-7xl">
          Letters to
          <span className="block py-2 font-script text-6xl text-gold md:text-8xl">My Disha</span>
        </h1>
        <p className="animate-fade-up stagger-3 mx-auto mt-4 max-w-xl leading-8 text-ivory/75">
          Some feelings are too beautiful to keep inside. So I decided to put a
          little piece of my heart into this letter, just for you.
        </p>
      </section>

      {/* ENVELOPE */}
      <section className="relative z-10 mx-auto max-w-3xl px-5 pb-20 text-center">
        <p className="text-[11px] tracking-[0.3em] text-gold">A LETTER SEALED WITH LOVE</p>

        <div className={`envelope animate-float mx-auto mt-36 ${opened ? "open" : ""}`}>
          <div className="back" />
          <div className="note">
            <Heart size={28} fill="currentColor" className="mx-auto text-[#9b2335]" />
            <p className="mt-2 font-script text-2xl">For My Disha</p>
            <p className="mt-1 text-[10px] tracking-widest">WITH LOVE ❤️</p>
          </div>
          <div className="front" />
          <div className="flap" />
          {!opened && (
            <div className="seal">
              <Heart size={24} fill="#f4dfae" stroke="#f4dfae" />
            </div>
          )}
        </div>

        <h2 className="mt-10 font-serif text-3xl">
          {opened ? "My Heart Is Yours" : "A Special Letter Awaits"}
        </h2>
        <p className="mx-auto mt-3 max-w-md leading-7 text-ivory/70">
          {opened
            ? "Every word comes from a place in my heart that belongs to you."
            : "Disha, I have something special written just for you. Open this little envelope to discover it."}
        </p>

        <button
          type="button"
          onClick={() => setOpened(!opened)}
          aria-expanded={opened}
          className="luxury-button mt-8 text-sm"
        >
          {opened ? <Mail size={18} /> : <MailOpen size={18} />}
          {opened ? "Close Letter" : "Open My Letter"}
          <Sparkles size={17} />
        </button>
      </section>

      {/* LOVE LETTER */}
      {opened && (
        <section className="relative z-10 mx-auto max-w-3xl px-4 pb-24">
          <article className="paper animate-section px-6 py-10 md:px-14 md:py-14">
            <p className="text-center text-[11px] tracking-[0.3em] text-[#9b2335]">
              A LETTER FROM MY HEART
            </p>
            <div className="mx-auto my-6 h-px w-40 bg-[#b08a4a]" />

            <h2 className="font-script text-4xl text-[#7a1f30] md:text-5xl">My Dearest Disha,</h2>

            <div className="mt-6 space-y-5 font-serif text-lg leading-9 md:text-xl">
              {paragraphs.map((text, i) => (
                <p key={i} className="animate-fade-up" style={{ animationDelay: `${300 + i * 350}ms` }}>
                  {text}
                </p>
              ))}
            </div>

            <p className="mt-8 font-serif text-xl italic text-[#9b2335]">
              You are a beautiful part of my world.
            </p>

            <div className="mt-8 text-right">
              <p className="text-sm">With endless love,</p>
              <p className="font-script text-4xl text-[#7a1f30]">Yours Always ❤️</p>
            </div>
          </article>
        </section>
      )}

      {/* FINAL MESSAGE */}
      <section className="relative z-10 px-5 pb-20 text-center">
        <Feather size={35} className="animate-soft-float mx-auto text-gold" />
        <h2 className="mt-6 font-serif text-4xl md:text-5xl">
          Words May End,
          <br />
          <span className="italic text-blush">But My Feelings Won&apos;t.</span>
        </h2>
        <p className="mx-auto mt-5 max-w-xl leading-8 text-ivory/70">
          Every flower blooms in its own time, and every beautiful story deserves
          to grow. Here&apos;s to all the lovely chapters still waiting for us.
        </p>
        <Link href="/games" className="luxury-button mt-9 text-sm">
          Next: Our Love Games
          <ArrowRight size={18} />
        </Link>
      </section>

      <footer className="relative z-10 border-t border-gold/20 px-5 py-8 text-center">
        <p className="font-script text-2xl text-blush">Written with love, just for Disha ❤️</p>
        <p className="mt-2 text-[10px] tracking-[0.25em] text-gold/70">
          EVERY WORD · EVERY FEELING · EVERY MOMENT
        </p>
      </footer>

      <style jsx>{`
        .petal {
          position: absolute;
          top: -30px;
          color: #d9667a;
          opacity: 0;
          animation: fall linear infinite;
        }
        @keyframes fall {
          15% { opacity: 0.6; }
          85% { opacity: 0.4; }
          100% { transform: translate3d(60px, 110vh, 0) rotate(360deg); opacity: 0; }
        }
        .envelope {
          position: relative;
          width: 280px;
          height: 180px;
          perspective: 1000px;
          color: #4a1c22;
        }
        .back, .front, .flap {
          position: absolute;
          inset: 0;
        }
        .back {
          border-radius: 12px;
          background: #8a6a3f;
          box-shadow: 0 30px 60px rgba(0, 0, 0, 0.55);
        }
        .note {
          position: absolute;
          left: 10%;
          top: 8%;
          width: 80%;
          height: 84%;
          padding-top: 18px;
          border-radius: 5px;
          background: #fbf3e2;
          z-index: 2;
          transition: transform 0.9s ease;
        }
        .open .note {
          transform: translateY(-125px);
          transition-delay: 0.4s;
        }
        .front {
          z-index: 3;
          border-radius: 0 0 12px 12px;
          background: linear-gradient(145deg, #e8d3a8, #c4a46b);
          clip-path: polygon(0 0, 50% 60%, 100% 0, 100% 100%, 0 100%);
        }
        .flap {
          z-index: 4;
          background: linear-gradient(#f0deb6, #d6b980);
          clip-path: polygon(0 0, 100% 0, 50% 62%);
          transform-origin: top;
          transition: transform 0.65s ease;
        }
        .open .flap {
          transform: rotateX(180deg);
          z-index: 1;
        }
        .seal {
          position: absolute;
          z-index: 5;
          left: calc(50% - 28px);
          top: calc(60% - 30px);
          display: flex;
          width: 56px;
          height: 56px;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          background: radial-gradient(circle at 35% 30%, #c23a50, #6e1424);
          box-shadow: 0 6px 16px rgba(0, 0, 0, 0.35);
        }
        .paper {
          border-radius: 8px;
          color: #4a1c22;
          background: radial-gradient(ellipse at center, #fdf6e6 55%, #ecd9b0 100%);
          box-shadow: 0 30px 70px rgba(0, 0, 0, 0.55), inset 0 0 0 8px rgba(176, 138, 74, 0.18);
        }
        @media (prefers-reduced-motion: reduce) {
          .petal { display: none; }
        }
      `}</style>
    </main>
  );
}