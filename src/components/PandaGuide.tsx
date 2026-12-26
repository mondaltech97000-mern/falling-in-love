"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, X } from "lucide-react";

// The order Disha follows through the website. Edit the hints as you like.
const journey = [
  { path: "/", hint: "Hi Disha! Tap “Explore Our World” to begin 💕", next: "Your Birthday" },
  { path: "/birthday", hint: "Blow the candles, open my wish, then pop the balloons 🎈", next: "Our Memories" },
  { path: "/memories", hint: "Tap any photo to see it big. Swipe for more 📸", next: "Love Letters" },
  { path: "/letters", hint: "Tap “Open My Letter” 💌", next: "Love Games" },
  { path: "/games", hint: "Play all four games with me! 🎮", next: "Your Surprise" },
  { path: "/surprise", hint: "Open the gifts one by one. Start with Gift 1 🎁", next: "Forever" },
  { path: "/forever", hint: "Tap “Open My Heart” for a secret ✨", next: "The Grand Finale" },
  { path: "/finale", hint: "Tap “Blow the Candles” and make a wish 🎉", next: "Start Again" },
];

type Toy = "heart" | "balloon" | "bamboo";

function Panda({ toy, size = 100 }: { toy?: Toy; size?: number }) {
  return (
    <svg viewBox="0 0 120 130" width={size} height={(size * 130) / 120} aria-hidden="true" overflow="visible">
      {/* legs */}
      <ellipse className="panda-leg" cx="38" cy="112" rx="17" ry="13" fill="#1c1418" />
      <ellipse className="panda-leg panda-late" cx="82" cy="112" rx="17" ry="13" fill="#1c1418" />
      {/* body */}
      <ellipse cx="60" cy="94" rx="33" ry="29" fill="#fffdf9" />
      {/* arms */}
      <ellipse cx="30" cy="88" rx="11" ry="19" fill="#1c1418" transform="rotate(30 30 88)" />
      <g className="panda-wave">
        <ellipse cx="90" cy="84" rx="11" ry="19" fill="#1c1418" transform="rotate(-40 90 84)" />
      </g>
      {/* head */}
      <g className="panda-head">
        <circle cx="30" cy="20" r="14" fill="#1c1418" />
        <circle cx="90" cy="20" r="14" fill="#1c1418" />
        <ellipse cx="60" cy="47" rx="41" ry="35" fill="#fffdf9" />
        <ellipse cx="43" cy="46" rx="11" ry="13" fill="#1c1418" transform="rotate(35 43 46)" />
        <ellipse cx="77" cy="46" rx="11" ry="13" fill="#1c1418" transform="rotate(-35 77 46)" />
        <g className="panda-blink">
          <circle cx="45" cy="44" r="4" fill="#fff" />
          <circle cx="75" cy="44" r="4" fill="#fff" />
        </g>
        <ellipse cx="60" cy="58" rx="6" ry="4" fill="#1c1418" />
        <path d="M52 65 Q60 73 68 65" fill="none" stroke="#1c1418" strokeWidth="3" strokeLinecap="round" />
        <circle cx="32" cy="62" r="6" fill="#f7a8bc" opacity="0.8" />
        <circle cx="88" cy="62" r="6" fill="#f7a8bc" opacity="0.8" />
      </g>
      {toy === "heart" && (
        <path className="panda-toy" d="M60 112 C36 96 44 78 60 90 C76 78 84 96 60 112Z" fill="#e8668b" />
      )}
      {toy === "balloon" && (
        <g className="panda-toy">
          <path d="M100 74 Q112 50 106 26" fill="none" stroke="#e6c28a" strokeWidth="2" />
          <ellipse cx="106" cy="6" rx="17" ry="21" fill="#e8668b" />
          <ellipse cx="100" cy="0" rx="4" ry="7" fill="#fff" opacity="0.5" />
        </g>
      )}
      {toy === "bamboo" && (
        <g className="panda-toy">
          <rect x="12" y="50" width="8" height="66" rx="4" fill="#8fbf6a" transform="rotate(12 16 83)" />
          <ellipse cx="34" cy="52" rx="13" ry="5" fill="#a9d67f" transform="rotate(-30 34 52)" />
        </g>
      )}
    </svg>
  );
}

function Helper({ hint, nextPath, nextName }: { hint: string; nextPath: string; nextName: string }) {
  const [open, setOpen] = useState(false);

  // Show the tip shortly after the page opens, then tuck it away
  useEffect(() => {
    const show = setTimeout(() => setOpen(true), 900);
    const hide = setTimeout(() => setOpen(false), 6000);
    return () => {
      clearTimeout(show);
      clearTimeout(hide);
    };
  }, []);

  return (
    <div className="fixed bottom-3 right-3 z-[55] flex flex-col items-end gap-2 md:bottom-6 md:right-6">
      {open && (
        <div className="animate-heart-pop relative w-[min(260px,75vw)] rounded-3xl rounded-br-md border border-gold/60 bg-[#fff6ee] p-4 pr-9 text-[#3a0d24] shadow-2xl" role="status">
          <button type="button" onClick={() => setOpen(false)} aria-label="Hide tip" className="absolute right-1 top-1 flex h-9 w-9 items-center justify-center">
            <X size={15} />
          </button>
          <p className="text-sm font-medium leading-6">{hint}</p>
          <Link href={nextPath} className="luxury-button mt-3 !px-4 !py-2 text-xs">
            Next: {nextName}
            <ArrowRight size={14} />
          </Link>
        </div>
      )}
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-label="Panda helper: what should I tap?"
        aria-expanded={open}
        className="panda-bounce flex h-[68px] w-[68px] items-end justify-center rounded-full border-2 border-gold bg-gradient-to-br from-wine to-[#e8668b] pb-1 shadow-[0_0_30px_rgba(232,102,139,0.6)] md:h-20 md:w-20"
      >
        <Panda size={54} />
      </button>
    </div>
  );
}

export default function PandaGuide() {
  const pathname = usePathname();
  const index = journey.findIndex((step) => step.path === pathname);
  if (index === -1) return null;

  const step = journey[index];
  const nextPath = journey[(index + 1) % journey.length].path;

  return (
    <>
      {/* PANDA PLAYGROUND at the bottom of each page */}
      <section className="relative overflow-hidden border-t border-gold/30 bg-gradient-to-b from-[#2a0a1c] to-[#14060f] px-4 pb-28 pt-12 text-center text-ivory">
        <p className="font-script text-3xl text-blush">Our little pandas are playing 🐼</p>

        <div className="relative mx-auto mt-10 flex h-40 max-w-lg items-end justify-between" aria-hidden="true">
          <div className="panda-sway"><Panda toy="balloon" size={90} /></div>
          <div className="panda-bounce"><Panda toy="heart" size={110} /></div>
          <div className="panda-sway panda-late"><Panda toy="bamboo" size={90} /></div>
          <span className="panda-ball">💗</span>
        </div>
        <div className="rose-divider mx-auto max-w-lg" />

        <Link href={nextPath} className="luxury-button mt-8 text-sm">
          Next: {step.next}
          <ArrowRight size={17} />
        </Link>
        <p className="mt-4 text-[11px] tracking-[0.3em] text-gold/80">
          PAGE {index + 1} OF {journey.length}
        </p>
      </section>

      {/* key resets the tip on every new page */}
      <Helper key={pathname} hint={step.hint} nextPath={nextPath} nextName={step.next} />

      <style jsx global>{`
        .panda-bounce { animation: pandaBounce 1.8s ease-in-out infinite; }
        .panda-sway { animation: pandaSway 3s ease-in-out infinite; transform-origin: bottom center; }
        .panda-head { animation: pandaHead 4s ease-in-out infinite; transform-origin: 60px 80px; }
        .panda-wave { animation: pandaWave 1.2s ease-in-out infinite; transform-origin: 82px 74px; }
        .panda-blink { animation: pandaBlink 4s infinite; transform-origin: 60px 44px; }
        .panda-leg { animation: pandaLeg 1.8s ease-in-out infinite; }
        .panda-toy { animation: pandaToy 2.4s ease-in-out infinite; }
        .panda-late { animation-delay: -0.9s; }
        .panda-ball {
          position: absolute;
          bottom: 100px;
          left: 20%;
          font-size: 28px;
          animation: pandaBall 4s ease-in-out infinite;
        }
        @keyframes pandaBounce { 50% { transform: translateY(-12px); } }
        @keyframes pandaSway { 0%, 100% { transform: rotate(-7deg); } 50% { transform: rotate(7deg); } }
        @keyframes pandaHead { 0%, 100% { transform: rotate(-5deg); } 50% { transform: rotate(5deg); } }
        @keyframes pandaWave { 50% { transform: rotate(-28deg); } }
        @keyframes pandaBlink { 0%, 92%, 100% { transform: scaleY(1); } 95% { transform: scaleY(0.1); } }
        @keyframes pandaLeg { 50% { transform: translateY(-4px); } }
        @keyframes pandaToy { 50% { transform: translateY(-8px); } }
        @keyframes pandaBall {
          0%, 100% { left: 18%; transform: translateY(0); }
          25% { transform: translateY(-55px); }
          50% { left: 76%; transform: translateY(0); }
          75% { transform: translateY(-55px); }
        }
      `}</style>
    </>
  );
}