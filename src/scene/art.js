// 草・星・雲・街並みなどの細かい形を、決まった乱数で作る（毎回同じ絵になる）
export function buildArt() {
  let s = 20251;
  const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const f = (n) => n.toFixed(1);
  const grass = (o, n, x0, x1, y0, y1, h0, h1, lit) => {
    for (let i = 0; i < n; i++) {
      const x = x0 + r() * (x1 - x0), y = y0 + r() * (y1 - y0), h = h0 + r() * (h1 - h0), l = (r() - 0.5) * h * 0.8;
      const d = 'M' + f(x) + ' ' + f(y) + 'Q' + f(x + l * 0.2) + ' ' + f(y - h * 0.6) + ' ' + f(x + l) + ' ' + f(y - h);
      const k = lit && lit(x) && r() < 0.5 ? 'l' : String(Math.floor(r() * 4));
      o[k] += d;
    }
    return o;
  };
  const circ = (x, y, q) => 'M' + f(x - q) + ' ' + f(y) + 'a' + f(q) + ' ' + f(q) + ' 0 1 0 ' + f(2 * q) + ' 0a' + f(q) + ' ' + f(q) + ' 0 1 0 ' + f(-2 * q) + ' 0';
  const cluster = (cx, cy, w, h, n, r0, r1) => { let d = ''; for (let i = 0; i < n; i++) d += circ(cx + (r() - 0.5) * w, cy + (r() - 0.5) * h, r0 + r() * (r1 - r0)); return d; };
  const nb = () => ({ 0: '', 1: '', 2: '', 3: '', l: '' });
  const base = nb();
  grass(base, 340, 110, 1000, 553, 568, 6, 26, (x) => x < 150);
  grass(base, 90, 130, 205, 548, 568, 14, 46);
  grass(base, 70, 890, 1000, 548, 568, 10, 38);
  grass(base, 30, 130, 830, 95, 97, 3, 11);
  const fg = nb();
  grass(fg, 440, -50, 1050, 598, 630, 16, 52, (x) => x < 170 || (x > 200 && x < 290));
  grass(fg, 150, -50, 160, 572, 630, 30, 95, (x) => x < 150);
  grass(fg, 150, 870, 1050, 578, 630, 30, 92);
  let st1 = '', st2 = '';
  for (let i = 0; i < 90; i++) { const d = 'M' + f(r() * 1000) + ' ' + f(r() * 340) + 'h0'; if (r() < 0.3) st1 += d; else st2 += d; }
  let cb = '', cw = '', x = -20;
  while (x < 1020) {
    const w = 24 + r() * 46, h = 50 + r() * 130;
    cb += 'M' + f(x) + ' 560V' + f(560 - h) + 'H' + f(x + w) + 'V560Z';
    for (let yy = 560 - h + 8; yy < 550; yy += 10) for (let xx = x + 5; xx < x + w - 6; xx += 8) if (r() < 0.22) cw += 'M' + f(xx) + ' ' + f(yy) + 'h3v4h-3Z';
    x += w + r() * 6;
  }
  const ivy = ['', '', ''];
  for (let i = 0; i < 160; i++) {
    const t = Math.sqrt(r()), y = 150 + t * 410, sp = 16 + t * 46;
    ivy[Math.floor(r() * 3)] += circ(138 + r() * sp, y, 3 + r() * 4.5);
  }
  let zig = 'M872 340', sbal = '';
  for (let i = 0; i < 11; i++) { zig += 'h9.5v20.9'; if (i < 10) sbal += 'M' + f(876.8 + i * 9.5) + ' ' + f(340 + i * 20.9) + 'v-40'; }
  let rbars = '';
  for (let xx = 136; xx < 830; xx += 12) rbars += 'M' + xx + ' 262v62';
  let wbars = '';
  [[290, 200], [500, 200], [710, 200], [290, 430], [500, 430], [710, 430]].forEach(([wx, wy]) => { for (let xx = wx + 9; xx < wx + 80; xx += 11) wbars += 'M' + xx + ' ' + wy + 'v56'; });
  let frames = '', pots = '', potLeaves = '';
  [200, 410, 620].forEach((dx) => {
    frames += 'M' + (dx - 5) + ' 174h80v156h-80zM' + (dx - 5) + ' 404h80v156h-80z';
    pots += 'M' + (dx - 30) + ' 542h20l-3 18h-14z';
    potLeaves += cluster(dx - 20, 532, 26, 18, 8, 4, 8);
  });
  return {
    st1, st2, cb, cw, zig, sbal, rbars, wbars, frames, pots, potLeaves,
    cl1: cluster(250, 170, 240, 46, 16, 20, 46), cl2: cluster(620, 250, 190, 36, 11, 15, 32), cl3: cluster(90, 95, 150, 26, 8, 12, 26),
    tree: cluster(96, 250, 150, 120, 28, 18, 36) + cluster(70, 330, 110, 70, 10, 14, 26),
    ivy1: ivy[0], ivy2: ivy[1], ivy3: ivy[2],
    bush: cluster(0, 595, 220, 70, 24, 16, 34) + cluster(1010, 598, 170, 60, 18, 14, 30),
    b0: base[0], b1: base[1], b2: base[2], b3: base[3], bl: base.l,
    f0: fg[0], f1: fg[1], f2: fg[2], f3: fg[3], fl: fg.l
  };
}
