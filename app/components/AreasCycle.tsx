"use client";

import { useEffect, useState } from "react";

const AREAS = [
  { name: "Health", text: "Patterns worth showing your doctor." },
  { name: "Money", text: "Spending, saving, big decisions." },
  { name: "Mind", text: "Say what you can't say elsewhere." },
  { name: "Habits", text: "Routines. Sobriety. Small wins." },
  { name: "Work", text: "Plan. Focus. Finish." },
  { name: "Social", text: "A feed worth your time." },
  { name: "Spiritual", text: "Faith and meaning, your way." },
];

// One area at a time. Advances on its own, pauses on hover or focus, and
// stays put for visitors who prefer reduced motion.
export default function AreasCycle() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((n) => (n + 1) % AREAS.length), 4200);
    return () => clearInterval(t);
  }, [paused]);

  const a = AREAS[i];
  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div
        aria-hidden="true"
        className="reel relative h-[3.3em] overflow-hidden text-6xl sm:text-8xl"
        style={{ lineHeight: 1.1 }}
      >
        <ul
          className="reel-track absolute inset-x-0 top-0"
          style={{ transform: `translateY(${(1 - i) * 1.1}em)` }}
        >
          {AREAS.map((x, n) => (
            <li
              key={x.name}
              className="font-serif transition-colors duration-700"
              style={{
                height: "1.1em",
                color: n === i ? "var(--ink)" : "var(--rule)",
              }}
            >
              {x.name}
            </li>
          ))}
        </ul>
      </div>
      <p key={a.text} className="swap mt-8 max-w-sm text-lg text-[var(--ink-dim)] sm:text-xl">
        {a.text}
      </p>
      <ul className="sr-only">
        {AREAS.map((x) => (
          <li key={x.name}>
            {x.name}: {x.text}
          </li>
        ))}
      </ul>
    </div>
  );
}
