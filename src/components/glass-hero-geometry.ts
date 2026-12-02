import * as THREE from "three";

export type Pt2 = [number, number];

export type CellDef = {
  id: string;
  indices: number[];
};

// Edge points: top .22, .515, .84; bottom .34, .865
// Inner junctions: J0 (.385,.72), J1 (.48,.62), J2 (.716,.49)
export const BASE_POINTS: Pt2[] = [
  [0, 0], // 0: TL
  [0.22, 0], // 1: tAB
  [0.515, 0], // 2: tBC
  [0.84, 0], // 3: tCE
  [1, 0], // 4: TR
  [1, 1], // 5: BR
  [0.865, 1], // 6: bDE
  [0.34, 1], // 7: bAD
  [0, 1], // 8: BL
  [0.385, 0.72], // 9: J0
  [0.48, 0.62], // 10: J1
  [0.716, 0.49], // 11: J2
];

// Which points can drift along X or Y (corners 0,4,5,8 stay pinned; edge points drift along their edge; junctions drift X & Y)
export const DRIFT_AXES: Array<[boolean, boolean]> = [
  [false, false], // 0 TL
  [true, false], // 1 tAB
  [true, false], // 2 tBC
  [true, false], // 3 tCE
  [false, false], // 4 TR
  [false, false], // 5 BR
  [true, false], // 6 bDE
  [true, false], // 7 bAD
  [false, false], // 8 BL
  [true, true], // 9 J0
  [true, true], // 10 J1
  [true, true], // 11 J2
];

export const CELLS: CellDef[] = [
  { id: "A", indices: [0, 1, 9, 7, 8] }, // Hero
  { id: "B", indices: [1, 2, 10, 9] },
  { id: "C", indices: [2, 3, 11, 10] },
  { id: "D", indices: [9, 10, 11, 6, 7] },
  { id: "E", indices: [3, 4, 5, 6, 11] },
];

export const SLIVER_FRACTIONS: Pt2[] = [
  [0.147, 0.243],
  [0.252, 0.169],
  [0.287, 0.277],
  [0.151, 0.258],
];

/**
 * Inward-offsets a clockwise-in-screen (or CCW-in-3D) 2D polygon by `amount`.
 * Works reliably for convex and mildly non-convex shard cells.
 */
export function insetPolygon(pts: Pt2[], amount: number): Pt2[] {
  const n = pts.length;
  if (n < 3 || amount <= 0) return pts;

  // Compute signed area in 2D (+Y up): >0 is CCW, <0 is CW
  let area = 0;
  for (let i = 0; i < n; i++) {
    const [x1, y1] = pts[i];
    const [x2, y2] = pts[(i + 1) % n];
    area += x1 * y2 - x2 * y1;
  }
  const sign = area >= 0 ? 1 : -1;

  // Build offset lines for each edge
  const lines: Array<{ p: Pt2; d: Pt2 }> = [];
  for (let i = 0; i < n; i++) {
    const [x1, y1] = pts[i];
    const [x2, y2] = pts[(i + 1) % n];
    const dx = x2 - x1;
    const dy = y2 - y1;
    const len = Math.hypot(dx, dy) || 1;
    // Inward normal for CCW (+Y up) is (-dy, dx) / len
    const nx = (-dy / len) * sign;
    const ny = (dx / len) * sign;
    lines.push({
      p: [x1 + nx * amount, y1 + ny * amount],
      d: [dx / len, dy / len],
    });
  }

  const out: Pt2[] = [];
  for (let i = 0; i < n; i++) {
    const l1 = lines[(i - 1 + n) % n];
    const l2 = lines[i];
    const det = l1.d[0] * l2.d[1] - l1.d[1] * l2.d[0];
    if (Math.abs(det) < 1e-5) {
      out.push(l2.p);
    } else {
      const rx = l2.p[0] - l1.p[0];
      const ry = l2.p[1] - l1.p[1];
      const t = (rx * l2.d[1] - ry * l2.d[0]) / det;
      out.push([l1.p[0] + t * l1.d[0], l1.p[1] + t * l1.d[1]]);
    }
  }
  return out;
}

export function makeRoundedShape(pts: Pt2[], radius: number): THREE.Shape {
  const shape = new THREE.Shape();
  const n = pts.length;
  if (n < 3) return shape;

  for (let i = 0; i < n; i++) {
    const prev = pts[(i - 1 + n) % n];
    const curr = pts[i];
    const next = pts[(i + 1) % n];

    const v1x = prev[0] - curr[0];
    const v1y = prev[1] - curr[1];
    const v2x = next[0] - curr[0];
    const v2y = next[1] - curr[1];

    const l1 = Math.hypot(v1x, v1y) || 1;
    const l2 = Math.hypot(v2x, v2y) || 1;
    const r = Math.min(radius, l1 * 0.42, l2 * 0.42);

    const p1x = curr[0] + (v1x / l1) * r;
    const p1y = curr[1] + (v1y / l1) * r;
    const p2x = curr[0] + (v2x / l2) * r;
    const p2y = curr[1] + (v2y / l2) * r;

    if (i === 0) {
      shape.moveTo(p1x, p1y);
    } else {
      shape.lineTo(p1x, p1y);
    }
    shape.quadraticCurveTo(curr[0], curr[1], p2x, p2y);
  }
  shape.closePath();
  return shape;
}

export function buildShardGeometry(
  pts: Pt2[],
  inset: number,
  radius: number,
  depth: number,
  bevel: number,
): THREE.ExtrudeGeometry {
  const insetPts = insetPolygon(pts, inset);
  const shape = makeRoundedShape(insetPts, radius);
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments: 3,
    curveSegments: 8,
  });
  // Center extrusion around z = 0 so top face is at +depth/2 + bevel
  geo.translate(0, 0, -depth / 2);
  return geo;
}

export function buildPrintGeometry(
  pts: Pt2[],
  inset: number,
  radius: number,
  panelW: number,
  panelH: number,
): THREE.ShapeGeometry {
  const insetPts = insetPolygon(pts, inset);
  const shape = makeRoundedShape(insetPts, radius);
  const geo = new THREE.ShapeGeometry(shape, 8);
  const pos = geo.attributes.position;
  const uvs = new Float32Array(pos.count * 2);
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    uvs[i * 2] = (x + panelW / 2) / panelW;
    uvs[i * 2 + 1] = (y + panelH / 2) / panelH;
  }
  geo.setAttribute("uv", new THREE.BufferAttribute(uvs, 2));
  return geo;
}

export function polygonCentroid(pts: Pt2[]): Pt2 {
  let x = 0;
  let y = 0;
  for (const p of pts) {
    x += p[0];
    y += p[1];
  }
  return [x / pts.length, y / pts.length];
}

/**
 * Computes a CSS `matrix3d(...)` homography mapping a rectangle (0,0)-(w,h)
 * onto 4 projected 2D screen points [TL, TR, BR, BL].
 */
export function computeHomographyMatrix3d(w: number, h: number, dst: Pt2[]): string {
  const src: Pt2[] = [
    [0, 0],
    [w, 0],
    [w, h],
    [0, h],
  ];

  // Solve 8x8 system Ah = b
  const A: number[][] = [];
  const b: number[] = [];
  for (let i = 0; i < 4; i++) {
    const [xs, ys] = src[i];
    const [xd, yd] = dst[i];
    A.push([xs, ys, 1, 0, 0, 0, -xs * xd, -ys * xd]);
    b.push(xd);
    A.push([0, 0, 0, xs, ys, 1, -xs * yd, -ys * yd]);
    b.push(yd);
  }

  const n = 8;
  for (let i = 0; i < n; i++) {
    let maxRow = i;
    for (let k = i + 1; k < n; k++) {
      if (Math.abs(A[k][i]) > Math.abs(A[maxRow][i])) maxRow = k;
    }
    [A[i], A[maxRow]] = [A[maxRow], A[i]];
    [b[i], b[maxRow]] = [b[maxRow], b[i]];

    const pivot = A[i][i] || 1e-12;
    for (let j = i; j < n; j++) A[i][j] /= pivot;
    b[i] /= pivot;

    for (let k = 0; k < n; k++) {
      if (k === i) continue;
      const factor = A[k][i];
      for (let j = i; j < n; j++) A[k][j] -= factor * A[i][j];
      b[k] -= factor * b[i];
    }
  }

  const [h0, h1, h2, h3, h4, h5, h6, h7] = b;
  // Column-major 4x4 CSS matrix3d
  const m = [h0, h3, 0, h6, h1, h4, 0, h7, 0, 0, 1, 0, h2, h5, 0, 1];
  return `matrix3d(${m.map((v) => v.toFixed(6)).join(",")})`;
}
