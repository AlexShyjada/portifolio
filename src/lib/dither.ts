/** Retícula ordenada 8x8: o limite de cada célula, de 0 a 1. */
export const grid = (() => {
  let m = [[0]];
  while (m.length < 8) {
    const n = m.length, old = m;
    m = Array.from({ length: 2 * n }, (_, y) => Array.from({ length: 2 * n }, (_, x) => 4 * old[y % n][x % n] + [[0, 2], [3, 1]][+(y >= n)][+(x >= n)]));
  }
  return m.map((l) => l.map((v) => (v + 0.5) / 64));
})();
