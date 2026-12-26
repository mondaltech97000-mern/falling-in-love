// Gold dust, rose dust and tiny twinkling stars
const particles = Array.from({ length: 36 }, (_, i) => ({
  left: `${(i * 37 + 4) % 100}%`,
  top: `${(i * 53 + 12) % 100}%`,
  delay: `${(i % 6) * 0.9}s`,
  duration: `${7 + (i % 4)}s`,
  size: 2 + (i % 3),
  rose: i % 4 === 0,
}));

export default function RomanticParticles() {
  return (
    <div className="romantic-particles" aria-hidden="true">
      {particles.map((particle, index) => (
        <span
          key={index}
          className="romantic-particle"
          style={{
            left: particle.left,
            top: particle.top,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            animationDelay: particle.delay,
            animationDuration: particle.duration,
            ...(particle.rose && { background: "#f7a8bc" }),
          }}
        />
      ))}
    </div>
  );
}