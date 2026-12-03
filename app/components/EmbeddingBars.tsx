// A person, as only our agents see them: a vector of numbers.
const BARS = Array.from({ length: 40 }, (_, i) => {
  const a = 0.25 + 0.7 * Math.abs(Math.sin(i * 1.7 + 0.5));
  const b = 0.2 + 0.75 * Math.abs(Math.cos(i * 2.3 + 1.1));
  return { a: +a.toFixed(2), b: +b.toFixed(2), d: +((i * 0.19) % 2.6).toFixed(2) };
});

export default function EmbeddingBars() {
  return (
    <div aria-hidden="true" className="flex h-20 items-end gap-[5px] sm:gap-[7px]">
      {BARS.map((b, i) => (
        <span
          key={i}
          className="ebar"
          style={{
            ["--h" as string]: b.a,
            ["--h2" as string]: b.b,
            ["--d" as string]: `${b.d}s`,
          }}
        />
      ))}
    </div>
  );
}
