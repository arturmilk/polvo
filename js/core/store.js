import { createState } from './game.js';

export const KEY = 'polvo:v1';
const NESTED = ['profile', 'settings', 'streak', 'shop', 'counters', 'records', 'daily'];

function validate(data) {
  if (!data || typeof data !== 'object' || data.v !== 1) throw new Error('not a Polvo save');
  if (data.ideas !== undefined && !Array.isArray(data.ideas)) throw new Error('bad ideas');
  if (data.sessions !== undefined && !Array.isArray(data.sessions)) throw new Error('bad sessions');
  return data;
}

// Keeps what was saved and fills in fields that did not exist when it was written.
function merge(defaults, saved) {
  const out = { ...defaults, ...saved };
  for (const key of NESTED) out[key] = { ...defaults[key], ...saved[key] };
  return out;
}

export function createStore(storage = globalThis.localStorage, onSaveError = () => {}) {
  const listeners = new Set();
  let state = load();

  function load() {
    const raw = storage.getItem(KEY);
    if (raw === null) return createState();
    try {
      return merge(createState(), validate(JSON.parse(raw)));
    } catch {
      storage.setItem(`${KEY}:damaged`, raw);
      return createState();
    }
  }

  function save(next) {
    state = next;
    try {
      storage.setItem(KEY, JSON.stringify(state));
    } catch (error) {
      onSaveError(error);
    }
    listeners.forEach((fn) => fn(state));
  }

  return {
    get: () => state,
    set: save,
    subscribe(fn) {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },
    export: () => JSON.stringify({ app: 'polvo', exportedAt: new Date().toISOString(), state }, null, 2),
    import(text) {
      try {
        const data = JSON.parse(text);
        if (data?.app !== 'polvo') return { ok: false };
        save(merge(createState(), validate(data.state)));
        return { ok: true };
      } catch {
        return { ok: false };
      }
    },
    reset() {
      storage.removeItem(KEY);
      state = createState();
      listeners.forEach((fn) => fn(state));
    },
  };
}
