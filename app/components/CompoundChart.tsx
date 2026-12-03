// Illustrative: a model fed by one stream plateaus; one fed by many
// streams keeps compounding. No real data is plotted.
const MANY =
  "M60 270 C 100 268, 160 256, 200 248 S 300 215, 340 190 S 430 135, 470 110 S 560 62, 600 45";
const ONE = "M60 270 C 200 266, 400 252, 600 240";

const MARKERS = [
  { x: 200, y: 248, label: "Body" },
  { x: 340, y: 190, label: "+ Mind" },
  { x: 470, y: 110, label: "+ Money" },
];

export default function CompoundChart() {
  return (
    <svg
      viewBox="0 0 640 340"
      role="img"
      aria-label="Illustrative chart: a model built on many data streams keeps getting more accurate, while one built on a single stream plateaus"
      className="h-auto w-full"
    >
      {[110, 190, 270].map((y) => (
        <line key={y} x1={60} x2={610} y1={y} y2={y} className="g-line g-dim" />
      ))}
      <line x1={60} x2={60} y1={20} y2={300} className="g-line" />
      <line x1={60} x2={610} y1={300} y2={300} className="g-line" />
      <text x={60} y={326} className="g-label">
        Time and streams of data
      </text>
      <text x={72} y={22} className="g-label">
        Accuracy of the model
      </text>

      <path d={ONE} pathLength={1} className="g-line draw" style={{ strokeOpacity: 0.4 }} />
      <text x={600} y={262} textAnchor="end" className="g-label">
        One stream
      </text>

      <path d={MANY} pathLength={1} className="g-curve draw" style={{ ["--d" as string]: "0.3s" }} />

      {MARKERS.map((m, i) => (
        <g key={m.label} className="pop" style={{ ["--d" as string]: `${0.9 + i * 0.6}s` }}>
          <circle cx={m.x} cy={m.y} r={5} className="g-fill" />
          <text x={m.x - 10} y={m.y - 14} textAnchor="end" className="g-label g-bright">
            {m.label}
          </text>
        </g>
      ))}

      <circle cx={600} cy={45} r={6} className="g-fill" />
      <circle cx={600} cy={45} r={6} className="you-ring" />
      <text x={590} y={28} textAnchor="end" className="g-label g-bright">
        Many streams, compounding
      </text>
    </svg>
  );
}
