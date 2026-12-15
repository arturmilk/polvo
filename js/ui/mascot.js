// Nanquim, the octopus. Drawn in code so it can change mood and hats.
import { fromMarkup } from './dom.js';
import { HATS } from '../data/banks.js';

const BODY = '#FF6B57';
const SHADE = '#E4523D';
const SOFT = '#FFC2B5';
const INK = '#10163A';

const ARMS = [
  ['M52 94C33 96 19 84 21 66c1-12 15-14 17-4', 15], // waving, left
  ['M148 94c19 2 33-10 31-28-1-12-15-14-17-4', 15], // waving, right
  ['M62 110c-18 22-40 18-42 37-2 16 17 20 23 10', 17],
  ['M138 110c18 22 40 18 42 37 2 16-17 20-23 10', 17],
  ['M76 120c-10 22-31 29-29 49 2 14 21 14 19 1', 17],
  ['M124 120c10 22 31 29 29 49-2 14-21 14-19 1', 17],
  ['M92 124c-3 22-17 35-10 52 5 12 21 8 16-3', 17],
  ['M108 124c3 22 17 35 10 52-5 12-21 8-16-3', 17],
];

const SUCKERS = [[24, 151], [31, 162], [176, 151], [169, 162], [52, 166], [57, 176], [148, 166], [143, 176], [84, 172], [90, 182], [116, 172], [110, 182]];

const eye = (x, lookY = 0, r = 8) =>
  `<ellipse cx="${x}" cy="82" rx="15" ry="17" fill="#fff"/><circle cx="${x + (x < 100 ? 2 : -2)}" cy="${85 + lookY}" r="${r}" fill="${INK}"/><circle cx="${x + (x < 100 ? 5 : 1)}" cy="${81 + lookY}" r="3" fill="#fff"/>`;

const stroke = (d, width = 4) => `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${width}" stroke-linecap="round"/>`;

const FACES = {
  happy: eye(80) + eye(120) + stroke('M89 104q11 11 22 0'),
  wow: eye(80, -1, 9) + eye(120, -1, 9) + `<ellipse cx="100" cy="109" rx="8" ry="9" fill="${INK}"/>`,
  think: eye(80, -6) + eye(120, -6) + stroke('M68 59q12-7 24-1') + stroke('M93 108q8-4 16 0'),
  sad: eye(80, 2, 7) + eye(120, 2, 7) + stroke('M67 66l22-7') + stroke('M133 66l-22-7') + stroke('M90 111q10-9 20 0'),
  sleep: stroke('M68 84q12 9 24 0') + stroke('M108 84q12 9 24 0') + stroke('M94 108q6 4 12 0'),
};

function hatArt(hat) {
  switch (hat) {
    case 'festa':
      return `<path d="M100-2 122 38H78Z" fill="#FFC93C"/><path d="M91 14l18 0M84 27h32" stroke="#19A7B0" stroke-width="5"/><circle cx="100" cy="-2" r="7" fill="#19A7B0"/>`;
    case 'palha':
      return `<ellipse cx="100" cy="35" rx="56" ry="10" fill="#E9B949"/><path d="M70 35c2-34 58-34 60 0Z" fill="#F2CB66"/><path d="M71 28h58v8H71z" fill="#C2410C"/>`;
    case 'chef':
      return `<path d="M76 38V24C60 24 60 2 80 6c4-13 36-13 40 0 20-4 20 18 4 18v14Z" fill="#fff" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`;
    case 'detetive':
      return `<path d="M62 37c2-42 74-42 76 0Z" fill="#8A6A4F"/><path d="M50 43c22-13 78-13 100 0-26-4-74-4-100 0Z" fill="#6E533D" stroke="#6E533D" stroke-width="5" stroke-linejoin="round"/><circle cx="100" cy="6" r="5" fill="#6E533D"/>`;
    case 'mago':
      return `<path d="M104-6 130 36H70Z" fill="#3B3F92"/><ellipse cx="100" cy="36" rx="46" ry="8" fill="#2D3075"/><path d="m100 12 3 6 7 1-5 4 1 7-6-3-6 3 1-7-5-4 7-1Z" fill="#FFC93C"/>`;
    case 'coroa':
      return `<path d="M68 39V8l17 15L100 0l15 23 17-15v31Z" fill="#FFC93C" stroke="#B88600" stroke-width="3" stroke-linejoin="round"/><circle cx="100" cy="27" r="5" fill="#E5484D"/><circle cx="82" cy="30" r="3.500" fill="#19A7B0"/><circle cx="118" cy="30" r="3.500" fill="#19A7B0"/>`;
    default: {
      // the six thinking hats: "chapeu-preto" and friends
      const color = HATS.find((x) => `chapeu-${x.id}` === hat)?.color;
      if (!color) return '';
      return `<path d="M68 36c0-46 64-46 64 0Z" fill="${color}" stroke="${INK}" stroke-width="3"/><path d="M69 27h62v9H69z" fill="${INK}" opacity=".35"/><ellipse cx="100" cy="37" rx="54" ry="8" fill="${color}" stroke="${INK}" stroke-width="3"/>`;
    }
  }
}

export function mascot({ mood = 'happy', hat = 'nenhum', size = 140, label = '' } = {}) {
  const arms = ARMS.map(([d, w]) => `<path d="${d}" fill="none" stroke="${BODY}" stroke-width="${w}" stroke-linecap="round"/>`).join('');
  const suckers = SUCKERS.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.6" fill="${SOFT}"/>`).join('');
  const a11y = label ? `role="img" aria-label="${label}"` : 'aria-hidden="true"';
  return fromMarkup(`<svg class="mascot mascot-${mood}" width="${size}" height="${size}" viewBox="0 -10 200 210" ${a11y}>
    <g class="mascot-arms">${arms}${suckers}</g>
    <path d="M46 90C46 46 70 24 100 24s54 22 54 66c0 26-18 38-54 38S46 116 46 90Z" fill="${BODY}"/>
    <ellipse cx="72" cy="50" rx="13" ry="8" transform="rotate(-35 72 50)" fill="#fff" opacity=".38"/>
    <circle cx="131" cy="48" r="5" fill="${SHADE}"/><circle cx="141" cy="61" r="3" fill="${SHADE}"/>
    <ellipse cx="63" cy="104" rx="8" ry="5" fill="${SHADE}" opacity=".6"/><ellipse cx="137" cy="104" rx="8" ry="5" fill="${SHADE}" opacity=".6"/>
    <g>${FACES[mood] ?? FACES.happy}</g>
    ${hatArt(hat)}
  </svg>`);
}
