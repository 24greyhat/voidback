// An anonymous social graph: every person is a dot, clustered with
// like-minded people. Lessons from people like "you" travel to you.
function mulberry(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

type Node = { x: number; y: number; c: number; t: number; d: number };

const CENTERS: [number, number][] = [
  [165, 120],
  [480, 105],
  [150, 305],
  [490, 300],
];

const rand = mulberry(11);
const nodes: Node[] = [];
CENTERS.forEach(([cx, cy], c) => {
  const count = c === 0 ? 11 : 10;
  for (let i = 0; i < count; i++) {
    if (c === 0 && i === 0) {
      nodes.push({ x: cx, y: cy, c, t: 4, d: 0 }); // "you"
      continue;
    }
    const a = rand() * Math.PI * 2;
    const r = 28 + Math.sqrt(rand()) * 52;
    nodes.push({
      x: +(cx + Math.cos(a) * r).toFixed(1),
      y: +(cy + Math.sin(a) * r).toFixed(1),
      c,
      t: 3 + rand() * 3,
      d: rand() * 4,
    });
  }
});

const you = nodes[0];
const mates = nodes.slice(1).filter((n) => n.c === 0);
const dist = (a: Node, b: Node) => Math.hypot(a.x - b.x, a.y - b.y);

// each non-"you" node links to its two nearest cluster mates
const edgeKeys = new Set<string>();
const edges: [Node, Node][] = [];
nodes.forEach((n, i) => {
  if (i === 0) return;
  nodes
    .map((m, j) => ({ m, j }))
    .filter(({ m, j }) => j !== 0 && j !== i && m.c === n.c)
    .sort((a, b) => dist(n, a.m) - dist(n, b.m))
    .slice(0, 2)
    .forEach(({ m, j }) => {
      const k = i < j ? `${i}-${j}` : `${j}-${i}`;
      if (!edgeKeys.has(k)) {
        edgeKeys.add(k);
        edges.push([n, m]);
      }
    });
});

const byCluster = (c: number) => nodes.filter((n) => n.c === c && n !== you);
const cross: [Node, Node][] = [
  [byCluster(0)[3], byCluster(1)[2]],
  [byCluster(1)[6], byCluster(3)[1]],
  [byCluster(0)[8], byCluster(2)[4]],
  [byCluster(2)[7], byCluster(3)[5]],
];

const senders = [...mates].sort((a, b) => dist(b, you) - dist(a, you)).slice(0, 3);

export default function PeopleGraph() {
  return (
    <svg
      viewBox="0 0 640 420"
      role="img"
      aria-label="A network of anonymous people grouped into clusters of like-minded people, with lessons from similar people flowing to one person"
      className="h-auto w-full"
    >
      {CENTERS.map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r={92} className="hull" />
      ))}

      {cross.map(([a, b], i) => (
        <line key={i} x1={a.x} y1={a.y} x2={b.x} y2={b.y} className="g-line g-dim" strokeDasharray="2 6" />
      ))}
      {edges.map(([a, b], i) => (
        <line key={i} x1={a.x} y1={a.y} x2={b.x} y2={b.y} className="g-line g-dim" />
      ))}
      {mates.map((m, i) => (
        <line
          key={i}
          x1={you.x}
          y1={you.y}
          x2={m.x}
          y2={m.y}
          className="g-line mate"
          style={{ ["--d" as string]: `${(i * 0.37) % 4}s` }}
        />
      ))}

      {nodes.slice(1).map((n, i) => (
        <circle
          key={i}
          cx={n.x}
          cy={n.y}
          r={3.4}
          className="g-fill node"
          style={{ ["--t" as string]: `${n.t}s`, ["--d" as string]: `${n.d}s` }}
        />
      ))}

      {senders.map((s, i) => {
        const path = `M${s.x} ${s.y} L${you.x} ${you.y}`;
        return (
          <circle key={i} r={3} className="g-fill flow">
            <animateMotion dur="3.3s" begin={`${-i * 1.1}s`} repeatCount="indefinite" path={path} />
            <animate
              attributeName="opacity"
              values="0;1;1;0"
              keyTimes="0;0.15;0.85;1"
              dur="3.3s"
              begin={`${-i * 1.1}s`}
              repeatCount="indefinite"
            />
          </circle>
        );
      })}

      <circle cx={you.x} cy={you.y} r={7} className="you-ring" />
      <circle cx={you.x} cy={you.y} r={7} className="g-fill" />
      <text x={you.x} y={you.y - 18} textAnchor="middle" className="g-label g-bright">
        you
      </text>
    </svg>
  );
}
