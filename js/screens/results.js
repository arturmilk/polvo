import { h, fill } from '../ui/dom.js';
import { icon } from '../ui/icons.js';
import { mascot } from '../ui/mascot.js';
import { starRow, copyText, shareText } from '../ui/components.js';
import { toast } from '../ui/overlay.js';
import { sound, buzz, countUp } from '../ui/fx.js';
import { ACHIEVEMENTS } from '../data/achievements.js';
import { HATS } from '../data/banks.js';
import { openChest, toggleFavorite, addIdea } from '../core/game.js';
import { zoneFor } from '../core/scoring.js';

export function announce(ids) {
  const names = ids.map((id) => ACHIEVEMENTS.find((a) => a.id === id)?.name).filter(Boolean);
  if (names.length) toast(`Conquista: ${names.join(', ')}`);
}

const banner = (kind, iconName, title, text) =>
  h('div', { class: `banner ${kind}` }, icon(iconName, 28), h('div', null, h('strong', null, title), text && h('p', null, text)));

export function hatMapText(dilemma, ideas) {
  const blocks = HATS.map((hat) => {
    const notes = ideas.filter((i) => i.hat === hat.id).map((i) => `- ${i.raw}`);
    return notes.length ? `${hat.name} (${hat.focus.toLowerCase()}):\n${notes.join('\n')}` : null;
  }).filter(Boolean);
  return `Seis chapéus sobre: ${dilemma}\n\n${blocks.join('\n\n')}`;
}

export function resultsScreen(ctx) {
  const data = ctx.lastResult;
  if (!data) {
    queueMicrotask(() => ctx.router.go('#/', { replace: true }));
    return { el: h('div') };
  }
  const { kind, result, rewards, ideas } = data;
  const state = ctx.store.get();
  const stars = result.stars;

  const total = h('strong', { class: 'big-number' });
  const deepest = zoneFor(Math.max(1, result.longestDive));
  const headline = result.meters ? `Você desceu ${result.meters} m` : 'Mergulho concluído';

  const breakdown = [
    ideas.length && `${ideas.length} ${ideas.length === 1 ? 'ideia' : 'ideias'}`,
    result.meters > 0 && `chegou em ${deepest.name}`,
    data.quizXp > 0 && `+${data.quizXp} dos exercícios`,
    data.bonus > 0 && `+${data.bonus} do desafio`,
  ].filter(Boolean);

  const banners = [];
  if (rewards.levelUp) banners.push(banner('level', 'crown', `Agora você é ${rewards.levelUp.name}`, 'Novo nível alcançado.'));
  if (rewards.buoysUsed) banners.push(banner('streak', 'flame', 'A boia segurou sua ofensiva', `${rewards.streak} dias seguidos.`));
  else if (rewards.streakLost) banners.push(banner('streak', 'flame', 'Ofensiva nova: dia 1', 'A anterior terminou. Essa começa agora.'));
  else if (rewards.streakExtended) banners.push(banner('streak', 'flame', `Ofensiva: ${rewards.streak} ${rewards.streak === 1 ? 'dia' : 'dias'}`, 'Volte amanhã para não apagar.'));
  for (const id of rewards.achievements) {
    const a = ACHIEVEMENTS.find((x) => x.id === id);
    banners.push(banner('badge', 'star', a.name, a.about));
  }

  if (rewards.goalReached) {
    const button = h('button', { type: 'button', class: 'btn pearl', onclick: open }, icon('pearl', 20), 'Abrir o baú');
    const chest = h('div', { class: 'banner goal' }, h('div', null, h('strong', null, 'Meta do dia batida!')), button);
    function open() {
      const { state: next, pearls } = openChest(ctx.store.get());
      if (!pearls) return;
      ctx.store.set(next);
      sound.pearl();
      buzz([20, 40, 20]);
      const amount = h('strong', { class: 'chest-amount' });
      button.replaceWith(amount);
      countUp(amount, pearls, { prefix: '+', suffix: ' pérolas' });
    }
    banners.unshift(chest);
  }

  const keepers = ideas.length > 0 && kind !== 'tool' && h(
    'section',
    { class: 'keepers' },
    h('h2', null, 'Guarde as que valem ouro'),
    h('ul', null, ideas.map((idea) => {
      const star = h('button', {
        type: 'button', class: 'keep', 'aria-pressed': String(Boolean(idea.fav)),
        onclick: () => {
          const { state: next, achievements } = toggleFavorite(ctx.store.get(), idea.id);
          ctx.store.set(next);
          const kept = next.ideas.find((i) => i.id === idea.id)?.fav;
          star.setAttribute('aria-pressed', String(kept));
          if (kept) { sound.pearl(); buzz(15); }
          announce(achievements);
        },
      }, icon('star', 20), h('span', null, idea.text));
      return h('li', null, star);
    })),
  );

  const map = data.dilemma && ideas.some((i) => i.hat) && h(
    'section',
    { class: 'hat-map' },
    h('h2', null, 'Mapa da ideia'),
    h('p', { class: 'dilemma' }, data.dilemma),
    HATS.filter((hat) => ideas.some((i) => i.hat === hat.id)).map((hat) =>
      h('div', { class: 'hat-block', style: { '--hat': hat.color, '--hat-ink': hat.ink } },
        h('h3', null, `${hat.name}: ${hat.focus.toLowerCase()}`),
        h('ul', null, ideas.filter((i) => i.hat === hat.id).map((i) => h('li', null, i.raw))))),
    h('div', { class: 'row' },
      h('button', { type: 'button', class: 'btn secondary', onclick: () => copyText(hatMapText(data.dilemma, ideas), 'Mapa copiado') }, icon('copy', 20), 'Copiar'),
      h('button', { type: 'button', class: 'btn secondary', onclick: () => shareText(hatMapText(data.dilemma, ideas)) }, icon('share', 20), 'Enviar'),
      h('button', { type: 'button', class: 'btn secondary', onclick: (e) => {
        const { state: next, achievements } = addIdea(ctx.store.get(), { text: hatMapText(data.dilemma, ideas), source: 'chapeus', label: 'Mapa dos chapéus' });
        ctx.store.set(next);
        e.currentTarget.disabled = true;
        toast('Mapa guardado no banco de ideias');
        announce(achievements);
      } }, icon('star', 20), 'Guardar')),
  );

  const el = h(
    'div',
    { class: 'results' },
    h('div', { class: 'results-body' },
      mascot({ mood: stars >= 2 ? 'wow' : 'happy', size: 150, hat: state.shop.wearing }),
      h('h1', null, headline),
      starRow(stars, { size: 44, animate: true }),
      h('p', { class: 'xp-total' }, total, ' XP'),
      h('p', { class: 'breakdown' }, breakdown.join(', ')),
      h('p', { class: 'pearls-won' }, icon('pearl', 16), `+${rewards.pearls} pérolas`),
      banners,
      map,
      keepers,
    ),
    h('footer', { class: 'dive-footer' },
      h('button', { type: 'button', class: 'btn', onclick: () => ctx.router.go(kind === 'tool' ? '#/oficina' : '#/', { replace: true }) }, 'Continuar')),
  );

  countUp(total, rewards.xp, { prefix: '+' });
  sound.finish();
  buzz([30, 50, 30, 50, 60]);

  return { el };
}
