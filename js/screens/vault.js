// The idea bank.
import { h, fill } from '../ui/dom.js';
import { icon } from '../ui/icons.js';
import { screenHeader, segmented, emptyState, copyText, shareText } from '../ui/components.js';
import { openSheet, toast } from '../ui/overlay.js';
import { buzz } from '../ui/fx.js';
import { toggleFavorite, updateIdea, removeIdea, restoreIdea } from '../core/game.js';
import { normalize } from '../core/text.js';
import { dayKey, daysBetween } from '../core/dates.js';
import { openCapture, IDEA_TYPES } from './capture.js';
import { announce } from './results.js';

const FILTERS = [['fav', 'Guardadas'], ['historia', 'Histórias'], ['piada', 'Piadas'], ['negocio', 'Negócios'], ['todas', 'Tudo']];
const TYPE_NAME = Object.fromEntries(IDEA_TYPES);
const PAGE = 60;

const when = (iso) => {
  const days = daysBetween(dayKey(new Date(iso)), dayKey());
  if (days <= 0) return 'hoje';
  if (days === 1) return 'ontem';
  return days < 30 ? `há ${days} dias` : new Date(iso).toLocaleDateString('pt-BR');
};

const forAi = (idea) =>
  `Critique e melhore esta ideia${idea.type === 'livre' ? '' : ` de ${TYPE_NAME[idea.type].toLowerCase()}`}. Diga o ponto mais forte, o ponto mais fraco e três variações bem diferentes entre si, sem elogio vazio.\n\n${idea.text}`;

export function vaultScreen(ctx) {
  let filter = ctx.vaultFilter ?? 'fav';
  let query = '';
  let shown = PAGE;

  const tabs = h('div', { class: 'filters' });
  const list = h('ul', { class: 'bank' });
  const more = h('button', { type: 'button', class: 'btn secondary', onclick: () => { shown += PAGE; paint(); } }, 'Mostrar mais');
  const search = h('input', { type: 'search', class: 'search', placeholder: 'Procurar no banco', 'aria-label': 'Procurar no banco', oninput: (e) => { query = e.target.value; shown = PAGE; paint(); } });

  function matching() {
    const needle = normalize(query);
    return ctx.store.get().ideas.filter((i) => {
      if (filter === 'fav' && !i.fav) return false;
      if (filter !== 'fav' && filter !== 'todas' && !(i.type === filter && i.fav)) return false;
      return !needle || normalize(`${i.text} ${i.label}`).includes(needle);
    });
  }

  function paint() {
    fill(tabs, segmented(FILTERS, filter, (f) => { filter = f; ctx.vaultFilter = f; shown = PAGE; paint(); }, 'Filtro'));
    const ideas = matching();
    if (!ideas.length) {
      fill(list, h('li', { class: 'plain' }, emptyState(
        query ? 'Nada com essas palavras.' : 'Suas melhores ideias moram aqui. Capture uma ou toque na estrela ao fim de um mergulho.',
        !query && h('button', { type: 'button', class: 'btn', onclick: () => openCapture(ctx, { onSaved: paint }) }, 'Capturar uma ideia'),
      )));
      more.hidden = true;
      return;
    }
    fill(list, ideas.slice(0, shown).map((idea) =>
      h('li', null, h('button', { type: 'button', class: `entry type-${idea.type}`, onclick: () => open(idea.id) },
        h('span', { class: 'entry-text' }, idea.text),
        h('span', { class: 'entry-meta' }, h('b', null, TYPE_NAME[idea.type]), h('span', null, when(idea.createdAt)), idea.fav && icon('star', 14))))));
    more.hidden = ideas.length <= shown;
  }

  function open(id) {
    const idea = ctx.store.get().ideas.find((i) => i.id === id);
    if (!idea) return;
    const text = h('textarea', { class: 'idea-input', rows: '5', maxlength: '4000', 'aria-label': 'Texto da ideia' });
    text.value = idea.text;
    const keepText = () => {
      const value = text.value.trim();
      if (value && value !== idea.text) {
        idea.text = value;
        ctx.store.set(updateIdea(ctx.store.get(), id, { text: value }));
        paint();
      }
    };
    text.addEventListener('change', keepText);
    const types = h('div');
    const star = h('button', { type: 'button', class: 'btn secondary' });

    const paintSheet = () => {
      const current = ctx.store.get().ideas.find((i) => i.id === id);
      fill(types, segmented(IDEA_TYPES, current.type, (type) => {
        ctx.store.set(updateIdea(ctx.store.get(), id, { type }));
        paintSheet();
        paint();
      }, 'Tipo'));
      star.setAttribute('aria-pressed', String(current.fav));
      fill(star, icon('star', 20), current.fav ? 'Guardada' : 'Guardar');
    };
    star.addEventListener('click', () => {
      const { state, achievements } = toggleFavorite(ctx.store.get(), id);
      ctx.store.set(state);
      buzz(12);
      paintSheet();
      paint();
      announce(achievements);
    });

    const goTo = (route, key) => () => {
      keepText();
      ctx[key] = text.value.trim();
      sheet.close(() => ctx.router.go(route));
    };

    function erase() {
      const { state, removed, index } = removeIdea(ctx.store.get(), id);
      ctx.store.set(state);
      sheet.close(() => {
        paint();
        toast('Ideia excluída', {
          action: 'Desfazer',
          onAction: () => {
            ctx.store.set(restoreIdea(ctx.store.get(), removed, index));
            paint();
          },
        });
      });
    }

    const sheet = openSheet(
      h(
        'div',
        { class: 'stack' },
        idea.label && h('p', { class: 'muted small' }, idea.label),
        text,
        types,
        star,
        h('div', { class: 'row' },
          h('button', { type: 'button', class: 'btn small secondary', onclick: goTo('#/sala', 'hatSubject') }, 'Seis chapéus'),
          h('button', { type: 'button', class: 'btn small secondary', onclick: goTo('#/conselho', 'councilSubject') }, 'Chamar o conselho')),
        h('div', { class: 'row' },
          h('button', { type: 'button', class: 'btn small secondary', onclick: () => shareText(text.value) }, icon('share', 18), 'Enviar'),
          h('button', { type: 'button', class: 'btn small secondary', onclick: () => copyText(text.value) }, icon('copy', 18), 'Copiar')),
        h('button', { type: 'button', class: 'btn small ghost', onclick: () => copyText(forAi({ ...idea, text: text.value }), 'Pedido copiado. Cole numa IA.') }, 'Copiar pedido de crítica para uma IA'),
        h('button', { type: 'button', class: 'btn small ghost danger-text', onclick: erase }, icon('trash', 18), 'Excluir'),
      ),
      { label: 'Ideia' },
    );
    paintSheet();
  }

  const el = h('div', { class: 'page vault' }, screenHeader('Ideias'), search, tabs, list, more);
  paint();
  return { el };
}
