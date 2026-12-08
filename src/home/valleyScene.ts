import * as THREE from 'three';

/* ─────────────────────────────────────────────────────────────
   A procedural but geographically faithful model of the upper
   Soča valley: the river, villages and apartments are placed
   from a map of Bovec → Čezsoča → Žaga → Trnovo ob Soči.
   Lighting (sun, cast shadows, ambient occlusion) is baked into
   vertex colours once, so the frame cost stays tiny on phones.
   ───────────────────────────────────────────────────────────── */

// Map pixel → world. 1 world unit ≈ 120 m.
const S = 0.16;
const MX = 676;
const MZ = 357;
const w = (px: number, py: number) => new THREE.Vector2((px - MX) * S, (py - MZ) * S);

// Soča: from Trenta (east) past Soča village, Čezsoča, the Žaga bend and down to Trnovo.
const RIVER_PX: [number, number][] = [
  [1520, 40], [1420, 80], [1310, 112], [1215, 150], [1130, 188], [1040, 228], [930, 258],
  [820, 276], [700, 290], [590, 297], [480, 298], [380, 305], [295, 323], [222, 352],
  [176, 392], [182, 440], [222, 488], [258, 538], [318, 574], [400, 601], [482, 621],
  [565, 645], [652, 676], [735, 716], [815, 778], [880, 850],
];
const KORITNICA_PX: [number, number][] = [[775, 280], [770, 215], [745, 150], [748, 80], [775, 0], [800, -90]];
const LEPENA_PX: [number, number][] = [[1065, 218], [1100, 300], [1135, 390], [1180, 480], [1230, 580]];

// Each apartment pin stands in the middle of its village (see VILLAGES).
// Soča village straddles the river; the Flajs pin sits on the north (road) bank.
const SOCA_VILLAGE_PX: [number, number] = [1185, 161];
const SOCA_PX: [number, number] = [1182, 147];
// Čezsoča sits on the south bank, across the Soča from Bovec.
const CEZSOCA_PX: [number, number] = [532, 330];
// Trnovo lies on the south-west bank, fields running down to the river.
const TRNOVO_PX: [number, number] = [566, 684];
export const APARTMENTS_PX: [number, number][] = [
  SOCA_PX, // Flajs, Soča village
  CEZSOCA_PX, // pr Fejtne, Čezsoča
  TRNOVO_PX, // Kuhala, Trnovo ob Soči
];

// `apt: true` = an apartment marker already names this village.
const VILLAGES: { name: string; px: [number, number]; n: number; r: number; apt?: boolean }[] = [
  { name: 'Bovec', px: [585, 172], n: 90, r: 4.2 },
  { name: 'Čezsoča', px: CEZSOCA_PX, n: 70, r: 3.3, apt: true },
  { name: 'Kal-Koritnica', px: [712, 172], n: 16, r: 1.6 },
  { name: 'Plužna', px: [382, 168], n: 16, r: 1.6 },
  { name: 'Soča', px: SOCA_VILLAGE_PX, n: 18, r: 2.6, apt: true },
  { name: 'Žaga', px: [150, 412], n: 22, r: 2 },
  { name: 'Srpenica', px: [262, 552], n: 18, r: 1.8 },
  { name: 'Trnovo ob Soči', px: TRNOVO_PX, n: 20, r: 1.9, apt: true },
  { name: 'Lepena', px: [1120, 405], n: 8, r: 1.4 },
];

export type Place = { label: string; px: [number, number]; kind: 'town' | 'village' | 'peak' | 'sight' };

export const PLACES: Place[] = [
  ...VILLAGES.filter((v) => !v.apt).map((v): Place => ({
    label: v.name,
    px: [v.px[0], v.px[1] - 10],
    kind: v.name === 'Bovec' ? 'town' : 'village',
  })),
  { label: 'Kanin · 2587 m', px: [60, 40], kind: 'peak' },
  { label: 'Slap Boka', px: [160, 262], kind: 'sight' },
];

/* ── noise ───────────────────────────────────────────────── */
function makeNoise(seed: number) {
  const perm = new Uint8Array(256);
  for (let i = 0; i < 256; i++) perm[i] = i;
  let s = seed;
  const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let i = 255; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [perm[i], perm[j]] = [perm[j], perm[i]];
  }
  const p = new Uint8Array(512);
  for (let i = 0; i < 512; i++) p[i] = perm[i & 255];
  const GX = [1, -1, 1, -1, 1, -1, 0, 0];
  const GY = [1, 1, -1, -1, 0, 0, 1, -1];
  const F2 = 0.5 * (Math.sqrt(3) - 1);
  const G2 = (3 - Math.sqrt(3)) / 6;
  return (x: number, y: number) => {
    const s2 = (x + y) * F2;
    const i = Math.floor(x + s2);
    const j = Math.floor(y + s2);
    const t = (i + j) * G2;
    const x0 = x - (i - t);
    const y0 = y - (j - t);
    const i1 = x0 > y0 ? 1 : 0;
    const j1 = 1 - i1;
    const x1 = x0 - i1 + G2;
    const y1 = y0 - j1 + G2;
    const x2 = x0 - 1 + 2 * G2;
    const y2 = y0 - 1 + 2 * G2;
    const ii = i & 255;
    const jj = j & 255;
    let n = 0;
    let t0 = 0.5 - x0 * x0 - y0 * y0;
    if (t0 > 0) { const g = p[ii + p[jj]] & 7; t0 *= t0; n += t0 * t0 * (GX[g] * x0 + GY[g] * y0); }
    let t1 = 0.5 - x1 * x1 - y1 * y1;
    if (t1 > 0) { const g = p[ii + i1 + p[jj + j1]] & 7; t1 *= t1; n += t1 * t1 * (GX[g] * x1 + GY[g] * y1); }
    let t2 = 0.5 - x2 * x2 - y2 * y2;
    if (t2 > 0) { const g = p[ii + 1 + p[jj + 1]] & 7; t2 *= t2; n += t2 * t2 * (GX[g] * x2 + GY[g] * y2); }
    return 70 * n;
  };
}
const nA = makeNoise(11);
const nB = makeNoise(29);
const nC = makeNoise(53);

function fbm(x: number, z: number, oct: number, n = nA) {
  let a = 0.5, f = 1, s = 0;
  for (let i = 0; i < oct; i++) { s += a * n(x * f, z * f); f *= 2.03; a *= 0.5; }
  return s;
}
function ridged(x: number, z: number, oct: number) {
  let a = 0.5, f = 1, s = 0, wgt = 1;
  for (let i = 0; i < oct; i++) {
    let v = 1 - Math.abs(nB(x * f, z * f));
    v *= v * wgt;
    wgt = Math.min(1, Math.max(0, v * 1.6));
    s += v * a;
    f *= 2.07;
    a *= 0.5;
  }
  return s;
}
const smooth = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

/* ── geometry helpers ────────────────────────────────────── */
type Seg = Float32Array; // ax, az, bx, bz per segment
function toSegs(pts: THREE.Vector2[]): Seg {
  const s = new Float32Array((pts.length - 1) * 4);
  for (let i = 0; i < pts.length - 1; i++) s.set([pts[i].x, pts[i].y, pts[i + 1].x, pts[i + 1].y], i * 4);
  return s;
}
function distSegs(x: number, z: number, s: Seg) {
  let best = 1e9;
  for (let i = 0; i < s.length; i += 4) {
    const ax = s[i], az = s[i + 1], bx = s[i + 2], bz = s[i + 3];
    const dx = bx - ax, dz = bz - az;
    const t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz)));
    const ex = ax + dx * t - x, ez = az + dz * t - z;
    const d = ex * ex + ez * ez;
    if (d < best) best = d;
  }
  return Math.sqrt(best);
}

const riverCurve = new THREE.CatmullRomCurve3(
  RIVER_PX.map(([x, y]) => { const v = w(x, y); return new THREE.Vector3(v.x, 0, v.y); }),
  false,
  'centripetal',
);
const RIVER_SEGS = toSegs(riverCurve.getSpacedPoints(140).map((p) => new THREE.Vector2(p.x, p.z)));
const TRIB_SEGS = [KORITNICA_PX, LEPENA_PX].map((pts) =>
  toSegs(
    new THREE.CatmullRomCurve3(pts.map(([x, y]) => { const v = w(x, y); return new THREE.Vector3(v.x, 0, v.y); }))
      .getSpacedPoints(30)
      .map((p) => new THREE.Vector2(p.x, p.z)),
  ),
);

const BASIN = w(560, 212);
const CEZ_FLAT = w(585, 338); // the Čezsoča terrace south of the river
const TRN_FLAT = w(566, 674); // Trnovo's fields between the village and the river
const KANIN = w(60, 40);

export type Sample = { h: number; dr: number };
export function terrainAt(x: number, z: number): Sample {
  const dr = distSegs(x, z, RIVER_SEGS);
  const dt = Math.min(distSegs(x, z, TRIB_SEGS[0]), distSegs(x, z, TRIB_SEGS[1]));
  const wob = fbm(x * 0.03 + 7, z * 0.03, 2) * 2.2;

  const fMain = 1 - Math.exp(-Math.max(0, dr - 3.4 - wob) / 10);
  const fTrib = 1 - Math.exp(-Math.max(0, dt - 1.2) / 6.5);
  let f = Math.min(fMain, 0.12 + 0.88 * fTrib);

  const ex = (x - BASIN.x) / 42;
  const ez = (z - BASIN.y) / 15.5;
  const basin = 1 - smooth(0.55, 1.25, ex * ex + ez * ez + fbm(x * 0.05, z * 0.05, 2, nC) * 0.35);
  f *= 1 - 0.93 * basin;
  const cx = (x - CEZ_FLAT.x) / 19;
  const cz = (z - CEZ_FLAT.y) / 6.5;
  f *= 1 - 0.9 * (1 - smooth(0.5, 1.3, cx * cx + cz * cz + fbm(x * 0.06 + 4, z * 0.06, 2, nC) * 0.3));
  const tx = (x - TRN_FLAT.x) / 14;
  const tz = (z - TRN_FLAT.y) / 7;
  f *= 1 - 0.85 * (1 - smooth(0.5, 1.3, tx * tx + tz * tz + fbm(x * 0.07, z * 0.07 + 2, 2, nC) * 0.3));

  const kd = (x - KANIN.x) ** 2 + (z - KANIN.y) ** 2;
  const relief = 17 + 6 * fbm(x * 0.011 + 3, z * 0.011, 2) + 15 * Math.exp(-kd / (2 * 36 * 36)) + 3 * smooth(-10, -40, z);
  const r = ridged(x * 0.021, z * 0.021, 5);
  let h = relief * f * (0.42 + 0.8 * r) + fbm(x * 0.14, z * 0.14, 4) * 1.1 * f;
  h += fbm(x * 0.06, z * 0.06, 2, nC) * 0.12 * (1 - f);
  if (dr < 1.7) h -= ((1.7 - dr) / 1.7) * 0.55;
  return { h, dr };
}

/* ── colours (linear) ────────────────────────────────────── */
const col = (hex: string) => new THREE.Color(hex);
const C = {
  gravel: col('#dcd6c8'),
  meadow: col('#7f9452'),
  meadow2: col('#99a35f'),
  field: col('#b0ac72'),
  hedge: col('#4d6238'),
  forest: col('#2c432e'),
  forest2: col('#3e5333'),
  autumn: col('#7d6236'),
  alpine: col('#8d8961'),
  rock: col('#a29d91'),
  rock2: col('#7b776e'),
  snow: col('#f4f5f3'),
};
const hash = (a: number, b: number) => {
  const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453;
  return s - Math.floor(s);
};

export const SUN = new THREE.Vector3(-0.62, 0.5, 0.6).normalize();
const AMB = new THREE.Color(0.46, 0.5, 0.57);
const SUNC = new THREE.Color(1.12, 1.0, 0.84);

export type Valley = {
  group: THREE.Group;
  river: THREE.Mesh;
  riverTex: THREE.Texture;
  detail: THREE.Texture;
  clouds: THREE.Sprite[];
  heightAt: (x: number, z: number) => number;
  world: (px: number, py: number) => THREE.Vector3;
  peakNear: (px: number, py: number, radius: number) => THREE.Vector3;
};

export function buildValley(isMobile: boolean): Valley {
  const group = new THREE.Group();

  /* terrain grid */
  const W = 300, D = 230, CX = 8, CZ = 14;
  const nx = isMobile ? 180 : 360;
  const nz = Math.round((nx * D) / W);
  const x0 = CX - W / 2, z0 = CZ - D / 2, dx = W / nx, dz = D / nz;
  const geo = new THREE.PlaneGeometry(W, D, nx, nz);
  geo.rotateX(-Math.PI / 2);
  geo.translate(CX, 0, CZ);
  const pos = geo.attributes.position as THREE.BufferAttribute;
  const count = pos.count;
  const H = new Float32Array(count);
  const DR = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    const s = terrainAt(pos.getX(i), pos.getZ(i));
    H[i] = s.h;
    DR[i] = s.dr;
    pos.setY(i, s.h);
  }
  geo.computeVertexNormals();
  const nrm = geo.attributes.normal as THREE.BufferAttribute;

  const sampleH = (x: number, z: number) => {
    const gx = Math.min(nx - 1.001, Math.max(0, (x - x0) / dx));
    const gz = Math.min(nz - 1.001, Math.max(0, (z - z0) / dz));
    const ix = Math.floor(gx), iz = Math.floor(gz);
    const fx = gx - ix, fz = gz - iz;
    const r = nx + 1;
    const a = H[iz * r + ix], b = H[iz * r + ix + 1], c = H[(iz + 1) * r + ix], d = H[(iz + 1) * r + ix + 1];
    return (a * (1 - fx) + b * fx) * (1 - fz) + (c * (1 - fx) + d * fx) * fz;
  };

  /* bake: shadows from the low sun + ambient occlusion */
  const hl = Math.hypot(SUN.x, SUN.z);
  const stx = SUN.x / hl, stz = SUN.z / hl, rise = SUN.y / hl;
  const LIGHT = new Float32Array(count);
  const colors = new Float32Array(count * 3);
  const c = new THREE.Color();
  const tmp = new THREE.Color();
  for (let i = 0; i < count; i++) {
    const x = pos.getX(i), z = pos.getZ(i), h = H[i];
    let occ = -1e9;
    for (let t = 0.9; t < 70; t += 0.9 + t * 0.04) {
      const d = sampleH(x + stx * t, z + stz * t) - (h + rise * t);
      if (d > occ) occ = d;
      if (occ > 1.5) break;
    }
    const shadow = 1 - smooth(-0.4, 1.1, occ);
    let avg = 0;
    for (let k = 0; k < 8; k++) {
      const a = (k / 8) * Math.PI * 2;
      avg += sampleH(x + Math.cos(a) * 4, z + Math.sin(a) * 4);
    }
    const ao = Math.min(1.04, Math.max(0.68, 1 - (avg / 8 - h) * 0.04));

    const ny = nrm.getY(i);
    const lam = Math.max(0, nrm.getX(i) * SUN.x + ny * SUN.y + nrm.getZ(i) * SUN.z);
    LIGHT[i] = shadow * lam;

    // albedo
    const slope = 1 - ny;
    const dr = DR[i];
    const vary = fbm(x * 0.12, z * 0.12, 2, nC);
    const treeline = 17 + vary * 4;
    const snowline = 24.5 + fbm(x * 0.07, z * 0.07, 3) * 4;
    if (h < 1.1) {
      // long field strips, softly blended
      const fx = x / 5.5 + vary * 0.6, fz = z / 1.9 + vary * 0.4;
      const cell = hash(Math.floor(fx), Math.floor(fz));
      c.copy(C.meadow).lerp(cell < 0.45 ? C.meadow2 : cell < 0.8 ? C.field : C.hedge, 0.35 + cell * 0.35);
      const edge = Math.min(Math.abs(fz - Math.round(fz)), Math.abs(fx - Math.round(fx)) * 3);
      c.lerp(C.hedge, (1 - smooth(0, 0.12, edge)) * 0.35);
      c.lerp(C.forest2, smooth(0.6, 1.1, h));
    } else if (h < treeline) {
      const mix = fbm(x * 0.05 + 9, z * 0.05, 3);
      c.copy(C.forest).lerp(C.forest2, smooth(-0.2, 0.3, mix));
      if (mix > 0.3) c.lerp(C.autumn, smooth(0.3, 0.6, mix) * 0.35);
      c.lerp(C.alpine, smooth(treeline - 2.5, treeline, h));
    } else {
      c.copy(C.alpine).lerp(C.rock, smooth(treeline, treeline + 5, h));
    }
    c.lerp(vary > 0 ? C.rock : C.rock2, smooth(0.5, 0.8, slope) * smooth(1.5, 8, h));
    const snow = smooth(snowline - 1.5, snowline + 1.5, h) * (1 - smooth(0.5, 0.72, slope));
    c.lerp(C.snow, snow);
    c.lerp(C.gravel, smooth(1.95, 1.2, dr));

    // light
    const sky = 0.62 + 0.38 * ny;
    tmp.copy(AMB).multiplyScalar(sky * ao).add(new THREE.Color().copy(SUNC).multiplyScalar(lam * shadow));
    c.multiply(tmp);
    colors[i * 3] = c.r; colors[i * 3 + 1] = c.g; colors[i * 3 + 2] = c.b;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geo.deleteAttribute('normal');
  const detail = makeDetailTexture();
  detail.repeat.set(W / 3, D / 3);
  const terrain = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ vertexColors: true, map: detail }));
  group.add(terrain);

  const nearest = (x: number, z: number) => {
    const ix = Math.round(Math.min(nx, Math.max(0, (x - x0) / dx)));
    const iz = Math.round(Math.min(nz, Math.max(0, (z - z0) / dz)));
    return iz * (nx + 1) + ix;
  };
  const lightAt = (x: number, z: number) => LIGHT[nearest(x, z)];

  /* river */
  const N = isMobile ? 500 : 900;
  const rv: number[] = [], ruv: number[] = [], rc: number[] = [], ri: number[] = [];
  const len = riverCurve.getLength();
  for (let k = 0; k <= N; k++) {
    const u = k / N;
    const p = riverCurve.getPointAt(u);
    const t = riverCurve.getTangentAt(u);
    const nx2 = -t.z, nz2 = t.x;
    const hw = 0.62 + nA(u * 40, 3) * 0.18;
    const y = sampleH(p.x, p.z) + 0.34;
    rv.push(p.x + nx2 * hw, y, p.z + nz2 * hw, p.x - nx2 * hw, y, p.z - nz2 * hw);
    ruv.push(0, (u * len) / 5, 1, (u * len) / 5);
    const l = 0.55 + 0.45 * Math.min(1, lightAt(p.x, p.z) * 1.6);
    rc.push(l, l, l, l, l, l);
    if (k < N) { const a = k * 2; ri.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
  }
  const rgeo = new THREE.BufferGeometry();
  rgeo.setAttribute('position', new THREE.Float32BufferAttribute(rv, 3));
  rgeo.setAttribute('uv', new THREE.Float32BufferAttribute(ruv, 2));
  rgeo.setAttribute('color', new THREE.Float32BufferAttribute(rc, 3));
  rgeo.setIndex(ri);
  const riverTex = makeWaterTexture();
  const river = new THREE.Mesh(
    rgeo,
    new THREE.MeshBasicMaterial({ color: '#4fc9b8', map: riverTex, vertexColors: true, side: THREE.DoubleSide }),
  );
  group.add(river);

  /* forest: tiny instanced spruces, shaded by the baked light */
  const treeGeo = new THREE.ConeGeometry(0.13, 0.5, 5);
  treeGeo.translate(0, 0.24, 0);
  shadeGeometry(treeGeo, 0.5, 1.15);
  const maxTrees = isMobile ? 9000 : 24000;
  const trees = new THREE.InstancedMesh(treeGeo, new THREE.MeshBasicMaterial({ vertexColors: true }), maxTrees);
  const m = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const sc = new THREE.Vector3();
  const v3 = new THREE.Vector3();
  const tc = new THREE.Color();
  let placed = 0;
  for (let guard = 0; placed < maxTrees && guard < maxTrees * 12; guard++) {
    const x = x0 + Math.random() * W;
    const z = z0 + Math.random() * D;
    const i = nearest(x, z);
    const h = sampleH(x, z);
    const treeline = 17 + fbm(x * 0.12, z * 0.12, 2, nC) * 4;
    if (h < 0.9 || h > treeline - 1 || DR[i] < 3) continue;
    if (fbm(x * 0.09 + 4, z * 0.09, 2) < -0.18) continue; // clearings
    const s = 0.7 + Math.random() * 0.7;
    sc.set(s, s * (0.85 + Math.random() * 0.4), s);
    m.compose(v3.set(x, h - 0.05, z), q, sc);
    trees.setMatrixAt(placed, m);
    const l = 0.32 + 0.68 * Math.min(1, LIGHT[i] * 1.5);
    tc.copy(Math.random() < 0.8 ? C.forest : C.forest2).multiplyScalar(l * (0.9 + Math.random() * 0.25) * 1.25);
    trees.setColorAt(placed, tc);
    placed++;
  }
  trees.count = placed;
  group.add(trees);

  /* villages: white walls, dark roofs */
  const wallGeo = new THREE.BoxGeometry(0.34, 0.24, 0.26);
  wallGeo.translate(0, 0.12, 0);
  shadeGeometry(wallGeo, 0.62, 1.12);
  const roofGeo = new THREE.ConeGeometry(0.27, 0.2, 4);
  roofGeo.rotateY(Math.PI / 4);
  roofGeo.scale(1.25, 1, 0.98);
  roofGeo.translate(0, 0.34, 0);
  shadeGeometry(roofGeo, 0.55, 1.1);
  const houseTotal = VILLAGES.reduce((a, v) => a + v.n, 0);
  const walls = new THREE.InstancedMesh(wallGeo, new THREE.MeshBasicMaterial({ vertexColors: true }), houseTotal);
  const roofs = new THREE.InstancedMesh(roofGeo, new THREE.MeshBasicMaterial({ vertexColors: true }), houseTotal);
  const WALL = col('#f1ece2');
  const ROOFS = [col('#7a4a35'), col('#5d5753'), col('#8b4b33'), col('#4f4a47')];
  let hi = 0;
  for (const v of VILLAGES) {
    const c0 = w(v.px[0], v.px[1]);
    for (let k = 0, g = 0; k < v.n && g < v.n * 20; g++) {
      const a = Math.random() * Math.PI * 2;
      const r = (v.apt && v.name !== 'Soča' ? 0.45 : 0) + Math.sqrt(Math.random()) * v.r;
      const x = c0.x + Math.cos(a) * r;
      const z = c0.y + Math.sin(a) * r;
      const i = nearest(x, z);
      if (DR[i] < 1.6) continue;
      const h = sampleH(x, z);
      if (Math.abs(sampleH(x + 0.4, z) - h) > 0.35) continue;
      q.setFromAxisAngle(v3.set(0, 1, 0), Math.random() * Math.PI);
      const s = 0.8 + Math.random() * 0.5;
      m.compose(v3.set(x, h - 0.02, z), q, sc.set(s, s, s));
      walls.setMatrixAt(hi, m);
      roofs.setMatrixAt(hi, m);
      const l = 0.55 + 0.45 * Math.min(1, LIGHT[i] * 1.6);
      walls.setColorAt(hi, tc.copy(WALL).multiplyScalar(l));
      roofs.setColorAt(hi, tc.copy(ROOFS[(Math.random() * ROOFS.length) | 0]).multiplyScalar(l * 1.1));
      hi++;
      k++;
    }
  }
  walls.count = roofs.count = hi;
  group.add(walls, roofs);

  /* clouds caught on the peaks */
  const cloudTex = makeCloudTexture();
  const clouds: THREE.Sprite[] = [];
  const cloudN = isMobile ? 10 : 18;
  for (let k = 0, g = 0; k < cloudN && g < 400; g++) {
    const x = x0 + 20 + Math.random() * (W - 40);
    const z = z0 + 10 + Math.random() * (D - 60);
    const h = sampleH(x, z);
    if (h < 18) continue;
    const mat = new THREE.SpriteMaterial({ map: cloudTex, transparent: true, depthWrite: false, opacity: 0.5 + Math.random() * 0.3, color: '#ffffff' });
    const sp = new THREE.Sprite(mat);
    const sw = 18 + Math.random() * 22;
    sp.scale.set(sw, sw * 0.32, 1);
    sp.position.set(x, h + 3 + Math.random() * 6, z);
    sp.userData.speed = 0.25 + Math.random() * 0.35;
    clouds.push(sp);
    group.add(sp);
    k++;
  }

  const world = (px: number, py: number) => {
    const v = w(px, py);
    return new THREE.Vector3(v.x, sampleH(v.x, v.y), v.y);
  };
  const peakNear = (px: number, py: number, radius: number) => {
    const v = w(px, py);
    const best = new THREE.Vector3(v.x, sampleH(v.x, v.y), v.y);
    for (let gx = -radius; gx <= radius; gx += 1.5)
      for (let gz = -radius; gz <= radius; gz += 1.5) {
        const h = sampleH(v.x + gx, v.y + gz);
        if (h > best.y) best.set(v.x + gx, h, v.y + gz);
      }
    return best;
  };

  return { group, river, riverTex, detail, clouds, heightAt: sampleH, world, peakNear };
}

/** Bake a simple sun-facing gradient into a small mesh's vertex colours. */
function shadeGeometry(g: THREE.BufferGeometry, lo: number, hiV: number) {
  g.computeVertexNormals();
  const n = g.attributes.normal as THREE.BufferAttribute;
  const out = new Float32Array(n.count * 3);
  for (let i = 0; i < n.count; i++) {
    const d = Math.max(0, n.getX(i) * SUN.x + n.getY(i) * SUN.y + n.getZ(i) * SUN.z);
    const v = lo + (hiV - lo) * d;
    out[i * 3] = out[i * 3 + 1] = out[i * 3 + 2] = v;
  }
  g.setAttribute('color', new THREE.BufferAttribute(out, 3));
}

function makeWaterTexture() {
  const cv = document.createElement('canvas');
  cv.width = 64;
  cv.height = 256;
  const g = cv.getContext('2d')!;
  g.fillStyle = 'rgb(205,215,215)';
  g.fillRect(0, 0, 64, 256);
  for (let i = 0; i < 70; i++) {
    const x = 6 + Math.random() * 52;
    const y = Math.random() * 256;
    const l = 10 + Math.random() * 40;
    g.strokeStyle = `rgba(255,255,255,${0.25 + Math.random() * 0.45})`;
    g.lineWidth = 0.8 + Math.random() * 1.6;
    g.beginPath();
    g.moveTo(x, y);
    g.bezierCurveTo(x + 3, y + l * 0.3, x - 3, y + l * 0.6, x, y + l);
    g.stroke();
  }
  // brighter, shallower edges
  const edge = g.createLinearGradient(0, 0, 64, 0);
  edge.addColorStop(0, 'rgba(255,255,255,.55)');
  edge.addColorStop(0.22, 'rgba(255,255,255,0)');
  edge.addColorStop(0.78, 'rgba(255,255,255,0)');
  edge.addColorStop(1, 'rgba(255,255,255,.55)');
  g.fillStyle = edge;
  g.fillRect(0, 0, 64, 256);
  const t = new THREE.CanvasTexture(cv);
  t.wrapS = THREE.ClampToEdgeWrapping;
  t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function makeCloudTexture() {
  const cv = document.createElement('canvas');
  cv.width = 256;
  cv.height = 96;
  const g = cv.getContext('2d')!;
  for (let i = 0; i < 26; i++) {
    const x = 40 + Math.random() * 176;
    const y = 40 + Math.random() * 24;
    const r = 16 + Math.random() * 26;
    const grd = g.createRadialGradient(x, y, 0, x, y, r);
    grd.addColorStop(0, 'rgba(255,255,255,.55)');
    grd.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = grd;
    g.beginPath();
    g.arc(x, y, r, 0, Math.PI * 2);
    g.fill();
  }
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

/** Fine canopy / rock grain so close-ups never look smeared. */
function makeDetailTexture() {
  const N = 256;
  const cv = document.createElement('canvas');
  cv.width = cv.height = N;
  const g = cv.getContext('2d')!;
  g.fillStyle = 'rgb(236,236,236)';
  g.fillRect(0, 0, N, N);
  for (let i = 0; i < 2600; i++) {
    const x = Math.random() * N;
    const y = Math.random() * N;
    const r = 0.8 + Math.random() * 2.6;
    const v = 170 + Math.random() * 70;
    g.fillStyle = `rgba(${v},${v},${v},${0.35 + Math.random() * 0.4})`;
    for (const ox of [-N, 0, N]) for (const oy of [-N, 0, N]) {
      g.beginPath();
      g.arc(x + ox, y + oy, r, 0, Math.PI * 2);
      g.fill();
    }
  }
  for (let i = 0; i < 900; i++) {
    g.fillStyle = `rgba(255,255,255,${Math.random() * 0.35})`;
    g.fillRect(Math.random() * N, Math.random() * N, 1.5, 1.5);
  }
  const t = new THREE.CanvasTexture(cv);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = 8;
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
