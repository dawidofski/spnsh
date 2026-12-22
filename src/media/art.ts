/** Original flat drawings on a 96×96 grid. Keys match art-names.ts; alt text is only used where it cannot give an answer away. */
const I = '#1f2a44', T = '#0f8b8d', M = '#f2a51e', R = '#d9534a', P = '#7a3b69', S = '#bfe0ea', W = '#ffffff', B = '#a86b3c', G = '#5a9e4b', K = '#f0c29a', D = '#d8dee8';
const r = (x: number, y: number, w: number, h: number, f: string, rx = 3, e = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f}" ${e}/>`;
const c = (x: number, y: number, q: number, f: string, e = '') => `<circle cx="${x}" cy="${y}" r="${q}" fill="${f}" ${e}/>`;
const o = (x: number, y: number, a: number, b: number, f: string, e = '') => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${e}/>`;
const p = (d: string, f: string, e = '') => `<path d="${d}" fill="${f}" ${e}/>`;
const l = (d: string, s = I, w = 4, e = '') => `<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${e}/>`;
const face = (x: number, y: number, q: number, skin = K) => c(x, y, q, skin) + c(x - q * 0.36, y - 1, 2, I) + c(x + q * 0.36, y - 1, 2, I) + l(`M${x - q * 0.35} ${y + q * 0.4}q${q * 0.35} ${q * 0.35} ${q * 0.7} 0`, I, 2.4);
const body = (x: number, y: number, w: number, h: number, f: string) => p(`M${x - w / 2} ${y + h}v-${h * 0.55}q0-${h * 0.45} ${w / 2}-${h * 0.45}t${w / 2} ${h * 0.45}v${h * 0.55}z`, f);
const dots = (list: [number, number][]) => list.map(([x, y]) => c(x, y, 8, T)).join('');
const cup = (liquid: string) => p('M22 40h42v22q0 14-14 14H36q-14 0-14-14z', W, `stroke="${I}" stroke-width="3"`) + o(43, 41, 20, 5, liquid) + l('M65 46q13-1 12 9t-14 9', I, 4) + o(43, 82, 29, 4, D);
const steam = l('M34 30q-4-6 0-11t0-9M50 30q-4-6 0-11t0-9', '#8fa3b8', 3);
const rays = [0, 45, 90, 135, 180, 225, 270, 315].map((a) => `<path d="M48 14v-9" stroke="${M}" stroke-width="5" stroke-linecap="round" transform="rotate(${a} 48 48)"/>`).join('');
const DRAW: Record<string, string> = {
  sol: c(48, 48, 22, M) + rays,
  luna: p('M60 12a38 38 0 1 0 20 56A34 34 0 0 1 60 12z', M) + c(74, 26, 2.5, S) + c(84, 44, 2, S) + c(68, 48, 2, S),
  casa: p('M12 46 48 16l36 30z', R) + r(20, 44, 56, 38, W, 2, `stroke="${I}" stroke-width="3"`) + r(42, 58, 14, 24, B) + r(26, 52, 11, 11, S) + r(61, 52, 11, 11, S),
  mesa: r(10, 36, 76, 9, B) + r(17, 45, 7, 38, B) + r(72, 45, 7, 38, B),
  perro: p('M22 50h44l6-14 14 4-4 14-8 4v24h-8V66H34v16h-8z', B) + p('M70 32q-9 1-8 15l8-4z', '#6e4322') + c(77, 40, 2, I) + c(85, 46, 3, I) + l('M22 52Q10 46 13 32', B, 6),
  gato: p('M30 84q-8-34 14-38h8q22 4 14 38z', '#7c8799') + c(48, 36, 18, '#7c8799') + p('M31 30l-1-19 15 9zM65 30l1-19-15 9z', '#7c8799') + c(41, 35, 2.6, I) + c(55, 35, 2.6, I) + p('M45 41h6l-3 4z', R) + l('M34 42l-13-2M34 46l-12 4M62 42l13-2M62 46l12 4', I, 2) + l('M66 80q18-2 14-20', '#7c8799', 6),
  nino: body(48, 54, 38, 32, T) + face(48, 38, 19) + p('M29 36q0-22 19-22t19 22q-6-9-14-9-14 0-24 9z', I),
  nina: body(48, 54, 38, 32, R) + p('M24 60q-2-46 24-46t24 46h-9V36H33v24z', '#6e4322') + face(48, 38, 17) + p('M31 34q2-15 17-15t17 15q-16-2-20-8-4 6-14 8z', '#6e4322'),
  queso: p('M10 58 66 24q20 8 20 34z', '#f7c948') + r(10, 58, 76, 22, M, 2) + c(28, 69, 5, '#d98c0f') + c(52, 66, 4, '#d98c0f') + c(70, 72, 6, '#d98c0f') + c(60, 46, 5, '#e0a81f'),
  jugo: p('M28 26h40l-5 58H33z', W, `stroke="${I}" stroke-width="3"`) + p('M31 40h34l-4 42H35z', '#f58a2c') + l('M54 38 62 10', T, 5) + c(70, 28, 13, '#f58a2c', `stroke="${W}" stroke-width="3"`) + l('M70 18v20M60 28h20', W, 2),
  llave: `<circle cx="30" cy="48" r="15" fill="none" stroke="${M}" stroke-width="9"/>` + r(44, 43, 42, 9, M) + r(68, 50, 7, 14, M) + r(79, 50, 7, 10, M),
  hotel: r(22, 20, 52, 64, P) + r(28, 8, 40, 15, W, 3, `stroke="${I}" stroke-width="2.5"`) + `<text x="48" y="19" font-size="10.5" font-weight="700" text-anchor="middle" font-family="sans-serif" fill="${I}">HOTEL</text>` + [30, 43, 56].flatMap((y) => [30, 44, 58].map((x) => r(x, y, 8, 8, '#fbe3a6', 1))).join('') + r(41, 69, 14, 15, S, 2),
  telefono: r(30, 8, 36, 80, I, 8) + r(34, 17, 28, 56, S, 2) + c(48, 80, 3.5, W) + r(43, 11.5, 10, 2.5, D, 1),
  libro: p('M10 24q20-8 38 4 18-12 38-4v52q-20-8-38 4-18-12-38-4z', W, `stroke="${T}" stroke-width="5" stroke-linejoin="round"`) + l('M48 28v50', T, 3) + l('M19 36q11-3 21 2M19 48q11-3 21 2M77 36q-11-3-21 2M77 48q-11-3-21 2', '#8fa3b8', 3),
  silla: r(28, 10, 8, 74, B) + r(28, 16, 34, 7, B) + r(28, 28, 34, 7, B) + r(54, 10, 8, 40, B) + r(26, 48, 44, 9, '#8a5530') + r(62, 56, 8, 28, B),
  ventana: r(16, 12, 64, 70, B, 4) + r(23, 19, 22, 25, S, 1) + r(51, 19, 22, 25, S, 1) + r(23, 50, 22, 25, S, 1) + r(51, 50, 22, 25, S, 1) + r(11, 80, 74, 7, '#8a5530'),
  flor: l('M48 50v38', G, 5) + p('M48 76q-18 0-20-14 17-2 20 14zM48 82q16-2 18-14-16 0-18 14z', G) + [0, 60, 120, 180, 240, 300].map((a) => `<ellipse cx="48" cy="17" rx="9" ry="13" fill="${R}" transform="rotate(${a} 48 34)"/>`).join('') + c(48, 34, 9, M),
  arbol: r(42, 54, 12, 32, B) + c(48, 28, 20, G) + c(30, 42, 16, G) + c(66, 42, 16, G) + c(48, 46, 14, G),
  manzana: p('M48 34q-10-10-23-3-14 10-6 34 8 22 21 20 8-2 16 0 13 2 21-20 8-24-6-34-13-7-23 3z', R) + l('M48 34q0-12 6-19', '#6e4322', 4) + p('M54 22q8-12 21-8-6 12-21 8z', G) + o(30, 48, 4, 8, '#f0938c'),
  ciudad: r(8, 40, 20, 44, P) + r(30, 18, 20, 66, T) + r(52, 32, 18, 52, I) + r(72, 48, 16, 36, M) + [[13, 48], [13, 60], [20, 48], [20, 60], [35, 26], [42, 26], [35, 38], [42, 38], [35, 50], [42, 50], [57, 40], [57, 52], [64, 40], [64, 52], [77, 56], [77, 66]].map(([x, y]) => r(x, y, 4, 6, '#fff3cf', 0)).join('') + r(4, 83, 88, 4, '#8fa3b8', 2),
  medica: body(48, 52, 46, 36, W) + p('M25 88V70q0-18 23-18t23 18v18z', W, `stroke="${I}" stroke-width="3"`) + p('M28 40q-2-28 20-28t20 28v10h-6V34H34v16h-6z', '#3a2a22') + face(48, 34, 15, '#c98d62') + l('M38 54v11q0 8 8 8M58 54v9', T, 3.5) + c(58, 67, 4, T) + r(33, 76, 11, 4, R, 1) + r(36.5, 72.5, 4, 11, R, 1),
  bano: p('M12 50h72q0 26-20 28H32Q12 76 12 50z', W, `stroke="${I}" stroke-width="3.5"`) + r(26, 77, 6, 9, I) + r(64, 77, 6, 9, I) + l('M22 49V22q0-9 9-9t9 9', '#8fa3b8', 5) + c(46, 34, 4, S) + c(54, 25, 5, S) + c(62, 38, 6, S) + c(50, 43, 4, S),
  n1: dots([[48, 48]]), n2: dots([[34, 48], [62, 48]]), n3: dots([[48, 32], [34, 58], [62, 58]]),
  n5: dots([[30, 30], [66, 30], [48, 48], [30, 66], [66, 66]]), n10: dots([[16, 38], [32, 38], [48, 38], [64, 38], [80, 38], [16, 58], [32, 58], [48, 58], [64, 58], [80, 58]]),
  cafe: cup('#5b3a21') + steam,
  te: cup('#c98a35') + l('M54 42q10 6 8 16', I, 1.8) + r(56, 57, 12, 13, G, 2) + l('M34 30q-4-6 0-11t0-9', '#8fa3b8', 3),
  agua: p('M26 18h44l-6 66H32z', W, `stroke="${I}" stroke-width="3"`) + p('M29.5 36q9-5 18 0t19 0l-4.500 46H33.500z', '#6fb9d6') + c(42, 54, 3, W) + c(54, 64, 2.500, W),
  leche: p('M30 34 40 18h20l8 16v52H30z', W, `stroke="${I}" stroke-width="3" stroke-linejoin="round"`) + r(38, 10, 24, 9, S, 2, `stroke="${I}" stroke-width="3"`) + r(30, 48, 38, 20, S, 0) + p('M49 50q-7 9 0 14 7-5 0-14z', W),
  pan: p('M12 58q-4-26 22-28 34-6 48 8 10 14-2 28-8 10-34 10-30 0-34-18z', '#d99a4e') + l('M32 36q6 8 2 18M48 34q6 8 2 20M64 36q6 8 2 18', '#f6d9a8', 5),
  cuenta: p('M26 8h44v78l-7-5-7.500 5-7.500-5-7.500 5-7.500-5-7 5z', W, `stroke="${I}" stroke-width="3" stroke-linejoin="round"`) + l('M34 22h16M34 33h16M34 44h16', '#8fa3b8', 3) + l('M58 22h4M58 33h4M58 44h4', I, 3) + l('M34 56h28', I, 2.500) + `<text x="48" y="73" font-size="14" font-weight="700" text-anchor="middle" font-family="sans-serif" fill="${T}">$ 12</text>`,
  musica: l('M34 70V24l38-8v44', P, 6) + p('M34 24l38-8v11l-38 8z', P) + o(26, 71, 11, 8, P) + o(64, 61, 11, 8, P),
  familia: body(24, 50, 28, 34, T) + body(72, 50, 28, 34, P) + body(48, 64, 22, 20, M) + p('M13 34q0-16 11-16t11 16q-10-7-22 0z', I) + face(24, 36, 11) + p('M60 48q-2-32 12-32t12 32h-5V34H65v14z', '#6e4322') + face(72, 36, 10.500) + face(48, 58, 9),
  mujer: body(48, 54, 44, 34, P) + p('M24 62q-4-52 24-52t24 52h-9V34H33v28z', I) + face(48, 36, 17, '#d9a07a') + p('M31 34q3-16 17-16t17 16q-12-1-22-8-4 6-12 8z', I),
  hombre: body(48, 54, 46, 34, T) + p('M30 36q0-24 18-24t18 24q-8-8-18-8t-18 8z', '#6e4322') + face(48, 37, 17) + p('M32 40q2 20 16 20t16-20q-3 9-9 8-7-3-14 0-6 1-9-8z', '#6e4322') + l('M42 49q6 4 12 0', W, 2),
  abuela: body(48, 56, 46, 32, '#5f7fa8') + c(48, 14, 9, D) + p('M28 42q-3-28 20-28t20 28q-6-12-20-12t-20 12z', D) + face(48, 40, 17) + `<circle cx="41" cy="39" r="6" fill="none" stroke="${I}" stroke-width="2"/><circle cx="55" cy="39" r="6" fill="none" stroke="${I}" stroke-width="2"/>` + l('M36 64q12 9 24 0', W, 3),
  cama: r(8, 26, 8, 56, B) + r(80, 44, 8, 38, B) + r(12, 56, 72, 18, T, 4) + r(18, 45, 24, 13, W, 5, `stroke="${I}" stroke-width="2"`) + p('M44 48h36v12H40z', S),
  bailar: c(34, 18, 9, K) + p('M25 17q0-11 10-10 9 1 8 9-9-3-18 1z', I) + l('M34 28v26M34 34l20-6M34 36 18 46M34 54 24 82M34 54l12 26', T, 7) + c(66, 22, 9, '#d9a07a') + p('M57 22q-1-13 10-12 11 2 9 20-6-10-19-8z', '#6e4322') + p('M66 32 54 66h30z', R) + l('M62 36 52 28M68 36l16-10M62 66v17M74 66l5 16', '#d9a07a', 5),
  avion: `<g transform="rotate(-20 48 48)">${p('M8 48q0-8 12-8h56q12 2 12 8t-12 8H20Q8 56 8 48z', W, `stroke="${I}" stroke-width="3"`) + p('M40 52h18L44 82h-9z', T) + p('M40 44h16L46 20h-8z', T) + p('M12 42 8 24h9l11 17z', R) + [48, 57, 66].map((x) => c(x, 47, 2.600, S)).join('')}</g>`,
  playa: r(6, 10, 84, 42, S, 8) + c(22, 25, 8, M) + r(6, 48, 84, 16, '#3f9bbd', 0) + p('M6 62q21-8 42 0t42 0v18q0 6-6 6H12q-6 0-6-6z', '#f3dca4') + l('M64 78 56 30', B, 4) + p('M34 40q4-20 24-18 18 2 22 22-10-6-15-3-8-6-15-2-8-4-16 1z', R),
  pelicula: r(10, 38, 76, 46, I, 4) + `<g transform="rotate(-12 12 36)">${r(10, 24, 76, 13, I, 2)}${[18, 36, 54, 72].map((x) => p(`M${x} 24h9l-6 13h-9z`, W)).join('')}</g>` + p('M40 50v22l20-11z', M),
  futbol: c(48, 48, 34, W, `stroke="${I}" stroke-width="3.500"`) + p('M48 34l13 9.500-5 15H40l-5-15z', I) + l('M48 34V16M61 43l17-6M56 58l11 15M40 58 29 73M35 43l-17-6', I, 3) + p('M40 15h16l-8 7zM80 34l1 14-7-8zM16 34l-1 14 7-8zM62 76l10-5-2-3zM34 76l-10-5 2-3z', I),
  reloj: c(48, 48, 36, W, `stroke="${T}" stroke-width="7"`) + l('M48 48V26M48 48l15 9', I, 5) + c(48, 48, 4, R) + l('M48 17v3M48 76v3M17 48h3M76 48h3', I, 3),
  cocina: r(16, 30, 64, 54, W, 5, `stroke="${I}" stroke-width="3"`) + r(24, 50, 48, 26, I, 4) + r(29, 55, 38, 16, M, 3) + [28, 41, 55, 68].map((x) => c(x, 40, 3.5, T)).join('') + r(30, 14, 28, 14, R, 3) + l('M58 19h14', I, 4) + l('M26 28h36', I, 4),
  sofa: r(18, 30, 60, 30, T, 9) + r(8, 44, 16, 30, '#0b7a7c', 8) + r(72, 44, 16, 30, '#0b7a7c', 8) + r(22, 52, 26, 16, M, 5) + r(48, 52, 26, 16, M, 5) + r(20, 66, 56, 9, '#0b7a7c', 3) + l('M18 76v8M78 76v8', B, 5),
  lampara: p('M34 12h28l14 32H20z', M) + l('M48 44v32', I, 5) + o(48, 80, 20, 6, I) + l('M62 44v12', I, 2.5) + c(62, 58, 3, R),
  tienda: r(14, 40, 68, 44, W, 2, `stroke="${I}" stroke-width="3"`) + [0, 1, 2, 3].map((k) => p(`M${10 + k * 19} 20h19v18a9.5 9.5 0 0 1-19 0z`, k % 2 ? W : R, `stroke="${I}" stroke-width="2"`)).join('') + r(22, 56, 26, 18, S) + r(56, 54, 17, 30, T, 2) + c(69, 70, 2, W),
  bolsa: l('M34 38v-8a14 14 0 0 1 28 0v8', I, 5) + p('M18 36h60l6 42q0 6-6 6H18q-6 0-6-6z', P) + r(38, 48, 20, 10, M, 3),
  camisa: p('M34 14 12 28l8 18 10-5v43h36V41l10 5 8-18-22-14q-14 12-28 0z', S, `stroke="${I}" stroke-width="3" stroke-linejoin="round"`) + l('M48 24v58', I, 2.5) + [36, 48, 60, 72].map((y) => c(53, y, 1.8, I)).join(''),
  pantalon: p('M28 12h40l8 72H56l-8-46-8 46H20z', '#3f6fa8', `stroke="${I}" stroke-width="3" stroke-linejoin="round"`) + l('M27 22h42', I, 3) + l('M48 22v12', I, 2.5),
  zapato: p('M10 34h26q8 18 26 22 24 4 24 16v4H10z', B) + r(8, 74, 80, 8, I, 3) + l('M36 44l9-5M42 52l9-6M50 57l7-7', W, 3),
  vestido: p('M36 10l4 10h16l4-10 6 4-4 26 18 44H16l18-44-4-26z', R, `stroke="${I}" stroke-width="3" stroke-linejoin="round"`) + l('M33 42h30', M, 5),
  sombrero: o(48, 66, 42, 11, '#d9a441') + p('M28 64q0-38 20-38t20 38q-20 8-40 0z', '#e8bd63') + l('M28 58q20 8 40 0', R, 6),
  pastel: r(16, 52, 64, 30, W, 5, `stroke="${I}" stroke-width="3"`) + p('M16 58q0-8 8-8h48q8 0 8 8-5 8-11 0-5 8-10 0-5 8-11 0-5 8-10 0-5 8-11 0-6 8-11 0z', '#e88ba0') + [32, 48, 64].map((x) => r(x - 2.5, 32, 5, 18, T, 1) + p(`M${x} 18q7 9 0 13-7-4 0-13z`, M)).join('') + r(10, 82, 76, 5, D, 2),
};
export const drawing = (name: string): string | undefined => DRAW[name];
export const drawn = Object.keys(DRAW);
