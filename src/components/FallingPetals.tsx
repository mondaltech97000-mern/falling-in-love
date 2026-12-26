
"use client";

const petals = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  left: `${(i * 37 + 11) % 100}%`,
  delay: `${(i % 9) * 1.1}s`,
  duration: `${12 + (i % 6) * 2}s`,
  size: `${10 + (i % 5) * 3}px`,
}));

export default function FallingPetals() {
  return (
    <>
      <style jsx global>{`
        @keyframes fallingPetal {
          0% {
            transform: translate3d(0, -10vh, 0) rotate(0deg);
            opacity: 0;
          }
          15% {
            opacity: 0.65;
          }
          70% {
            opacity: 0.65;
          }
          100% {
            transform: translate3d(35px, 110vh, 0) rotate(360deg);
            opacity: 0;
          }
        }

        .falling-petal {
          position: absolute;
          top: 0;
          border-radius: 100% 0 100% 0;
          background: rgba(217, 163, 148, 0.6);
          box-shadow: 0 2px 8px rgba(180, 120, 110, 0.15);
          animation-name: fallingPetal;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
          will-change: transform, opacity;
        }
      `}</style>

      <div className="pointer-events-none fixed inset-0 z-40 overflow-hidden">
        {petals.map((petal) => (
          <div
            key={petal.id}
            className="falling-petal"
            style={{
              left: petal.left,
              width: petal.size,
              height: `calc(${petal.size} * 1.4)`,
              animationDuration: petal.duration,
              animationDelay: `-${petal.id * 1.3}s`,
            }}
          />
        ))}
      </div>
    </>
  );
}
