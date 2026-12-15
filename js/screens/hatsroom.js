// Parallel thinking for the player's own idea.
import { h } from '../ui/dom.js';
import { mascot } from '../ui/mascot.js';
import { screenHeader, shake } from '../ui/components.js';
import { openSheet, toast } from '../ui/overlay.js';
import { checkIdea } from '../core/text.js';

const ALL = ['branco', 'vermelho', 'amarelo', 'preto', 'verde', 'azul'];
const QUICK = ['branco', 'preto', 'verde'];

export function pickFromBank(ctx, onPick) {
  const ideas = ctx.store.get().ideas.filter((i) => i.fav).slice(0, 40);
  if (!ideas.length) return toast('Seu banco ainda não tem ideias guardadas.');
  const sheet = openSheet(
    h('div', { class: 'stack' }, h('h2', null, 'Qual ideia?'),
      ideas.map((i) => h('button', { type: 'button', class: 'option', onclick: () => sheet.close(() => onPick(i.text)) }, i.text))),
    { label: 'Escolher ideia' },
  );
}

export function hatsRoomScreen(ctx) {
  const subject = h('textarea', { class: 'idea-input', rows: '3', maxlength: '300', 'aria-label': 'Ideia ou problema', placeholder: 'Ex.: abrir uma padaria que só funciona de madrugada' });
  subject.value = ctx.hatSubject ?? '';
  ctx.hatSubject = null;

  function start(hats) {
    const dilemma = subject.value.trim();
    if (!checkIdea(dilemma).ok) {
      toast('Conte primeiro qual é a ideia.');
      subject.focus();
      return shake(subject);
    }
    ctx.pendingDive = {
      id: 'sala', title: 'Sala dos chapéus', technique: 'chapeus', type: 'livre', skipIntro: true,
      steps: [{ kind: 'hats', title: 'Um chapéu de cada vez', dilemma, hats, perHat: 1 }],
    };
    ctx.router.go('#/mergulho');
  }

  const el = h(
    'div',
    { class: 'page hats-room' },
    screenHeader('Seis chapéus', { back: () => ctx.router.go('#/oficina') }),
    h('div', { class: 'center' }, mascot({ hat: 'chapeu-azul', size: 130 })),
    h('p', { class: 'lead' }, 'Pensamento paralelo é olhar para um lado só de cada vez: fatos, depois sentimentos, depois vantagens, riscos, alternativas e, por fim, o rumo.'),
    subject,
    h('button', { type: 'button', class: 'btn secondary', onclick: () => pickFromBank(ctx, (text) => (subject.value = text)) }, 'Pegar do meu banco'),
    h('button', { type: 'button', class: 'btn', onclick: () => start(ALL) }, 'Vestir os seis'),
    h('button', { type: 'button', class: 'btn ghost', onclick: () => start(QUICK) }, 'Versão rápida: branco, preto e verde'),
  );
  return { el };
}
