import {svg} from "htl";

// The six posts on the stage: [x, y, height].
const posts = [
  {x: 0, y: 0, height: 1},
  {x: 1, y: 0, height: 5},
  {x: 2, y: 0, height: 1},
  {x: 0, y: 1, height: 2},
  {x: 1, y: 1, height: 4},
  {x: 2, y: 1, height: 8}
];

const summit = [2, 1];

export async function climbPost() {
  // Plot coordinates: x ∈ [0, 2] → [100, 300]; y ∈ [0, 1] → [360, 200].
  const X = x => 100 + x * 100;
  const Y = y => 360 - y * 160;
  const r = 16;

  // The blue route: (0,0) → (0,1) → (1,1) → (2,1), heights 1, 2, 4, 8.
  const route = [[0, 0], [0, 1], [1, 1], [2, 1]];
  // The orange route: (2,0) → (2,1), heights 1, 8.
  const shortcut = [[2, 0], [2, 1]];

  const line = points => points.map(([x, y]) => `${X(x)},${Y(y)}`).join(" ");

  // The height-5 post is a dead end: mark it off to the side of both routes.
  const dx = X(1) + 26, dy = Y(0) + 26, s = 8;

  return svg`<svg viewBox="0 0 400 440" width=${400} height=${440} style="max-width: 100%; height: auto; height: intrinsic;">
    <polyline fill="none" stroke="#1f77b4" stroke-width="2.5" points=${line(route)}></polyline>
    <polyline fill="none" stroke="#ff7f0e" stroke-width="2.5" points=${line(shortcut)}></polyline>
    <g fill="white" stroke="#333" stroke-width="1.5">
      ${posts.map(d => svg`<circle cx=${X(d.x)} cy=${Y(d.y)} r=${r}></circle>`)}
    </g>
    <g fill="#333" font-family="sans-serif" font-size="13" text-anchor="middle">
      ${posts.map(d => svg`<text x=${X(d.x)} y=${Y(d.y) + 30}>${d.height}</text>`)}
    </g>
    <circle cx=${X(summit[0])} cy=${Y(summit[1])} r="5" fill="#333"></circle>
    <g stroke="#d62728" stroke-width="2.5">
      <line x1=${dx - s} y1=${dy - s} x2=${dx + s} y2=${dy + s}></line>
      <line x1=${dx - s} y1=${dy + s} x2=${dx + s} y2=${dy - s}></line>
    </g>
  </svg>`;
}
