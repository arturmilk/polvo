export const LEVELS = [
  { xp: 0, name: 'Plâncton' },
  { xp: 150, name: 'Camarão' },
  { xp: 400, name: 'Cavalo-marinho' },
  { xp: 800, name: 'Peixe-palhaço' },
  { xp: 1400, name: 'Água-viva' },
  { xp: 2200, name: 'Arraia' },
  { xp: 3200, name: 'Polvo' },
  { xp: 4500, name: 'Golfinho' },
  { xp: 6500, name: 'Baleia' },
  { xp: 10000, name: 'Kraken' },
];

const KRAKEN_STEP = 5000;

export function levelFor(xp) {
  let index = LEVELS.findLastIndex((l) => xp >= l.xp);
  let { name, xp: floor } = LEVELS[index];
  let next = LEVELS[index + 1]?.xp;

  if (next === undefined) {
    const extra = Math.floor((xp - floor) / KRAKEN_STEP);
    index += extra;
    floor += extra * KRAKEN_STEP;
    next = floor + KRAKEN_STEP;
    if (extra) name = `Kraken ${extra + 1}`;
  }

  return { number: index + 1, name, floor, next, progress: (xp - floor) / (next - floor), toNext: next - xp };
}
