// Several streams of data flow into one evolving model of a person.
const STREAMS = [
  { label: "Body", y: 50 },
  { label: "Mind", y: 135 },
  { label: "Money", y: 220 },
  { label: "Work", y: 305 },
  { label: "Habits", y: 390 },
];

const pathFor = (y: number) => `M130 ${y} C 290 ${y}, 300 220, 415 220`;

export default function StreamsGraph() {
  return (
    <svg
      viewBox="0 0 640 440"
      role="img"
      aria-label="Streams of body, mind, money, work and habit data flowing into a single model of a person"
      className="h-auto w-full"
    >
      {STREAMS.map((s, i) => (
        <g key={s.label}>
          <path
            d={pathFor(s.y)}
            pathLength={1}
            className="g-line draw"
            style={{ ["--d" as string]: `${i * 0.18}s` }}
          />
          <circle cx={130} cy={s.y} r={6} className="g-fill" />
          <text x={112} y={s.y + 5} textAnchor="end" className="g-label">
            {s.label}
          </text>
          <circle r={2.8} className="g-fill flow">
            <animateMotion
              dur="3.6s"
              begin={`${-i * 0.72}s`}
              repeatCount="indefinite"
              path={pathFor(s.y)}
            />
            <animate
              attributeName="opacity"
              values="0;1;1;0"
              keyTimes="0;0.12;0.85;1"
              dur="3.6s"
              begin={`${-i * 0.72}s`}
              repeatCount="indefinite"
            />
          </circle>
        </g>
      ))}

      <text x={470} y={134} textAnchor="middle" className="g-label">
        Your model
      </text>
      <circle cx={470} cy={220} r={62} className="ring" style={{ ["--d" as string]: "0.8s" }} />
      <circle cx={470} cy={220} r={42} className="ring" style={{ ["--d" as string]: "0.4s" }} />
      <circle cx={470} cy={220} r={22} className="g-fill core" />

      <g className="insight">
        <rect x={350} y={312} width={240} height={38} rx={19} className="g-pill" />
        <text x={470} y={336} textAnchor="middle" className="g-label g-bright">
          Short sleep → impulse spending
        </text>
      </g>
    </svg>
  );
}
