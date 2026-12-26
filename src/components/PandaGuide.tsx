"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight } from "lucide-react";

// find = button text (or label) · css = selector · repeat = suggest again each time it appears
type Step = { find?: string; css?: string; repeat?: boolean };

const journey: { path: string; next: string; steps: Step[] }[] = [
  { path: "/", next: "Your Birthday", steps: [
    { find: "Explore Our World" },
  ] },
  { path: "/birthday", next: "Our Memories", steps: [
    { find: "Blow the Candles" },
    { find: "Open Your Birthday Wish" },
    { find: "Pop balloon", repeat: true },
  ] },
  { path: "/memories", next: "Love Letters", steps: [
    { find: "Close photo", repeat: true },
    { find: "Open photo" },
  ] },
  { path: "/letters", next: "Love Games", steps: [
    { find: "Open My Letter" },
  ] },
  { path: "/games", next: "Your Surprise", steps: [
    { find: "Start Love Quiz" },
    { css: "button.text-left.rounded-2xl:not(:disabled)", repeat: true },
    { find: "Next Question", repeat: true },
    { find: "See My Result" },
    { find: "Next Choice", repeat: true },
    { find: "Finish Our Story" },
    { css: "button.rounded-2xl.p-5.text-sm:not(.text-left):not(:disabled)", repeat: true },
    { find: "Start Matching" },
    { find: "Unlock My Surprise" },
  ] },
  { path: "/surprise", next: "Forever", steps: [
    { find: "Keep This Gift", repeat: true },
    { find: "Keep This Love Forever" },
    { css: "button.ready", repeat: true },
    { find: "Read My Love Letter" },
  ] },
  { path: "/forever", next: "The Grand Finale", steps: [
    { find: "Open My Heart" },
  ] },
  { path: "/finale", next: "Start Again", steps: [
    { find: "Blow the Candles" },
    { find: "Open Birthday Wish" },
    { find: "One Last Message" },
  ] },
];

// Birthday wishes the pandas say. Change or add your own lines here.
const wishes = [
  "Happy Birthday, Disha! 🎂",
  "You are my favourite person 💕",
  "Stay happy always 🌸",
  "May all your wishes come true ✨",
  "Your smile is so beautiful 😊",
  "Akash loves you so much ❤️",
  "Cake time, birthday girl! 🍰",
  "A big panda hug for you 🤗",
  "You make life special 🌹",
  "Many many happy returns 🎉",
];

type Toy = "heart" | "balloon" | "bamboo" | "balloons";

// Shared soft shading that makes the fur look fluffy
function FurColors() {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden="true">
      <defs>
        <radialGradient id="pandaWhite" cx="40%" cy="30%" r="75%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="70%" stopColor="#fbf4ee" />
          <stop offset="100%" stopColor="#d9ccc6" />
        </radialGradient>
        <radialGradient id="pandaBlack" cx="38%" cy="28%" r="80%">
          <stop offset="0%" stopColor="#4a3c44" />
          <stop offset="100%" stopColor="#140d11" />
        </radialGradient>
      </defs>
    </svg>
  );
}

const white = "url(#pandaWhite)";
const black = "url(#pandaBlack)";

function Panda({ toy, size = 100 }: { toy?: Toy; size?: number }) {
  return (
    <svg viewBox="0 0 120 130" width={size} height={(size * 130) / 120} aria-hidden="true" overflow="visible">
      {toy === "balloons" && (
        <g className="p-toy">
          <path d="M30 76 L22 -2 M30 76 L52 -18 M90 76 L92 -6" stroke="#e6c28a" strokeWidth="1.5" fill="none" />
          <ellipse cx="22" cy="-18" rx="15" ry="19" fill="#e8668b" />
          <ellipse cx="54" cy="-34" rx="15" ry="19" fill="#e6c28a" />
          <ellipse cx="92" cy="-22" rx="15" ry="19" fill="#a78bfa" />
        </g>
      )}
      <g className="p-leg">
        <ellipse cx="39" cy="112" rx="16" ry="14" fill={black} />
        <ellipse cx="39" cy="117" rx="7" ry="5" fill="#8d6a75" />
      </g>
      <g className="p-leg p-late">
        <ellipse cx="81" cy="112" rx="16" ry="14" fill={black} />
        <ellipse cx="81" cy="117" rx="7" ry="5" fill="#8d6a75" />
      </g>
      <ellipse cx="60" cy="93" rx="34" ry="29" fill={white} />
      <path d="M29 82 Q60 66 91 82 Q60 92 29 82Z" fill={black} />
      <g className="p-arm">
        <ellipse cx="29" cy="90" rx="11" ry="20" fill={black} transform="rotate(28 29 90)" />
      </g>
      <g className="p-wave">
        <ellipse cx="91" cy="86" rx="11" ry="20" fill={black} transform="rotate(-38 91 86)" />
      </g>
      <g className="p-head">
        <circle cx="28" cy="19" r="15" fill={black} />
        <circle cx="92" cy="19" r="15" fill={black} />
        <ellipse cx="60" cy="47" rx="43" ry="36" fill={white} />
        <ellipse cx="42" cy="48" rx="12" ry="15" fill={black} transform="rotate(38 42 48)" />
        <ellipse cx="78" cy="48" rx="12" ry="15" fill={black} transform="rotate(-38 78 48)" />
        <g className="p-blink">
          <circle cx="45" cy="46" r="6" fill="#2b1a12" />
          <circle cx="75" cy="46" r="6" fill="#2b1a12" />
          <circle cx="47" cy="43.5" r="2.4" fill="#fff" />
          <circle cx="77" cy="43.5" r="2.4" fill="#fff" />
          <circle cx="43.5" cy="48.5" r="1.1" fill="#fff" />
          <circle cx="73.5" cy="48.5" r="1.1" fill="#fff" />
        </g>
        <ellipse cx="60" cy="60" rx="7" ry="4.5" fill="#1c1418" />
        <path d="M60 64 V68 M51 68 Q55 74 60 68 Q65 74 69 68" fill="none" stroke="#1c1418" strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="29" cy="63" r="7" fill="#f7a8bc" opacity="0.6" />
        <circle cx="91" cy="63" r="7" fill="#f7a8bc" opacity="0.6" />
      </g>
      {toy === "heart" && <path className="p-toy" d="M60 113 C35 96 44 77 60 90 C76 77 85 96 60 113Z" fill="#e8668b" />}
      {toy === "balloon" && (
        <g className="p-toy">
          <path d="M100 76 Q112 50 106 28" fill="none" stroke="#e6c28a" strokeWidth="2" />
          <ellipse cx="106" cy="8" rx="17" ry="21" fill="#e8668b" />
        </g>
      )}
      {toy === "bamboo" && (
        <g className="p-toy">
          <rect x="12" y="50" width="8" height="66" rx="4" fill="#8fbf6a" transform="rotate(12 16 83)" />
          <ellipse cx="34" cy="52" rx="13" ry="5" fill="#a9d67f" transform="rotate(-30 34 52)" />
        </g>
      )}
    </svg>
  );
}

// The panda's paw that points at the option to tap
function Paw() {
  return (
    <svg viewBox="0 0 70 90" width="56" height="72" aria-hidden="true">
      <g transform="rotate(-32 35 45)">
        <rect x="18" y="38" width="34" height="50" rx="17" fill={black} />
        <ellipse cx="35" cy="36" rx="23" ry="22" fill={black} />
        <ellipse cx="35" cy="13" rx="8" ry="13" fill={black} />
        <ellipse cx="35" cy="11" rx="4" ry="6" fill="#f7a8bc" />
        <ellipse cx="35" cy="40" rx="11" ry="9" fill="#f7a8bc" />
        <circle cx="21" cy="30" r="4" fill="#f7a8bc" />
        <circle cx="49" cy="30" r="4" fill="#f7a8bc" />
      </g>
    </svg>
  );
}

// Three dancing pandas that take turns popping a wish
function DanceFloor() {
  const [turn, setTurn] = useState(0);
  const [speaker, setSpeaker] = useState(1);

  // A new wish every few seconds (restarts after a tap, so it can be read)
  useEffect(() => {
    const timer = setTimeout(() => {
      setTurn(turn + 1);
      setSpeaker((speaker + 1) % 3);
    }, 3200);
    return () => clearTimeout(timer);
  }, [turn, speaker]);

  const talk = (who: number) => {
    setSpeaker(who);
    setTurn(turn + 1);
  };

  const dancers: { toy: Toy; size: number; move: string }[] = [
    { toy: "balloon", size: 90, move: "p-dance" },
    { toy: "heart", size: 110, move: "p-spin" },
    { toy: "bamboo", size: 90, move: "p-dance p-late" },
  ];
  const tail = ["left-[12%]", "left-1/2 -translate-x-1/2", "right-[12%]"];

  return (
    <div className="mx-auto max-w-lg">
      <div className="relative mt-6 flex min-h-[76px] items-center justify-center">
        <div key={turn} className="p-pop relative w-full rounded-3xl border-2 border-gold bg-[#fff6ee] px-4 py-3 text-base font-semibold text-[#3a0d24] shadow-[0_0_30px_rgba(232,102,139,0.5)]">
          {wishes[turn % wishes.length]}
          <span className={`absolute -bottom-2 h-4 w-4 rotate-45 border-b-2 border-r-2 border-gold bg-[#fff6ee] ${tail[speaker]}`} />
        </div>
      </div>
      <div className="mt-8 flex h-40 items-end justify-between">
        {dancers.map((dancer, who) => (
          <button key={dancer.toy} type="button" onClick={() => talk(who)} aria-label={`Panda ${who + 1}: tap for a birthday wish`}>
            <div className={dancer.move}><Panda toy={dancer.toy} size={dancer.size} /></div>
          </button>
        ))}
      </div>
      <p className="mb-4 mt-3 text-xs text-blush/80">Tap a panda for another wish 💌</p>
    </div>
  );
}

function findTarget(step: Step) {
  const list = Array.from(document.querySelectorAll<HTMLElement>(step.css ?? "main button, main a"));
  return list.find((element) => {
    if (!element.getClientRects().length) return false;
    if (!step.find) return true;
    const label = element.getAttribute("aria-label") ?? element.textContent ?? "";
    return label.includes(step.find);
  });
}

function Guide({ steps }: { steps: Step[] }) {
  const [paw, setPaw] = useState<{ x: number; y: number } | null>(null);
  const [wish, setWish] = useState<string | null>(null);
  const [high, setHigh] = useState(false);
  const [busy, setBusy] = useState(false);
  const target = useRef<HTMLElement | null>(null);
  const current = useRef<Step | null>(null);
  const done = useRef(new Set<Step>());
  const count = useRef(0);

  const makeWish = () => setWish(wishes[count.current++ % wishes.length]);

  // First wish after 3 seconds, then one every 18 seconds
  useEffect(() => {
    const first = setTimeout(makeWish, 3000);
    const again = setInterval(makeWish, 18000);
    return () => {
      clearTimeout(first);
      clearInterval(again);
    };
  }, []);

  // Each wish stays for 4 seconds
  useEffect(() => {
    if (!wish) return;
    const hide = setTimeout(() => setWish(null), 4000);
    return () => clearTimeout(hide);
  }, [wish]);

  // Look for the next thing to tap and move the paw there
  useEffect(() => {
    const look = () => {
      let element: HTMLElement | undefined;
      const step = steps.find((item) => {
        if (done.current.has(item)) return false;
        element = findTarget(item);
        return Boolean(element);
      });

      if (!step) element = document.querySelector<HTMLElement>("[data-panda-next]") ?? undefined;

      // While a popup is open, only point inside it
      const popup = document.querySelector('[role="dialog"]');
      if (popup && element && !popup.contains(element)) element = undefined;
      setBusy(Boolean(popup));

      current.current = step ?? null;
      target.current = element ?? null;

      if (!element) {
        setPaw(null);
        return;
      }

      const box = element.getBoundingClientRect();
      // Fly to the top if the helper would cover the thing to tap
      setHigh(box.bottom > window.innerHeight - 250 && box.top < window.innerHeight);
      if (box.top > window.innerHeight - 60 || box.bottom < 90) {
        setPaw(null);
      } else {
        setPaw({
          x: Math.min(box.left + box.width * 0.72, window.innerWidth - 60),
          y: box.top + box.height * 0.6,
        });
      }
    };

    const onClick = (event: MouseEvent) => {
      const step = current.current;
      if (step && !step.repeat && target.current?.contains(event.target as Node)) done.current.add(step);
      setTimeout(look, 80);
    };

    look();
    const timer = setInterval(look, 300);
    window.addEventListener("scroll", look, { passive: true });
    document.addEventListener("click", onClick, true);

    return () => {
      clearInterval(timer);
      window.removeEventListener("scroll", look);
      document.removeEventListener("click", onClick, true);
    };
  }, [steps]);

  return (
    <>
      {paw && (
        <div className="pointer-events-none fixed z-[75]" style={{ left: paw.x, top: paw.y }} aria-hidden="true">
          <span className="p-ring" />
          <div className="p-tap">
            <Paw />
          </div>
        </div>
      )}

      {/* Hidden while a popup is open, so nothing clutters the message */}
      <div className={`${busy ? "hidden" : "flex"} fixed right-3 z-[65] items-end gap-2 md:right-6 ${high ? "top-20 flex-col-reverse" : "bottom-3 flex-col md:bottom-6"}`}>
        {wish && (
          <div className="animate-heart-pop w-max max-w-[min(220px,65vw)] rounded-full border border-gold/60 bg-[#fff6ee] px-4 py-2 text-center text-sm font-medium text-[#3a0d24] shadow-2xl" role="status">
            {wish}
          </div>
        )}
        <button
          type="button"
          onClick={makeWish}
          aria-label="Tap the panda for a birthday wish"
          className={`${wish ? "p-dance" : "p-sometimes"} flex h-[68px] w-[68px] items-end justify-center rounded-full border-2 border-gold bg-gradient-to-br from-wine to-[#e8668b] pb-1 shadow-[0_0_30px_rgba(232,102,139,0.6)] md:h-20 md:w-20`}
        >
          <Panda size={54} />
        </button>
      </div>
    </>
  );
}

export default function PandaGuide() {
  const pathname = usePathname();
  const index = journey.findIndex((page) => page.path === pathname);
  if (index === -1) return null;

  const page = journey[index];
  const nextPath = journey[(index + 1) % journey.length].path;

  return (
    <>
      <FurColors />

      {/* A panda walking across the screen and one flying with balloons */}
      <div className="pointer-events-none fixed inset-x-0 bottom-0 z-40 h-40 overflow-hidden" aria-hidden="true">
        <div className="p-walk">
          <p className="p-say">Happy Birthday! 🎂</p>
          <div className="p-waddle"><Panda size={64} /></div>
        </div>
      </div>
      <div className="pointer-events-none fixed inset-0 z-40 overflow-hidden" aria-hidden="true">
        <div className="p-fly">
          <Panda toy="balloons" size={58} />
          <p className="p-say">Love you, Disha ❤️</p>
        </div>
      </div>

      {/* PANDA DANCE FLOOR at the bottom of each page */}
      <section className="relative overflow-hidden border-t border-gold/30 bg-gradient-to-b from-[#2a0a1c] to-[#14060f] px-4 pb-32 pt-12 text-center text-ivory">
        <p className="font-script text-3xl text-blush">Birthday wishes from our pandas 🐼</p>
        <DanceFloor />
        <div className="rose-divider mx-auto max-w-lg" />
        <Link href={nextPath} data-panda-next className="luxury-button mt-8 text-sm">
          Next: {page.next}
          <ArrowRight size={17} />
        </Link>
        <p className="mt-4 text-[11px] tracking-[0.3em] text-gold/80">
          PAGE {index + 1} OF {journey.length}
        </p>
      </section>

      {/* key restarts the paw on every new page */}
      <Guide key={pathname} steps={page.steps} />

      <style jsx global>{`
        .p-head { animation: pHead 4s ease-in-out infinite; transform-origin: 60px 80px; }
        .p-wave { animation: pWave 1.2s ease-in-out infinite; transform-origin: 82px 74px; }
        .p-arm { animation: pArm 1.2s ease-in-out infinite; transform-origin: 38px 76px; }
        .p-blink { animation: pBlink 4s infinite; transform-origin: 60px 46px; }
        .p-leg { animation: pLeg 0.8s ease-in-out infinite; }
        .p-toy { animation: pToy 2.4s ease-in-out infinite; }
        .p-late { animation-delay: -0.4s; }
        .p-dance { animation: pDance 1.6s ease-in-out infinite; }
        .p-sometimes { animation: pSometimes 7s ease-in-out infinite; }
        @keyframes pSometimes {
          0%, 65%, 100% { transform: translateY(0) rotate(0deg); }
          72% { transform: translateY(-14px) rotate(-12deg); }
          80% { transform: translateY(0) rotate(12deg); }
          88% { transform: translateY(-10px) rotate(-8deg); }
        }
        .p-spin { animation: pSpin 5s ease-in-out infinite; }
        .p-walk { position: absolute; bottom: 0; left: -150px; display: flex; width: 130px; flex-direction: column; align-items: center; animation: pWalk 24s linear infinite; }
        .p-waddle { animation: pWaddle 0.8s ease-in-out infinite; transform-origin: bottom center; }
        .p-fly { position: absolute; top: 24vh; left: -150px; display: flex; width: 130px; flex-direction: column; align-items: center; opacity: 0.9; animation: pFly 30s ease-in-out 4s infinite both; }
        .p-say { margin-bottom: 4px; border: 1.5px solid #e6c28a; border-radius: 999px; background: #fff6ee; padding: 4px 10px; color: #3a0d24; font-size: 11px; font-weight: 700; white-space: nowrap; }
        .p-pop { animation: pPop 0.5s cubic-bezier(0.2, 1.6, 0.4, 1) both; }
        @keyframes pPop { from { opacity: 0; transform: scale(0.4) translateY(14px); } to { opacity: 1; transform: none; } }
        .p-tap { animation: pTap 0.9s ease-in-out infinite; filter: drop-shadow(0 6px 8px rgba(0, 0, 0, 0.5)); }
        .p-ring {
          position: absolute;
          left: -12px;
          top: -12px;
          width: 34px;
          height: 34px;
          border-radius: 50%;
          border: 3px solid #e6c28a;
          animation: pRing 0.9s ease-out infinite;
        }
        @keyframes pHead { 0%, 100% { transform: rotate(-6deg); } 50% { transform: rotate(6deg); } }
        @keyframes pWave { 50% { transform: rotate(-32deg); } }
        @keyframes pArm { 50% { transform: rotate(18deg); } }
        @keyframes pBlink { 0%, 92%, 100% { transform: scaleY(1); } 95% { transform: scaleY(0.1); } }
        @keyframes pLeg { 50% { transform: translateY(-6px); } }
        @keyframes pToy { 50% { transform: translateY(-8px); } }
        @keyframes pDance {
          0%, 100% { transform: translateY(0) rotate(-8deg); }
          25%, 75% { transform: translateY(-14px) rotate(0deg); }
          50% { transform: translateY(0) rotate(8deg); }
        }
        @keyframes pSpin {
          0%, 60%, 100% { transform: translateY(0) rotateY(0deg); }
          70% { transform: translateY(-24px) rotateY(180deg); }
          80% { transform: translateY(0) rotateY(360deg); }
          90% { transform: translateY(-12px) rotateY(360deg); }
        }
        @keyframes pWalk { 0% { transform: translateX(0); } 75%, 100% { transform: translateX(calc(100vw + 300px)); } }
        @keyframes pWaddle { 0%, 100% { transform: rotate(-7deg); } 50% { transform: rotate(7deg); } }
        @keyframes pFly {
          0% { transform: translate(0, 0) rotate(8deg); }
          20% { transform: translate(30vw, -8vh) rotate(-6deg); }
          40% { transform: translate(65vw, 4vh) rotate(8deg); }
          60%, 100% { transform: translate(calc(100vw + 300px), -10vh) rotate(-6deg); }
        }
        @keyframes pTap { 50% { transform: translate(8px, 10px) scale(0.92); } }
        @keyframes pRing { from { opacity: 1; transform: scale(0.4); } to { opacity: 0; transform: scale(1.6); } }
        @media (prefers-reduced-motion: reduce) {
          .p-walk, .p-fly { display: none; }
        }
      `}</style>
    </>
  );
}