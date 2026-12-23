// 3D jigsaw: four pieces that drift apart and click back together.
// Edges are [top, right, bottom, left]: 1 = tab, -1 = hole, 0 = flat
const pieces = [
  { name: "12+ Skills", edges: [0, 1, -1, 0], x: -1, y: -1 },
  { name: "9+ Projects", edges: [0, 0, 1, -1], x: 1, y: -1 },
  { name: "MERN", edges: [1, 1, 0, 0], x: -1, y: 1 },
  { name: "SEO", edges: [-1, 0, 0, -1], x: 1, y: 1 },
];

function shape(edges) {
  const corners = [[0, 0], [100, 0], [100, 100], [0, 100]];
  let d = "M0 0";
  edges.forEach((s, i) => {
    const [ax, ay] = corners[i];
    const [bx, by] = corners[(i + 1) % 4];
    const dx = (bx - ax) / 100, dy = (by - ay) / 100;
    // t = distance along the edge, h = how far the knob sticks out
    const p = (t, h = 0) => `${ax + dx * t + dy * h * s} ${ay + dy * t - dx * h * s}`;
    if (s) d += `L${p(38)}C${p(46)} ${p(28, 22)} ${p(50, 22)}C${p(72, 22)} ${p(54)} ${p(62)}`;
    d += `L${bx} ${by}`;
  });
  return d + "Z";
}

const layers = [8, 7, 6, 5, 4, 3, 2, 1, 0]; // stacked copies give the thickness

export default function Puzzle() {
  return (
    <div className="puzzle" role="img" aria-label={`3D puzzle: ${pieces.map((p) => p.name).join(", ")}`}>
      <div className="board" aria-hidden="true">
        {pieces.map((p, i) => (
          <div className="piece" key={p.name} style={{ "--x": p.x, "--y": p.y, "--col": ["#dd6b2a","#0d7074","#dc9a3a","#8a8052"][i] }}>
            {layers.map((z) => (
              <svg key={z} viewBox="-25 -25 150 150" className={z ? "depth" : "top"} style={{ transform: `translateZ(${-3 * z}px)` }}>
                <path d={shape(p.edges)} />
                {z === 0 && <text x="50" y="56">{p.name}</text>}
              </svg>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
