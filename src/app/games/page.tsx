"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Crown, Gamepad2, Gift, Heart, PartyPopper, RotateCcw, Sparkles, Trophy } from "lucide-react";
import Navbar from "@/components/Navbar";

const quizQuestions = [
  {
    question: "What makes a beautiful day even better?",
    options: ["A little time together ❤️", "A shopping trip", "Watching movies alone", "Sleeping all day"],
    answer: 0,
    message: "Exactly! The best moments are the ones we share. ❤️",
  },
  {
    question: "What is the sweetest thing about love?",
    options: ["Expensive gifts", "Trust and understanding 💕", "Being famous", "Always being right"],
    answer: 1,
    message: "Love is about understanding each other. 💗",
  },
  {
    question: "What would make our perfect evening?",
    options: ["A peaceful sunset together 🌅", "A busy shopping mall", "Working all evening", "Ignoring each other"],
    answer: 0,
    message: "A sunset and a special person. Perfect! 🌅",
  },
  {
    question: "What should never disappear from a relationship?",
    options: ["Arguments", "Ego", "Love, respect and trust ❤️", "Silence"],
    answer: 2,
    message: "That's the secret to a beautiful relationship! ❤️",
  },
  {
    question: "What is my favourite kind of future?",
    options: ["A future full of adventures together ♾️", "A future without memories", "A future without laughter", "A future without dreams"],
    answer: 0,
    message: "Here's to making beautiful memories together! ♾️",
  },
];

const loveChoices = [
  {
    question: "Choose our perfect date!",
    options: ["🌅 Sunset walk", "🍦 Ice cream date", "🌸 Flower garden"],
    responses: ["A sunset with you would be unforgettable!", "Sweet moments and sweeter memories!", "A beautiful garden for my beautiful person!"],
  },
  {
    question: "Choose our dream adventure!",
    options: ["🏖️ Beach vacation", "🏔️ Mountain trip", "🌃 City lights"],
    responses: ["Let's collect sunsets and memories!", "Every mountain feels smaller together!", "Even city lights cannot outshine you!"],
  },
  {
    question: "Choose our forever feeling!",
    options: ["❤️ Endless love", "🤝 Always together", "♾️ Forever memories"],
    responses: ["My favourite feeling is loving you!", "Together through every chapter!", "Our memories deserve infinity!"],
  },
];

const memoryIcons = ["🌹", "💍", "🎂", "💌", "🧸", "🌙"];

const floatingHearts = Array.from({ length: 14 }, (_, i) => ({
  left: `${(i * 23 + 5) % 100}%`,
  delay: `${i * 0.9}s`,
  duration: `${10 + (i % 5)}s`,
}));

function shuffleCards() {
  const cards = [...memoryIcons, ...memoryIcons];
  for (let i = cards.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [cards[i], cards[j]] = [cards[j], cards[i]];
  }
  return cards;
}

export default function GamesPage() {
  const [quizStarted, setQuizStarted] = useState(false);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [quizFinished, setQuizFinished] = useState(false);
  const [loveIndex, setLoveIndex] = useState(0);
  const [loveResponse, setLoveResponse] = useState<string | null>(null);
  const [loveCompleted, setLoveCompleted] = useState(false);
  const [secretUnlocked, setSecretUnlocked] = useState(false);
  const [cards, setCards] = useState<string[]>([]);
  const [flipped, setFlipped] = useState<number[]>([]);
  const [matched, setMatched] = useState<string[]>([]);
  const [moves, setMoves] = useState(0);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const currentQuestion = quizQuestions[questionIndex];
  const currentLove = loveChoices[loveIndex];
  const lastLove = loveIndex === loveChoices.length - 1;
  const memoryWon = matched.length === memoryIcons.length;

  const chooseAnswer = (index: number) => {
    if (selectedAnswer !== null) return;
    setSelectedAnswer(index);
    if (index === currentQuestion.answer) setScore((s) => s + 1);
  };

  const nextQuestion = () => {
    if (questionIndex === quizQuestions.length - 1) setQuizFinished(true);
    else setQuestionIndex((i) => i + 1);
    setSelectedAnswer(null);
  };

  const resetQuiz = () => {
    setQuizStarted(false);
    setQuestionIndex(0);
    setScore(0);
    setSelectedAnswer(null);
    setQuizFinished(false);
  };

  const nextLove = () => {
    if (lastLove) setLoveCompleted(true);
    else {
      setLoveIndex((i) => i + 1);
      setLoveResponse(null);
    }
  };

  const resetLove = () => {
    setLoveIndex(0);
    setLoveResponse(null);
    setLoveCompleted(false);
  };

  const startMemory = () => {
    clearTimeout(timer.current);
    setCards(shuffleCards());
    setFlipped([]);
    setMatched([]);
    setMoves(0);
  };

  const flipCard = (index: number) => {
    if (flipped.length === 2 || flipped.includes(index) || matched.includes(cards[index])) return;
    const next = [...flipped, index];
    setFlipped(next);
    if (next.length < 2) return;

    setMoves((m) => m + 1);
    const isPair = cards[next[0]] === cards[next[1]];
    timer.current = setTimeout(
      () => {
        if (isPair) setMatched((m) => [...m, cards[index]]);
        setFlipped([]);
      },
      isPair ? 450 : 900
    );
  };

  const gameTitle = (number: string, title: string) => (
    <div className="mb-8 text-center">
      <p className="text-[11px] tracking-[0.35em] text-[#ff9a8b]">GAME {number}</p>
      <h2 className="mt-2 font-serif text-3xl md:text-4xl">{title}</h2>
    </div>
  );

  const panel = "animate-section rounded-[30px] border border-[#c4b5fd]/30 bg-white/[0.07] p-6 shadow-[0_25px_70px_rgba(0,0,0,0.4)] backdrop-blur-xl md:p-12";
  const button = "inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#ff7e8a] to-[#a78bfa] px-8 py-3 text-sm font-semibold text-[#1d0b2e] shadow-lg shadow-[#ff7e8a]/25 transition hover:-translate-y-1 active:scale-95";

  return (
    <main className="relative min-h-screen overflow-hidden bg-[linear-gradient(160deg,#1d0b2e_0%,#4a1650_50%,#1d0b2e_100%)] text-ivory">
      <Navbar />

      <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true">
        {floatingHearts.map((heart, i) => (
          <span
            key={i}
            className="rise"
            style={{ left: heart.left, animationDelay: heart.delay, animationDuration: heart.duration }}
          >
            ♥
          </span>
        ))}
      </div>

      {/* HERO */}
      <section className="relative z-10 mx-auto max-w-5xl px-5 pb-14 pt-32 text-center md:pt-40">
        <p className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-[#c4b5fd]/40 bg-white/[0.07] px-5 py-3 text-[11px] tracking-[0.3em] text-[#c4b5fd]">
          <Gamepad2 size={16} />
          OUR LITTLE LOVE ARCADE
        </p>
        <h1 className="animate-fade-up stagger-2 mt-7 font-serif text-5xl leading-tight md:text-8xl">
          Love &amp; Games
          <span className="block py-2 font-script text-6xl text-[#ff9a8b] md:text-8xl">With Disha</span>
        </h1>
        <p className="animate-fade-up stagger-3 mx-auto mt-4 max-w-2xl leading-8 text-ivory/75">
          Forget the ordinary for a little while. Let&apos;s play some cute games,
          share some smiles, and create another beautiful memory together.
        </p>
      </section>

      <div className="relative z-10 mx-auto max-w-4xl space-y-12 px-4 pb-24">
        {/* GAME 1: QUIZ */}
        <section className={panel}>
          {gameTitle("01", "How Well Do You Know Me?")}

          {!quizStarted ? (
            <div className="text-center">
              <Sparkles size={38} className="animate-soft-float mx-auto text-[#c4b5fd]" />
              <h3 className="mt-4 font-serif text-2xl">Ready, Disha?</h3>
              <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-ivory/70">
                Answer five cute questions and discover how well you understand our little world.
              </p>
              <button type="button" onClick={() => setQuizStarted(true)} className={`${button} mt-7`}>
                Start Love Quiz ❤️
              </button>
            </div>
          ) : quizFinished ? (
            <div className="animate-section text-center">
              <Trophy size={48} className="animate-float mx-auto text-gold" />
              <h3 className="mt-5 font-serif text-3xl">Quiz Completed!</h3>
              <p className="mt-3 font-serif text-6xl text-[#ff9a8b]">
                {score}/{quizQuestions.length}
              </p>
              <p className="mt-4 leading-7 text-ivory/75">
                {score === quizQuestions.length
                  ? "Perfect score! You know our little love story beautifully! ❤️"
                  : score >= 3
                    ? "Wonderful! Our beautiful story has so many special moments! 💕"
                    : "Every answer is a new chance to know each other better! 🌹"}
              </p>
              <button type="button" onClick={resetQuiz} className={`${button} mt-7`}>
                <RotateCcw size={16} />
                Play Again
              </button>
            </div>
          ) : (
            <div>
              <div className="mb-3 flex justify-between text-[11px] tracking-widest text-[#c4b5fd]">
                <span>QUESTION {questionIndex + 1} OF {quizQuestions.length}</span>
                <span>SCORE: {score}</span>
              </div>
              <div className="mb-7 h-2 overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#ff7e8a] to-[#a78bfa] transition-all duration-500"
                  style={{ width: `${((questionIndex + 1) / quizQuestions.length) * 100}%` }}
                />
              </div>

              <h3 className="font-serif text-2xl leading-relaxed md:text-3xl">{currentQuestion.question}</h3>

              <div className="mt-6 grid gap-3">
                {currentQuestion.options.map((option, index) => {
                  const answered = selectedAnswer !== null;
                  const correct = answered && index === currentQuestion.answer;
                  const wrong = selectedAnswer === index && !correct;

                  return (
                    <button
                      type="button"
                      key={option}
                      disabled={answered}
                      onClick={() => chooseAnswer(index)}
                      className={`rounded-2xl border p-4 text-left text-sm transition active:scale-[0.98] md:p-5 ${
                        correct
                          ? "border-emerald-300 bg-emerald-400/20"
                          : wrong
                            ? "border-rose-400 bg-rose-500/25"
                            : "border-white/15 bg-white/5 hover:border-[#c4b5fd]"
                      }`}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>

              {selectedAnswer !== null && (
                <div className="animate-section mt-6 text-center" aria-live="polite">
                  {selectedAnswer === currentQuestion.answer && (
                    <p className="animate-heart-pop text-3xl">💖✨💖</p>
                  )}
                  <p className="mt-2 text-sm leading-7 text-blush">
                    {selectedAnswer === currentQuestion.answer
                      ? currentQuestion.message
                      : `A little hint: ${currentQuestion.message}`}
                  </p>
                  <button type="button" onClick={nextQuestion} className={`${button} mt-5`}>
                    {questionIndex === quizQuestions.length - 1 ? "See My Result" : "Next Question"}
                    <ArrowRight size={16} />
                  </button>
                </div>
              )}
            </div>
          )}
        </section>

        {/* GAME 2: CHOICES */}
        <section className={panel}>
          {gameTitle("02", "Choose Our Love Story")}

          {!loveCompleted ? (
            <div className="text-center">
              <p className="text-[11px] tracking-widest text-[#c4b5fd]">
                CHOICE {loveIndex + 1} / {loveChoices.length} · JUST FOR FUN 💕
              </p>
              <h3 className="mt-4 font-serif text-2xl md:text-3xl">{currentLove.question}</h3>

              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                {currentLove.options.map((option, index) => (
                  <button
                    type="button"
                    key={option}
                    disabled={loveResponse !== null}
                    onClick={() => setLoveResponse(currentLove.responses[index])}
                    className={`rounded-2xl border p-5 text-sm transition active:scale-95 ${
                      loveResponse === currentLove.responses[index]
                        ? "border-[#ff9a8b] bg-[#ff7e8a]/25"
                        : "border-white/15 bg-white/5 hover:border-[#c4b5fd]"
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>

              {loveResponse && (
                <div className="animate-section mt-7" aria-live="polite">
                  <p className="font-script text-3xl text-blush">{loveResponse}</p>
                  <button type="button" onClick={nextLove} className={`${button} mt-5`}>
                    {lastLove ? "Finish Our Story" : "Next Choice"}
                    <ArrowRight size={16} />
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="animate-section text-center">
              <PartyPopper size={43} className="animate-float mx-auto text-gold" />
              <h3 className="mt-5 font-serif text-3xl">Our Little Story!</h3>
              <p className="mt-4 leading-7 text-ivory/75">
                Every choice has made another little memory. The best adventure is the one filled with love!
              </p>
              <button type="button" onClick={resetLove} className={`${button} mt-7`}>
                <RotateCcw size={16} />
                Play Again
              </button>
            </div>
          )}
        </section>

        {/* GAME 3: MEMORY MATCH */}
        <section className={`${panel} text-center`}>
          {gameTitle("03", "Match Our Hearts")}

          {cards.length === 0 ? (
            <>
              <p className="text-sm leading-7 text-ivory/70">Flip the cards and find all six pairs, Disha.</p>
              <button type="button" onClick={startMemory} className={`${button} mt-6`}>
                Start Matching 💞
              </button>
            </>
          ) : (
            <>
              <p className="mb-5 text-[11px] tracking-widest text-[#c4b5fd]">
                MOVES: {moves} · PAIRS: {matched.length}/{memoryIcons.length}
              </p>
              <div className="mx-auto grid max-w-md grid-cols-3 gap-3 sm:grid-cols-4">
                {cards.map((icon, index) => {
                  const open = flipped.includes(index) || matched.includes(icon);

                  return (
                    <button
                      type="button"
                      key={index}
                      onClick={() => flipCard(index)}
                      aria-label={open ? `Card ${index + 1}: ${icon}` : `Hidden card ${index + 1}`}
                      className="card aspect-square"
                    >
                      <span className={`inner ${open ? "open" : ""}`}>
                        <span className="face cover">♥</span>
                        <span className="face picture">{icon}</span>
                      </span>
                    </button>
                  );
                })}
              </div>

              {memoryWon && (
                <p className="animate-heart-pop mt-6 font-script text-3xl text-blush" aria-live="polite">
                  You matched them all, just like us! 💖
                </p>
              )}
              <button type="button" onClick={startMemory} className={`${button} mt-6`}>
                <RotateCcw size={16} />
                Shuffle Again
              </button>
            </>
          )}
        </section>

        {/* GAME 4: SECRET GIFT */}
        <section className={`${panel} text-center`}>
          {gameTitle("04", "A Surprise Just for You")}
          <p className="mx-auto max-w-lg leading-7 text-ivory/70">
            Disha, there&apos;s one more little surprise waiting. Are you ready to discover it?
          </p>

          {!secretUnlocked ? (
            <button type="button" onClick={() => setSecretUnlocked(true)} className={`${button} mt-8`}>
              <Gift size={18} />
              Unlock My Surprise
              <Sparkles size={17} />
            </button>
          ) : (
            <div className="animate-section mt-8">
              <Crown size={45} className="animate-float mx-auto text-gold" />
              <h3 className="mt-4 font-serif text-3xl">You Are My Favourite!</h3>
              <p className="mt-4 leading-8 text-ivory/75">
                Out of all the beautiful things in this world, one of my favourite
                things is the happiness of having you in my life.
              </p>
              <p className="mt-5 font-script text-3xl text-blush">A little gift, with endless love. ❤️</p>
            </div>
          )}
        </section>
      </div>

      {/* FINAL SECTION */}
      <section className="relative z-10 border-t border-[#c4b5fd]/20 px-5 py-20 text-center">
        <h2 className="font-serif text-4xl md:text-6xl">
          Every Game Ends,
          <br />
          <span className="italic text-[#ff9a8b]">But Love Continues.</span>
        </h2>
        <p className="mx-auto mt-6 max-w-xl leading-8 text-ivory/70">
          Thank you for playing, Disha. The sweetest prize is not a score or a
          trophy. It&apos;s another reason to smile together.
        </p>
        <p className="mt-6 font-script text-3xl text-blush">Always a team. Always us.</p>
        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link href="/surprise" className={button}>
            Next: Your Surprise
            <ArrowRight size={16} />
          </Link>
          <Link href="/" className="inline-flex min-h-12 items-center gap-2 rounded-full border border-[#c4b5fd]/40 px-8 text-sm">
            <Heart size={16} fill="currentColor" />
            Back to Our World
          </Link>
        </div>
      </section>

      <footer className="relative z-10 px-5 py-9 text-center">
        <p className="font-serif text-lg italic text-blush">Made with love, smiles and sunshine for Disha ❤️</p>
        <p className="mt-3 text-[10px] tracking-[0.25em] text-[#c4b5fd]/80">OUR LITTLE WORLD · OUR LITTLE GAMES</p>
      </footer>

      <style jsx>{`
        .rise {
          position: absolute;
          bottom: -40px;
          color: #ff9a8b;
          opacity: 0;
          animation: rise linear infinite;
        }
        @keyframes rise {
          20% { opacity: 0.5; }
          100% { transform: translateY(-110vh) rotate(20deg); opacity: 0; }
        }
        .card {
          perspective: 800px;
        }
        .inner {
          position: relative;
          display: block;
          width: 100%;
          height: 100%;
          transform-style: preserve-3d;
          transition: transform 0.45s ease;
        }
        .inner.open {
          transform: rotateY(180deg);
        }
        .face {
          position: absolute;
          inset: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 16px;
          font-size: 2rem;
          backface-visibility: hidden;
          -webkit-backface-visibility: hidden;
        }
        .cover {
          color: #1d0b2e;
          background: linear-gradient(145deg, #ff7e8a, #a78bfa);
        }
        .picture {
          background: #fff6ee;
          transform: rotateY(180deg);
        }
        @media (prefers-reduced-motion: reduce) {
          .rise { display: none; }
        }
      `}</style>
    </main>
  );
}