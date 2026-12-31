import type { CSSProperties } from "react";

function createRandom(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
}

const random = createRandom(2024);
const between = (min: number, max: number) => min + random() * (max - min);

const stars = Array.from({ length: 90 }, () => {
  const fall = between(12, 40); 
  const twinkle = between(1.5, 4);
  return {
    left: between(0, 100),
    size: between(1.5, 4.5),
    fall,
    twinkle,
    fallDelay: -between(0, fall),
    twinkleDelay: -between(0, twinkle),
  };
});

const meteors = [
  { top: 5, left: 85, angle: 150, duration: 9, delay: 1 },
  { top: 10, left: 10, angle: 25, duration: 13, delay: 5 },
  { top: -5, left: 60, angle: 115, duration: 11, delay: 8 },
];

const fireworks = [
  { top: 25, left: 30, angle: -50, duration: 8, delay: 0 },
  { top: 18, left: 72, angle: -125, duration: 10, delay: 3 },
  { top: 45, left: 55, angle: -90, duration: 12, delay: 6 },
];

const sparks = Array.from({ length: 16 }, (_, i) => ({
  angle: i * 22.5,
  distance: i % 2 ? 60 : 100, 
}));

const css = `
@keyframes star-fall {
  from { transform: translateY(0); }
  to   { transform: translateY(calc(100vh + 20px)); }
}
@keyframes star-twinkle {
  0%, 100% { opacity: .25; }
  50%      { opacity: 1; }
}
@keyframes meteor {
  0%        { transform: rotate(var(--angle)) translateX(0) scaleX(.2); opacity: 0; }
  3%        { opacity: 1; }
  12%       { opacity: 1; }
  18%, 100% { transform: rotate(var(--angle)) translateX(70vmax) scaleX(1.3); opacity: 0; }
}
/* meteor flies in, reaching the explosion point at 20% */
@keyframes rocket {
  0%        { transform: rotate(var(--angle)) translateX(-50vmax); opacity: 0; }
  3%        { opacity: 1; }
  19%       { opacity: 1; }
  20%, 100% { transform: rotate(var(--angle)) translateX(0); opacity: 0; }
}
@keyframes spark {
  0%, 19.9% { transform: rotate(var(--spark)) translateX(0); opacity: 0; }
  20%       { opacity: 1; }
  30%       { transform: rotate(var(--spark)) translateX(var(--distance)); opacity: 1; }
  42%, 100% { transform: rotate(var(--spark)) translateX(calc(var(--distance) * 1.25)) translateY(8px); opacity: 0; }
}
.star {
  animation:
    star-fall var(--fall) linear var(--fall-delay) infinite,
    star-twinkle var(--twinkle) ease-in-out var(--twinkle-delay) infinite;
}
.meteor {
  opacity: 0;
  transform-origin: left center;
  animation: meteor var(--duration) ease-in var(--delay) infinite;
}
.rocket {
  opacity: 0;
  transform-origin: right center;
  animation: rocket var(--duration) ease-out var(--delay) infinite;
}
.spark {
  opacity: 0;
  transform-origin: left center;
  animation: spark var(--duration) ease-out var(--delay) infinite;
}
@media (prefers-reduced-motion: reduce) {
  .star { animation: none; top: var(--still-top) !important; }
  .meteor, .rocket, .spark { display: none; }
}
`;

export default function StarsBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden text-blue-500 dark:text-white"
    >
      <style>{css}</style>

      {stars.map((star, i) => (
        <span
          key={i}
          className="star absolute rounded-full bg-current"
          style={
            {
              top: -10,
              left: `${star.left}%`,
              width: star.size,
              height: star.size,
              boxShadow: "0 0 6px currentColor",
              "--fall": `${star.fall}s`,
              "--fall-delay": `${star.fallDelay}s`,
              "--twinkle": `${star.twinkle}s`,
              "--twinkle-delay": `${star.twinkleDelay}s`,
              "--still-top": `${(i * 37) % 100}%`,
            } as CSSProperties
          }
        />
      ))}

      {meteors.map((m, i) => (
        <span
          key={i}
          className="meteor absolute h-0.5 w-32 rounded-full"
          style={
            {
              top: `${m.top}%`,
              left: `${m.left}%`,
              background: "linear-gradient(to right, transparent, currentColor)",
              filter: "drop-shadow(0 0 6px currentColor)",
              "--angle": `${m.angle}deg`,
              "--duration": `${m.duration}s`,
              "--delay": `${m.delay}s`,
            } as CSSProperties
          }
        />
      ))}

      {fireworks.map((f, i) => (
        <div
          key={i}
          className="absolute"
          style={
            {
              top: `${f.top}%`,
              left: `${f.left}%`,
              "--duration": `${f.duration}s`,
              "--delay": `${f.delay}s`,
            } as CSSProperties
          }
        >
          {/* -left-24 puts the head (right end) on the explosion point */}
          <span
            className="rocket absolute -left-24 h-0.5 w-24 rounded-full"
            style={
              {
                background: "linear-gradient(to right, transparent, currentColor)",
                filter: "drop-shadow(0 0 6px currentColor)",
                "--angle": `${f.angle}deg`,
              } as CSSProperties
            }
          />
          {sparks.map((spark) => (
            <span
              key={spark.angle}
              className="spark absolute left-0 h-[3px] w-3 rounded-full"
              style={
                {
                  background: "linear-gradient(to right, transparent, currentColor)",
                  filter: "drop-shadow(0 0 4px currentColor)",
                  "--spark": `${spark.angle}deg`,
                  "--distance": `${spark.distance}px`,
                } as CSSProperties
              }
            />
          ))}
        </div>
      ))}
    </div>
  );
}