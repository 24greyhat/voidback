// Listen, change, test, repeat: the loop we run with our beta testers.
const RING = "M200 50 a80 80 0 1 1 0 160 a80 80 0 1 1 0 -160";

export default function FeedbackLoop() {
  return (
    <svg
      viewBox="0 0 400 260"
      role="img"
      aria-label="A loop: listen to testers, change the product, test it, then repeat"
      className="mx-auto h-auto w-full max-w-md"
    >
      <path d={RING} pathLength={1} className="g-line draw" />
      <text x={200} y={32} textAnchor="middle" className="g-label g-bright">Listen</text>
      <text x={300} y={136} textAnchor="start" className="g-label g-bright">Change</text>
      <text x={200} y={246} textAnchor="middle" className="g-label g-bright">Test</text>
      <text x={100} y={136} textAnchor="end" className="g-label g-bright">Repeat</text>
      <circle r={5} className="g-fill flow">
        <animateMotion dur="8s" repeatCount="indefinite" path={RING} />
      </circle>
    </svg>
  );
}
