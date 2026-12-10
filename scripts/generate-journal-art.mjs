// Generates the original Journal cover and figure artwork.
//
//   node scripts/generate-journal-art.mjs
//
// The artwork is drawn as vector shapes (no text, so it never depends on
// installed fonts) in the Pebble Media palette, then rasterised to JPEG so it
// also works as an Open Graph image. `sharp` ships with Next.js, so this adds
// no dependency. Output: public/assets/journal/*.jpg (1800 x 1200, 3:2).
//
// Composition rule: the subject sits in the centre, because the same image is
// cropped to 16:10, 4:3, 1:1 and 4:5 by the cards that show it.

import { mkdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const OUT = path.resolve("public/assets/journal");
const W = 1800;
const H = 1200;

const C = {
  orange: "#fd6732",
  orangeDeep: "#e55a2b",
  cream: "#f5f1e8",
  warm: "#ede7cf",
  deep: "#e3dcc6",
  black: "#111111",
  ink: "#191919",
  white: "#ffffff",
  stone: "#a6a6a0",
};

const svg = (body, bg) => `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs>
    <filter id="grain" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="7" result="n"/>
      <feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.55 0"/>
    </filter>
  </defs>
  <rect width="${W}" height="${H}" fill="${bg}"/>
  ${body}
  <rect width="${W}" height="${H}" filter="url(#grain)" opacity="0.07"/>
</svg>`;

const rr = (x, y, w, h, r, fill, extra = "") =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" ${extra}/>`;
const circle = (x, y, r, fill, extra = "") =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" ${extra}/>`;
const stroke = (d, color, width, extra = "") =>
  `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;

/** Soft background pebbles that extend the picture beyond the safe centre. */
const pebbles = (a, b) => `
  <ellipse cx="170" cy="1010" rx="330" ry="250" fill="${a}" transform="rotate(-18 170 1010)"/>
  <ellipse cx="1660" cy="190" rx="300" ry="210" fill="${a}" transform="rotate(14 1660 190)"/>
  <ellipse cx="1560" cy="1060" rx="190" ry="130" fill="${b}" transform="rotate(-8 1560 1060)"/>
  <ellipse cx="250" cy="150" rx="150" ry="100" fill="${b}" transform="rotate(10 250 150)"/>`;

// ---------------------------------------------------------------------------
// 1. Creative testing: a contact sheet of ad concepts, one chosen.
// ---------------------------------------------------------------------------
function coverTesting() {
  const base = 836;
  const frame = (x, w, h, fill, inner) =>
    `<g>${rr(x, base - h, w, h, 18, fill)}${inner}</g>`;
  const nw = 170;
  const nh = 302;
  const hw = 232;
  const hh = 412;
  const gap = 26;
  const xs = [];
  let x = (W - (4 * nw + hw + 4 * gap)) / 2;
  const widths = [nw, nw, hw, nw, nw];
  for (const w of widths) {
    xs.push(x);
    x += w + gap;
  }
  const top = (i, h) => base - h;

  const f1 = frame(
    xs[0], nw, nh, C.black,
    `${circle(xs[0] + nw / 2, top(0, nh) + 150, 46, C.cream)}
     ${rr(xs[0] + 30, top(0, nh) + 236, nw - 60, 12, 6, C.orange)}
     ${rr(xs[0] + 50, top(0, nh) + 262, nw - 100, 8, 4, C.stone)}`,
  );
  const f2 = frame(
    xs[1], nw, nh, C.cream,
    `<path d="M ${xs[1]} ${top(1, nh) + 190} a ${nw / 2} ${nw / 2} 0 0 1 ${nw} 0 v ${nh - 190} h ${-nw} z" fill="${C.orange}" transform="translate(0 0)"/>
     ${rr(xs[1] + 28, top(1, nh) + 40, nw - 56, 12, 6, C.black)}
     ${rr(xs[1] + 28, top(1, nh) + 66, nw - 100, 12, 6, C.black)}
     ${circle(xs[1] + nw / 2, top(1, nh) + 215, 22, C.cream)}`,
  );
  const hx = xs[2];
  const ht = top(2, hh);
  const f3 = `<g>
    ${rr(hx, ht, hw, hh, 22, C.orange)}
    <g>
      ${rr(hx + 22, ht + 22, 44, 7, 3.5, C.cream)}
      ${rr(hx + 72, ht + 22, 44, 7, 3.5, C.black, 'opacity="0.35"')}
      ${rr(hx + 122, ht + 22, 44, 7, 3.5, C.black, 'opacity="0.35"')}
      ${rr(hx + 172, ht + 22, 38, 7, 3.5, C.black, 'opacity="0.35"')}
    </g>
    ${circle(hx + hw / 2, ht + 128, 44, C.cream)}
    <path d="M ${hx + hw / 2 - 12} ${ht + 106} l 34 22 l -34 22 z" fill="${C.black}"/>
    ${rr(hx + hw / 2 - 40, ht + 214, 80, 140, 40, C.black)}
    ${rr(hx + hw / 2 - 40, ht + 214, 80, 40, 20, C.cream, 'opacity="0.9"')}
    ${rr(hx + 46, ht + hh - 36, hw - 92, 10, 5, C.cream)}
  </g>`;
  const f4 = frame(
    xs[3], nw, nh, C.black,
    `<path d="M ${xs[3] + 36} ${top(3, nh) + 210} L ${xs[3] + nw / 2} ${top(3, nh) + 70} L ${xs[3] + nw - 36} ${top(3, nh) + 210} z" fill="${C.orange}"/>
     ${rr(xs[3] + 30, top(3, nh) + 232, nw - 60, 10, 5, C.cream)}
     ${rr(xs[3] + 30, top(3, nh) + 256, nw - 90, 10, 5, C.stone)}`,
  );
  let dots = "";
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 3; c++) {
      const fill = r === 1 && c === 2 ? C.orange : C.black;
      dots += circle(xs[4] + 42 + c * 43, top(4, nh) + 62 + r * 44, 11, fill);
    }
  }
  const f5 = frame(xs[4], nw, nh, C.white, `${dots}${rr(xs[4] + 30, top(4, nh) + 250, nw - 60, 10, 5, C.black, 'opacity="0.8"')}`);

  const mark = (cx, cy) =>
    stroke(`M ${cx - 12} ${cy - 12} L ${cx + 12} ${cy + 12} M ${cx + 12} ${cy - 12} L ${cx - 12} ${cy + 12}`, C.stone, 6);
  const marks = [0, 1, 3, 4]
    .map((i) => mark(xs[i] + widths[i] / 2, top(i, nh) - 40))
    .join("");
  const check = stroke(
    `M ${hx + hw / 2 - 26} ${ht - 52} l 20 22 l 40 -48`,
    C.orangeDeep,
    10,
  );
  // Hand-drawn ring around the opening seconds of the chosen frame.
  const ring = stroke(
    `M ${hx - 14} ${ht + 70} C ${hx - 24} ${ht - 22}, ${hx + hw * 0.5} ${ht - 30}, ${hx + hw + 18} ${ht + 40} C ${hx + hw + 30} ${ht + 120}, ${hx + 60} ${ht + 168}, ${hx - 6} ${ht + 100}`,
    C.black,
    5,
    'stroke-dasharray="2 0"',
  );
  const underline = stroke(
    `M ${xs[0]} ${base + 56} C ${xs[0] + 300} ${base + 70}, ${xs[3] + 100} ${base + 44}, ${xs[4] + nw} ${base + 58}`,
    C.black,
    5,
  );
  const timeline = [0, 1, 2, 3, 4]
    .map((i) => circle(xs[i] + widths[i] / 2, base + 112, i === 2 ? 14 : 8, i === 2 ? C.orange : C.black, i === 2 ? "" : 'opacity="0.55"'))
    .join("");
  const arrow = stroke(
    `M ${xs[0] + 20} ${base + 150} C ${xs[0] + 300} ${base + 200}, ${hx - 60} ${base + 180}, ${hx + 20} ${base + 128}`,
    C.black,
    5,
  ) + stroke(`M ${hx - 6} ${base + 118} l 28 8 l -14 -28`, C.black, 5);

  return svg(
    `${pebbles(C.deep, C.cream)}${marks}${check}${f1}${f2}${f3}${f4}${f5}${ring}${underline}${timeline}${arrow}`,
    C.warm,
  );
}

// ---------------------------------------------------------------------------
// 2. UGC: a creator, a phone and the conversation around it.
// ---------------------------------------------------------------------------
function coverUgc() {
  const cx = 900;
  const cy = 600;
  const bubble = (x, y, w, h, fill, bars, tailLeft = true) => {
    const tail = tailLeft
      ? `M ${x + 40} ${y + h - 2} l -26 40 l 64 -40 z`
      : `M ${x + w - 40} ${y + h - 2} l 26 40 l -64 -40 z`;
    return `${rr(x, y, w, h, 34, fill)}<path d="${tail}" fill="${fill}"/>
      ${bars
        .map((b, i) => rr(x + 34, y + 30 + i * 28, b, 12, 6, fill === C.black ? C.cream : C.black, `opacity="${fill === C.black ? 0.9 : 0.75}"`))
        .join("")}`;
  };
  const heart = (x, y, s, fill) =>
    `<path transform="translate(${x} ${y}) scale(${s})" d="M0 -14 C -6 -32 -38 -26 -30 2 C -26 18 -6 28 0 40 C 6 28 26 18 30 2 C 38 -26 6 -32 0 -14 Z" fill="${fill}"/>`;
  const spark = (x, y, s, fill) =>
    `<path transform="translate(${x} ${y}) scale(${s})" d="M0 -30 C 4 -10 10 -4 30 0 C 10 4 4 10 0 30 C -4 10 -10 4 -30 0 C -10 -4 -4 -10 0 -30 Z" fill="${fill}"/>`;

  const phone = `<g transform="rotate(-5 ${cx} ${cy})">
    ${rr(cx - 160, cy - 300, 320, 600, 52, C.black)}
    ${rr(cx - 140, cy - 280, 280, 560, 38, C.cream)}
    ${rr(cx - 36, cy - 268, 72, 14, 7, C.black)}
    ${circle(cx - 100, cy - 224, 9, C.orange)}
    ${rr(cx - 82, cy - 231, 54, 12, 6, C.black, 'opacity="0.6"')}
    ${circle(cx, cy - 70, 58, C.black)}
    <path d="M ${cx - 130} ${cy + 280} C ${cx - 126} ${cy + 60}, ${cx - 70} ${cy + 0}, ${cx} ${cy + 0} C ${cx + 70} ${cy + 0}, ${cx + 126} ${cy + 60}, ${cx + 130} ${cy + 280} Z" fill="${C.black}"/>
    ${rr(cx + 20, cy + 70, 74, 140, 37, C.orange)}
    ${rr(cx + 20, cy + 70, 74, 44, 22, C.cream, 'opacity="0.85"')}
    ${rr(cx - 100, cy + 232, 200, 14, 7, C.cream, 'opacity="0.9"')}
  </g>`;

  return svg(
    `${pebbles(C.orangeDeep, "#ff7d4d")}
    ${stroke(`M ${cx - 330} ${cy} a 330 330 0 1 0 660 0 a 330 330 0 1 0 -660 0`, C.cream, 44, 'opacity="0.95"')}
    ${phone}
    ${bubble(470, 372, 290, 118, C.white, [150, 190, 110])}
    ${bubble(1080, 668, 300, 118, C.black, [190, 140, 170], false)}
    ${heart(1236, 428, 1.15, C.cream)}
    ${heart(618, 744, 0.8, C.black)}
    ${spark(1300, 300, 1.2, C.cream)}
    ${spark(520, 640, 0.8, C.cream)}
    ${spark(1190, 880, 0.7, C.black)}
    ${stroke(`M 790 440 C 830 420, 850 440, 842 478`, C.cream, 6)}`,
    C.orange,
  );
}

// ---------------------------------------------------------------------------
// 3. Performance marketing: the path from impression to a real result.
// ---------------------------------------------------------------------------
function coverMeasure() {
  const cx = 900;
  const bars = [
    { y: 392, w: 780, fill: C.cream },
    { y: 482, w: 570, fill: C.orange },
    { y: 572, w: 390, fill: C.warm },
    { y: 662, w: 250, fill: C.orange },
    { y: 752, w: 130, fill: C.white },
  ];
  const bh = 66;
  const funnel = bars.map((b) => rr(cx - b.w / 2, b.y, b.w, bh, 33, b.fill)).join("");
  const guides =
    stroke(`M ${cx - 390} ${bars[0].y + bh / 2} L ${cx - 65} ${bars[4].y + bh / 2}`, C.stone, 3, 'stroke-dasharray="4 14"') +
    stroke(`M ${cx + 390} ${bars[0].y + bh / 2} L ${cx + 65} ${bars[4].y + bh / 2}`, C.stone, 3, 'stroke-dasharray="4 14"');
  const cursor = (x, y, s, fill) =>
    `<path transform="translate(${x} ${y}) scale(${s})" d="M0 0 L 0 62 L 17 47 L 29 74 L 42 68 L 30 42 L 54 42 Z" fill="${fill}"/>`;
  const ripple = (x, y, r) =>
    `${circle(x, y, r, "none", `stroke="${C.orange}" stroke-width="4" opacity="0.8"`)}${circle(x, y, r * 1.7, "none", `stroke="${C.orange}" stroke-width="3" opacity="0.4"`)}`;
  const cursors = [
    [560, 250, 1.1, C.cream],
    [740, 190, 0.9, C.orange],
    [930, 232, 1.2, C.cream],
    [1120, 186, 0.9, C.cream],
    [1280, 262, 1.05, C.orange],
  ]
    .map(([x, y, s, f]) => cursor(x, y, s, f))
    .join("");
  const ripples = ripple(930, 232, 30) + ripple(740, 190, 22);
  const lens = `${circle(cx, bars[4].y + bh / 2, 128, "none", `stroke="${C.cream}" stroke-width="14"`)}
    ${stroke(`M ${cx + 92} ${bars[4].y + bh / 2 + 92} L ${cx + 190} ${bars[4].y + bh / 2 + 190}`, C.cream, 22)}
    ${stroke(`M ${cx - 30} ${bars[4].y + bh / 2 + 2} l 20 22 l 40 -46`, C.black, 11)}`;
  return svg(
    `${pebbles("#1c1c1c", "#262626")}${guides}${funnel}${cursors}${ripples}${lens}`,
    C.black,
  );
}

// ---------------------------------------------------------------------------
// Inline figures
// ---------------------------------------------------------------------------
function figureConcepts() {
  const phone = (cx, inner) => `<g>
    ${rr(cx - 125, 230, 250, 450, 30, C.white, `stroke="${C.black}" stroke-width="6"`)}
    ${inner}
  </g>`;
  const a = phone(
    450,
    `${rr(450 - 125 + 6, 236, 238, 190, 24, C.black)}
     ${stroke(`M 380 300 l 50 50 M 430 300 l -50 50`, C.orange, 12)}
     ${rr(450 - 125 + 6, 426, 238, 248, 24, C.orange)}
     ${rr(400, 500, 100, 100, 50, C.cream)}`,
  );
  const b = phone(
    900,
    `${circle(900, 400, 54, C.orange)}
     ${rr(870, 470, 60, 150, 30, C.black)}
     ${stroke(`M 800 640 L 1000 640`, C.black, 6)}
     ${stroke(`M 820 470 c 20 -30 40 -30 60 0 M 920 470 c 20 -30 40 -30 60 0`, C.stone, 6)}`,
  );
  const c = phone(
    1350,
    `${rr(1350 - 125 + 6, 236, 238, 440, 24, C.warm)}
     ${circle(1350, 420, 70, C.orange)}
     <path d="M ${1350 - 119} 560 Q ${1350 - 40} 500 1350 560 T ${1350 + 119} 540 V 676 H ${1350 - 119} Z" fill="${C.black}"/>
     ${rr(1310, 590, 80, 12, 6, C.cream)}`,
  );
  const hook = (x, fill) => rr(x - 28, 760, 56, 56, 12, fill);
  const bracket = (cx) =>
    stroke(`M ${cx - 66} 740 v -10 h 132 v 10`, C.black, 5) + stroke(`M ${cx} 730 v -12`, C.black, 5);
  const links = [450, 900, 1350]
    .map((cx) => `${bracket(cx)}${hook(cx - 40, C.orange)}${hook(cx + 40, C.black)}`)
    .join("");
  const bar = stroke(`M 300 910 H 1500`, C.black, 5, 'stroke-dasharray="2 14"');
  const same =
    rr(750, 960, 300, 14, 7, C.black, 'opacity="0.8"') + rr(790, 990, 220, 10, 5, C.stone);
  return svg(`${pebbles(C.warm, C.deep)}${a}${b}${c}${links}${bar}${same}`, C.cream);
}

function figureAnatomy() {
  const x0 = 220;
  const y0 = 640;
  const hgt = 190;
  const segs = [
    { w: 170, fill: C.orange },
    { w: 270, fill: C.black },
    { w: 410, fill: C.white },
    { w: 330, fill: C.deep },
    { w: 180, fill: C.orange },
  ];
  let x = x0;
  const parts = [];
  const centers = [];
  segs.forEach((s) => {
    parts.push(
      rr(x, y0, s.w, hgt, 18, s.fill, s.fill === C.white ? `stroke="${C.black}" stroke-width="5"` : ""),
    );
    centers.push(x + s.w / 2);
    x += s.w + 10;
  });
  const [c1, c2, c3, c4, c5] = centers;
  const icons = `
    ${rr(c1 - 7, y0 + 50, 14, 56, 7, C.black)}${circle(c1, y0 + 130, 9, C.black)}
    ${stroke(`M ${c2 - 70} ${y0 + 100} c 20 -40 40 40 60 0 s 40 -40 60 0`, C.cream, 7)}
    ${rr(c3 - 110, y0 + 52, 70, 90, 35, C.black)}${rr(c3 - 20, y0 + 70, 130, 12, 6, C.black, 'opacity="0.7"')}${rr(c3 - 20, y0 + 100, 90, 12, 6, C.black, 'opacity="0.45"')}
    ${stroke(`M ${c4 - 36} ${y0 + 98} l 22 24 l 50 -56`, C.black, 11)}
    ${stroke(`M ${c5 - 34} ${y0 + 95} H ${c5 + 30} M ${c5 + 8} ${y0 + 68} l 28 27 l -28 27`, C.black, 9)}`;
  const dots = centers
    .map((c, i) =>
      Array.from({ length: i + 1 }, (_, k) =>
        circle(c - (i * 14) / 2 + k * 14, y0 + hgt + 56, 5, C.black, 'opacity="0.7"'),
      ).join(""),
    )
    .join("");
  // Attention curve: steep at the start, flattening as the video goes on.
  const curve = stroke(
    `M ${x0 + 10} 330 C ${x0 + 160} 330, ${x0 + 200} 470, ${x0 + 330} 500 S ${x0 + 700} 450, ${x0 + 900} 480 S ${x0 + 1200} 520, ${x0 + 1370} 500`,
    C.orange,
    9,
  );
  const baseline = stroke(`M ${x0} 560 H ${x0 + 1380}`, C.stone, 3, 'stroke-dasharray="4 12"');
  const marker =
    stroke(`M ${x0 + 175} 300 V 620`, C.black, 4, 'stroke-dasharray="3 10"') +
    circle(x0 + 175, 300, 11, C.black);
  return svg(
    `${pebbles(C.deep, C.cream)}${baseline}${curve}${marker}${parts.join("")}${icons}${dots}`,
    C.warm,
  );
}

function figureCampaigns() {
  const base = 900;
  const bar = (x, h, fill) => rr(x, base - h, 150, h, 14, fill);
  const circ = (cx) => circle(cx, base + 56, 20, C.black);
  const sq = (cx) => rr(cx - 20, base + 36, 40, 40, 8, C.black);
  const clicks =
    bar(370, 460, C.black) + bar(590, 184, C.black) + circ(445) + sq(665);
  const buys =
    bar(1000, 368, C.orange) + bar(1220, 460, C.orange) + circ(1075) + sq(1295);
  const cursor = `<path transform="translate(574 190) scale(1.4)" d="M0 0 L 0 62 L 17 47 L 29 74 L 42 68 L 30 42 L 54 42 Z" fill="${C.black}"/>`;
  const bag = `${circle(1245, 250, 64, C.orange)}${stroke(`M 1215 252 l 22 24 l 44 -50`, C.cream, 11)}`;
  const base1 = stroke(`M 300 ${base} H 900`, C.black, 5) + stroke(`M 960 ${base} H 1560`, C.black, 5);
  const divider = stroke(`M 930 250 V 980`, C.stone, 3, 'stroke-dasharray="4 14"');
  return svg(`${pebbles(C.warm, C.deep)}${divider}${base1}${clicks}${buys}${cursor}${bag}`, C.cream);
}

const jobs = {
  "creative-testing.jpg": coverTesting,
  "ugc-that-converts.jpg": coverUgc,
  "beyond-clicks.jpg": coverMeasure,
  "creative-testing-figure.jpg": figureConcepts,
  "ugc-anatomy-figure.jpg": figureAnatomy,
  "beyond-clicks-figure.jpg": figureCampaigns,
};

await mkdir(OUT, { recursive: true });
for (const [name, build] of Object.entries(jobs)) {
  const source = build();
  await sharp(Buffer.from(source)).jpeg({ quality: 88, mozjpeg: true }).toFile(path.join(OUT, name));
  console.log("wrote", name);
}
