"use client";

import { useState } from "react";
import Link from "next/link";
import { Heart, Home, Infinity, LockKeyhole, Sparkles } from "lucide-react";
import Navbar from "@/components/Navbar";

const promises = [
  { icon: "❤️", title: "I Promise to Love You", text: "To love you in the little moments, the big moments, and every moment in between." },
  { icon: "🌹", title: "I Promise to Respect You", text: "Your dreams, your feelings, and your happiness will always matter to me." },
  { icon: "🤝", title: "I Promise to Stay", text: "Through every smile, every challenge, and every new chapter, I'll stand beside you." },
  { icon: "✨", title: "I Promise to Make You Smile", text: "I'll keep finding little ways to make your ordinary days feel special." },
  { icon: "💗", title: "I Promise to Choose You", text: "Not just today, but again and again, with all my heart." },
  { icon: "♾️", title: "I Promise You Forever", text: "My favourite future is the one where we keep making memories together." },
];

const stars = Array.from({ length: 70 }, (_, i) => ({
  left: `${(i * 37) % 100}%`,
  top: `${(i * 61) % 100}%`,
  size: 1 + (i % 3),
  delay: `${(i % 9) * 0.4}s`,
}));

const shootingStars = [
  { left: "70%", top: "8%", delay: "1s" },
  { left: "95%", top: "35%", delay: "4.5s" },
  { left: "45%", top: "4%", delay: "8s" },
];

export default function ForeverPage() {
  const [revealed, setRevealed] = useState(false);

  return (
    <main className="relative min-h-screen overflow-hidden bg-[linear-gradient(180deg,#03061a_0%,#10123a_40%,#2a1650_70%,#070a22_100%)] text-ivory">
      <Navbar />

      {/* NIGHT SKY */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true">
        {stars.map((star, i) => (
          <span
            key={i}
            className="star"
            style={{ left: star.left, top: star.top, width: star.size, height: star.size, animationDelay: star.delay }}
          />
        ))}
        {shootingStars.map((star, i) => (
          <span key={i} className="shooting" style={{ left: star.left, top: star.top, animationDelay: star.delay }} />
        ))}
      </div>

      {/* HERO */}
      <section className="relative z-10 mx-auto max-w-5xl px-5 pb-20 pt-32 text-center md:pt-40">
        <p className="animate-fade-up text-[11px] tracking-[0.4em] text-gold">OUR FOREVER STORY</p>
        <p className="animate-fade-up stagger-1 mt-6 font-serif text-xl italic text-blush">
          To my favourite person, Disha ❤️
        </p>
        <h1 className="animate-fade-up stagger-2 mt-4 font-serif text-5xl leading-tight md:text-8xl">
          You &amp; Me,
          <br />
          <span className="text-gold-shimmer inline-block px-3 pb-3 italic">Forever.</span>
        </h1>
        <p className="animate-fade-up stagger-3 mx-auto mt-5 max-w-2xl leading-8 text-ivory/75 md:text-lg">
          Among billions of people and countless beautiful moments, my heart found
          something special in you. And if I could choose again, I would still
          choose you.
        </p>

        <div className="moon animate-float mx-auto mt-14 flex h-44 w-44 items-center justify-center md:h-56 md:w-56">
          <Heart size={80} fill="#e8668b" className="animate-heartbeat text-rose-luxe" />
        </div>

        <p className="mt-10 font-script text-4xl text-blush">My heart belongs with you. ♡</p>
      </section>

      {/* PROMISES */}
      <section className="relative z-10 mx-auto max-w-7xl px-5 pb-24 md:px-10">
        <div className="mb-12 text-center">
          <p className="text-[11px] tracking-[0.3em] text-gold">A FEW PROMISES FROM MY HEART</p>
          <h2 className="mt-4 font-serif text-4xl md:text-5xl">My Promises to You</h2>
          <p className="mt-4 text-ivory/65">Not just beautiful words, but feelings I want to show you.</p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {promises.map((promise, i) => (
            <div key={promise.title} className="animate-section" style={{ animationDelay: `${i * 120}ms` }}>
              <div className="love-card luxury-card h-full p-8 text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-gold/40 text-3xl shadow-[0_0_30px_rgba(230,194,138,0.3)]">
                  {promise.icon}
                </div>
                <h3 className="mt-5 font-serif text-2xl text-gold">{promise.title}</h3>
                <p className="mt-3 text-sm leading-7 text-ivory/70">{promise.text}</p>
                <p className="mt-5 text-[10px] tracking-[0.3em] text-blush/70">
                  PROMISE {String(i + 1).padStart(2, "0")}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* LETTER */}
      <section className="relative z-10 mx-auto max-w-4xl px-5 pb-24">
        <div className="luxury-card p-7 text-center md:p-14">
          <p className="text-[11px] tracking-[0.3em] text-gold">A LITTLE MESSAGE FOR YOU</p>
          <h2 className="mt-4 font-script text-5xl text-blush">Dear Disha,</h2>
          <div className="mx-auto mt-6 max-w-2xl space-y-5 leading-8 text-ivory/80">
            <p>
              I may not always have the perfect words to explain how much you mean
              to me, but I hope you always feel how special you are.
            </p>
            <p>
              You make ordinary moments feel magical. Your smile makes difficult
              days brighter, and the thought of sharing beautiful memories with you
              makes my future feel special.
            </p>
            <p>
              I don&apos;t know what every tomorrow will bring, but I know that I
              want to keep making beautiful memories with you.
            </p>
          </div>
          <p className="mt-7 font-serif text-2xl italic text-gold">You are my favourite chapter. ❤️</p>
          <div className="rose-divider mx-auto my-7 max-w-xs" />
          <p className="font-serif text-xl">With all my love,</p>
          <p className="mt-1 font-script text-4xl text-blush">Yours, Always ♡</p>
        </div>
      </section>

      {/* SECRET */}
      <section className="relative z-10 mx-auto max-w-3xl px-5 pb-28 text-center">
        <p className="flex items-center justify-center gap-2 text-[11px] tracking-[0.3em] text-gold">
          <LockKeyhole size={15} />
          A LITTLE SECRET
        </p>
        <h2 className="mt-5 font-serif text-4xl md:text-5xl">One Last Surprise</h2>
        <p className="mt-4 text-ivory/70">There is something I want you to know, Disha.</p>

        <button
          type="button"
          onClick={() => setRevealed(!revealed)}
          aria-expanded={revealed}
          className="luxury-button mt-8 text-sm"
        >
          <Heart size={17} fill="currentColor" />
          {revealed ? "Hide My Secret" : "Open My Heart"}
          <Sparkles size={17} />
        </button>

        {revealed && (
          <div className="luxury-card animate-section mt-10 p-8">
            <Heart size={35} fill="currentColor" className="animate-heartbeat mx-auto text-rose-luxe" />
            <h3 className="mt-5 font-serif text-3xl text-gold">Disha, You Are Special!</h3>
            <p className="mt-5 leading-8 text-ivory/80">
              If I had to write my favourite story, I wouldn&apos;t need a thousand
              pages. I would simply write your name and call it my favourite story.
            </p>
            <p className="mt-6 font-script text-4xl text-blush">I love you, Disha. ❤️</p>
          </div>
        )}
      </section>

      {/* INFINITY */}
      <section className="relative z-10 border-y border-gold/20 bg-white/[0.04] px-5 py-24 text-center">
        <Infinity size={70} strokeWidth={1} className="animate-heartbeat mx-auto text-gold" />
        <h2 className="mt-6 font-serif text-5xl md:text-7xl">
          To Infinity
          <br />
          <span className="italic text-gold">&amp; Beyond.</span>
        </h2>
        <p className="mx-auto mt-6 max-w-xl leading-8 text-ivory/75">
          This is not the end of our story. It&apos;s just another beautiful page
          waiting to be written.
        </p>
        <p className="mt-8 font-script text-4xl text-blush">Forever yours, Disha.</p>
        <Link href="/" className="luxury-button mt-10 text-sm">
          <Home size={17} />
          Back to Our World
        </Link>
      </section>

      <footer className="relative z-10 px-5 py-9 text-center">
        <p className="font-serif text-lg italic text-blush">Made with endless love for Disha ❤️</p>
        <p className="mt-3 text-[10px] tracking-[0.25em] text-gold/70">ONE HEART · ONE STORY · FOREVER</p>
      </footer>

      <style jsx>{`
        .star {
          position: absolute;
          border-radius: 50%;
          background: #fff;
          box-shadow: 0 0 6px 1px rgba(255, 255, 255, 0.6);
          opacity: 0.2;
          animation: twinkle 2.6s ease-in-out infinite alternate;
        }
        @keyframes twinkle {
          to { opacity: 1; transform: scale(1.4); }
        }
        .shooting {
          position: absolute;
          width: 110px;
          height: 2px;
          background: linear-gradient(90deg, #fff, transparent);
          opacity: 0;
          animation: shoot 10s linear infinite;
        }
        @keyframes shoot {
          0% { transform: translate(0, 0) rotate(-30deg); opacity: 0; }
          2% { opacity: 1; }
          14% { transform: translate(-340px, 196px) rotate(-30deg); opacity: 0; }
          100% { opacity: 0; }
        }
        .moon {
          border-radius: 50%;
          background: radial-gradient(circle at 35% 30%, #fff8e7, #e6c28a 45%, #8e6bb0 100%);
          box-shadow: 0 0 60px 15px rgba(230, 194, 138, 0.3), 0 0 140px 50px rgba(142, 107, 176, 0.3);
        }
        @media (prefers-reduced-motion: reduce) {
          .shooting { display: none; }
        }
      `}</style>
    </main>
  );
}