import { fromMarkup } from './dom.js';

const PATHS = {
  flame: '<path d="M12.6 2c.4 3.6 5.9 6.1 5.9 11.7a6.5 6.5 0 0 1-13 0c0-2.3 1-4 2.3-5.2 0 1.9.9 3 2.1 3.2-.6-3.6.2-7 2.700-9.700Z" fill="currentColor" stroke="none"/>',
  pearl: '<circle cx="12" cy="12" r="9" fill="currentColor" stroke="none"/><circle cx="9" cy="9" r="2.6" fill="#fff" stroke="none" opacity=".75"/>',
  bolt: '<path d="M13.500 2 4.500 13.5H11L10 22l9.500-12.500H13z" fill="currentColor" stroke="none"/>',
  dive: '<path d="M3 7c2.2 0 2.3-2 4.500-2S9.8 7 12 7s2.3-2 4.500-2S18.8 7 21 7M3 13c2.2 0 2.3-2 4.500-2S9.800 13 12 13s2.300-2 4.500-2 2.300 2 4.500 2M7 19c2.200 0 2.700-1.5 5-1.5s2.800 1.500 5 1.500"/>',
  tools: '<path d="m9 3 1.700 4.300L15 9l-4.300 1.700L9 15l-1.700-4.300L3 9l4.300-1.700zM17 13l1.100 2.900L21 17l-2.900 1.100L17 21l-1.100-2.900L13 17l2.900-1.100z"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  bottle: '<path d="M10 2h4M10.500 2v5L7.500 10.800V20a2 2 0 0 0 2 2h5a2 2 0 0 0 2-2v-9.200L13.500 7V2M10 13.500h4V18h-4z"/>',
  chart: '<path d="M5 20v-8M12 20V4M19 20v-11M3 21h18"/>',
  gear: '<circle cx="12" cy="12" r="3.2"/><path d="M12 2.5v3M12 18.500v3M5.300 5.300l2.100 2.100M16.600 16.600l2.100 2.100M2.500 12h3M18.500 12h3M5.300 18.700l2.100-2.100M16.600 7.400l2.100-2.100"/>',
  close: '<path d="M6 6l12 12M18 6 6 18"/>',
  check: '<path d="M4.500 12.500 10 18 19.500 6.500"/>',
  lock: '<rect x="5" y="11" width="14" height="10" rx="2.500"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
  unlock: '<rect x="5" y="11" width="14" height="10" rx="2.500"/><path d="M8 11V8a4 4 0 0 1 7.500-1.900"/>',
  star: '<path d="m12 3 2.700 5.600 6.100.900-4.400 4.300 1 6.100L12 17l-5.400 2.900 1-6.100-4.400-4.300 6.100-.900z"/>',
  send: '<path d="M12 19.500V5M5.500 11.500 12 5l6.500 6.500"/>',
  bulb: '<path d="M9 18h6M10 21.500h4M12 2.500A6.500 6.500 0 0 0 8.200 14.300c.600.500.800 1.200.800 2V18h6v-1.700c0-.8.200-1.500.8-2A6.500 6.500 0 0 0 12 2.500Z"/>',
  shuffle: '<path d="M3 6h3.500c5 0 6 12 11 12H21M3 18h3.500c1.8 0 3-1.5 4-3.300M13.500 9.300c1-1.800 2.200-3.300 4-3.300H21M18 3l3 3-3 3M18 15l3 3-3 3"/>',
  back: '<path d="m15 5-7 7 7 7"/>',
  share: '<circle cx="18" cy="5" r="2.800"/><circle cx="6" cy="12" r="2.800"/><circle cx="18" cy="19" r="2.800"/><path d="m8.500 13.400 7 4.200M15.500 6.400l-7 4.200"/>',
  copy: '<rect x="9" y="9" width="12" height="12" rx="2.500"/><path d="M5 15H4.500A2.500 2.500 0 0 1 2 12.500v-8A2.500 2.500 0 0 1 4.500 2h8A2.500 2.500 0 0 1 15 4.500V5"/>',
  trash: '<path d="M4 6.500h16M9 6.500V4h6v2.500M18 6.500 17 21H7L6 6.500M10 11v6M14 11v6"/>',
  crown: '<path d="M4 18 2.500 7.500 8 11l4-7 4 7 5.500-3.500L20 18z"/>',
  search: '<circle cx="11" cy="11" r="6.500"/><path d="m20.500 20.500-4.700-4.700"/>',
  download: '<path d="M12 3v12M7 10.500l5 5 5-5M4 20.500h16"/>',
  list: '<path d="M9 6h12M9 12h12M9 18h12M4 6h.01M4 12h.01M4 18h.01"/>',
  book: '<path d="M4 19.500V5.500A2.500 2.500 0 0 1 6.500 3H20v14H6.500A2.500 2.500 0 0 0 4 19.500ZM4 19.500A2.500 2.500 0 0 0 6.500 22H20v-5"/>',
};

export function icon(name, size = 24) {
  return fromMarkup(
    `<svg class="icon" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${PATHS[name]}</svg>`,
  );
}
