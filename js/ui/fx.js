// Feedback: synthesized sounds (no audio files), vibration, bubbles and counters.
let settings = { sound: true, haptics: true };
let audio = null;

export function configureFx(next) {
  settings = next;
}

function tone(from, to, duration, { type = 'sine', gain = 0.11, delay = 0 } = {}) {
  if (!settings.sound) return;
  try {
    audio ??= new AudioContext();
    if (audio.state === 'suspended') audio.resume();
    const start = audio.currentTime + delay;
    const osc = audio.createOscillator();
    const amp = audio.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(from, start);
    osc.frequency.exponentialRampToValueAtTime(to, start + duration);
    amp.gain.setValueAtTime(0.0001, start);
    amp.gain.exponentialRampToValueAtTime(gain, start + 0.012);
    amp.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    osc.connect(amp).connect(audio.destination);
    osc.start(start);
    osc.stop(start + duration + 0.02);
  } catch {
    // no audio device: stay silent
  }
}

export const sound = {
  // A bubble "plop" that sounds lower the deeper you are.
  drop(position = 1) {
    const base = 620 - Math.min(position, 12) * 30;
    tone(base, base * 1.9, 0.11);
  },
  right() {
    tone(523, 523, 0.1);
    tone(784, 784, 0.16, { delay: 0.09 });
  },
  wrong() {
    tone(233, 175, 0.2, { type: 'triangle' });
  },
  finish() {
    [523, 659, 784, 1047].forEach((f, i) => tone(f, f, 0.2, { delay: i * 0.085, gain: 0.09 }));
  },
  pearl() {
    tone(988, 988, 0.07);
    tone(1319, 1319, 0.14, { delay: 0.06, gain: 0.08 });
  },
};

export function buzz(pattern = 12) {
  if (settings.haptics) navigator.vibrate?.(pattern);
}

const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

export function bubbles(from, count = 6) {
  if (calm() || document.hidden) return;
  const box = from.getBoundingClientRect();
  for (let i = 0; i < count; i += 1) {
    const bubble = document.createElement('span');
    const size = 7 + Math.random() * 14;
    bubble.className = 'bubble-fx';
    bubble.style.cssText = `left:${box.left + Math.random() * box.width}px;top:${box.top}px;width:${size}px;height:${size}px`;
    bubble.style.setProperty('--dx', `${(Math.random() - 0.5) * 70}px`);
    bubble.style.setProperty('--dy', `${-90 - Math.random() * 150}px`);
    bubble.style.animationDuration = `${600 + Math.random() * 500}ms`;
    bubble.addEventListener('animationend', () => bubble.remove(), { once: true });
    document.body.append(bubble);
  }
}

export function countUp(el, to, { duration = 700, prefix = '', suffix = '' } = {}) {
  const done = () => (el.textContent = `${prefix}${to}${suffix}`);
  if (calm() || to <= 0 || document.hidden) return done();
  const start = performance.now();
  const frame = (now) => {
    const p = Math.min(1, (now - start) / duration);
    el.textContent = `${prefix}${Math.round(to * (1 - (1 - p) ** 3))}${suffix}`;
    if (p < 1 && el.isConnected) requestAnimationFrame(frame);
  };
  el.textContent = `${prefix}0${suffix}`;
  requestAnimationFrame(frame);
  setTimeout(done, duration + 150); // frames stop in background tabs
}
