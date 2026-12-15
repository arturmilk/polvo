// The reader: one chapter at a time, offline. Practice buttons open the lesson; notes go to the idea bank.
import { h, fill } from '../ui/dom.js';
import { icon } from '../ui/icons.js';
import { bar, segments, shake } from '../ui/components.js';
import { openSheet, toast } from '../ui/overlay.js';
import { parseBook, tableClass } from '../core/markdown.js';
import { addIdea, markRead, rememberPlace } from '../core/game.js';
import { ebookById } from '../data/ebooks.js';
import { lessonById } from '../data/curriculum.js';
import { announce } from './results.js';
import { bookCover } from './library.js';

const books = new Map();

async function loadBook(id) {
  if (!books.has(id)) {
    const response = await fetch(`ebooks/${id}.md`);
    if (!response.ok) throw new Error(`ebook ${id}: ${response.status}`);
    books.set(id, parseBook(await response.text()));
  }
  return books.get(id);
}

const isBlank = (row) => row.every((cell) => !cell.length);

export function readerScreen(ctx, id) {
  const info = ebookById(id);
  if (!info) {
    queueMicrotask(() => ctx.router.go('#/biblioteca', { replace: true }));
    return { el: h('div') };
  }

  let pages = [];
  let at = 0;
  const typed = new Map(); // what was typed in a note and not yet kept, so turning a page does not lose it

  const where = h('span', { class: 'reader-where' });
  const progress = h('div', { class: 'reader-progress' });
  const body = h('div', { class: 'reader-body' }, h('p', { class: 'muted center' }, 'Abrindo o guia…'));
  const foot = h('footer', { class: 'reader-foot' });

  // ---- blocks ----

  function note(key, placeholder) {
    const area = h('textarea', { class: 'idea-input', rows: '4', maxlength: '600', placeholder, 'aria-label': 'Suas anotações' });
    area.value = typed.get(key) ?? '';
    area.addEventListener('input', () => typed.set(key, area.value));
    const keep = () => {
      const text = area.value.trim();
      if (text.length < 3) {
        toast('Escreva algo primeiro.');
        return shake(area);
      }
      const saved = addIdea(ctx.store.get(), { text, type: 'livre', source: 'leitura', label: info.title });
      ctx.store.set(saved.state);
      typed.delete(key);
      area.value = '';
      toast('Guardado no seu banco de ideias');
      announce(saved.achievements);
    };
    return h('div', { class: 'note' }, area, h('button', { type: 'button', class: 'btn small secondary', onclick: keep }, 'Guardar no banco de ideias'));
  }

  function practice(block) {
    const lesson = lessonById(block.id);
    return h(
      'button',
      {
        type: 'button', class: 'practice-link',
        onclick: () => {
          ctx.openAnyway = block.id; // coming from a book, the lesson opens even if the trail has not reached it
          ctx.introSeen = null;
          ctx.router.go(`#/licao/${block.id}`);
        },
      },
      h('span', null, h('small', null, 'Pratique no app'), h('strong', null, lesson?.title ?? block.label)),
      icon('dive', 24),
    );
  }

  function table(block, key) {
    const filled = block.rows.filter((row) => !isBlank(row));
    const blanks = block.rows.length - filled.length;
    const plain = (cell) => cell.map((s) => s.v).join('');
    const labels = block.head.map(plain);
    // three or more columns do not fit a phone: there each row is stacked, every cell under its own column name
    const cls = tableClass(block.head.length);
    return [
      filled.length > 0 && h('div', { class: 'table-wrap' }, h('table', { class: cls },
        h('thead', null, h('tr', null, block.head.map((cell) => h('th', null, segments(cell))))),
        h('tbody', null, filled.map((row) => h('tr', null, row.map((cell, i) => h('td', labels[i] ? { 'data-label': labels[i] } : null, segments(cell)))))))),
      // empty rows are for pencil and paper: in the app they become a note
      blanks > 0 && note(key, `Uma linha por item: ${block.head.map(plain).join(' | ')}`),
    ];
  }

  function block(b, key) {
    switch (b.type) {
      case 'p': return h('p', null, segments(b.text));
      case 'h3': return h('h3', null, segments(b.text));
      case 'ul':
      case 'ol': return h(b.type, null, b.items.map((item) => h('li', null, segments(item))));
      case 'quote': return h('blockquote', null, segments(b.text));
      case 'hr': return h('hr');
      case 'lines': return note(key, 'Escreva aqui…');
      case 'practice': return practice(b);
      case 'table': return table(b, key);
      default: return null;
    }
  }

  // ---- sheets ----

  function contents() {
    const sheet = openSheet(
      h('div', { class: 'stack' },
        h('h2', null, 'Neste guia'),
        h('ol', { class: 'contents' }, pages.map((page, i) =>
          h('li', null, h('button', { type: 'button', 'aria-current': i === at ? 'true' : null, onclick: () => sheet.close(() => go(i)) },
            h('b', null, i || '·'), h('span', null, page.title)))))),
      { label: 'Sumário' },
    );
  }

  function downloads() {
    const file = (ext, name, about) =>
      h('a', { class: 'btn secondary file', href: `downloads/${id}.${ext}`, download: `${id}.${ext}`, onclick: () => toast('Baixando…') }, h('strong', null, name), h('span', null, about));
    openSheet(
      h('div', { class: 'stack' },
        h('h2', null, 'Baixar este guia'),
        h('p', { class: 'muted' }, 'O arquivo vai para a pasta de downloads do celular e abre mesmo sem internet.'),
        file('pdf', 'PDF', 'Para ler no celular, ou imprimir e preencher à mão.'),
        file('epub', 'EPUB', 'Para o app de leitura do celular, como o Google Play Livros.')),
      { label: 'Baixar' },
    );
  }

  // ---- pages ----

  function finish() {
    const done = markRead(ctx.store.get(), id);
    const state = done.state;
    ctx.store.set({ ...state, profile: { ...state.profile, track: info.track } });
    announce(done.achievements);
    paint();
  }

  function go(next) {
    at = Math.max(0, Math.min(pages.length - 1, next));
    ctx.store.set(rememberPlace(ctx.store.get(), id, at));
    paint();
  }

  function paint() {
    const page = pages[at];
    const last = at === pages.length - 1;
    const read = Boolean(ctx.store.get().reading[id]?.done);

    fill(where, at === 0 ? 'Abertura' : `Capítulo ${at} de ${pages.length - 1}`);
    fill(progress, bar(pages.length > 1 ? at / (pages.length - 1) : 1, 'Progresso na leitura'));

    fill(
      body,
      h('article', { class: 'reading' },
        at === 0
          ? [h('div', { class: 'reading-cover' }, bookCover(info, 'l'),
              h('div', null, h('h1', null, info.title), h('p', null, info.subtitle), h('small', { class: 'muted' }, `${info.minutes} min de leitura`))),
            info.note && h('p', { class: 'muted small' }, info.note),
            h('button', { type: 'button', class: 'btn small secondary', onclick: downloads }, icon('download', 20), 'Baixar PDF ou EPUB')]
          : [h('p', { class: 'kicker' }, `Capítulo ${at}`), h('h2', null, page.title)],
        page.blocks.map((b, i) => block(b, `${at}:${i}`)),
        last && read && h('div', { class: 'finished' }, h('strong', null, 'Guia concluído'), h('p', null, 'Agora a prática: as fases desta trilha usam o que você leu.'),
          h('button', { type: 'button', class: 'btn', onclick: () => ctx.router.go('#/') }, 'Ir para a trilha'))),
    );
    body.scrollTop = 0;

    fill(
      foot,
      h('button', { type: 'button', class: 'btn secondary', disabled: at === 0, onclick: () => go(at - 1) }, 'Anterior'),
      last
        ? (read ? h('button', { type: 'button', class: 'btn secondary', onclick: () => ctx.router.back('#/biblioteca') }, 'Fechar') : h('button', { type: 'button', class: 'btn pearl', onclick: finish }, 'Terminei'))
        : h('button', { type: 'button', class: 'btn', onclick: () => go(at + 1) }, at === 0 ? 'Começar' : 'Próximo'),
    );
  }

  function open(book) {
    pages = [{ title: 'Antes de começar', blocks: book.intro }, ...book.chapters];
    const saved = ctx.store.get().reading[id];
    at = saved?.done ? 0 : Math.min(saved?.at ?? 0, pages.length - 1);
    paint();
  }

  loadBook(id).then(open, () => {
    fill(body, h('div', { class: 'empty' }, h('p', null, 'Não consegui abrir este guia agora. Confira a conexão e tente de novo.'),
      h('button', { type: 'button', class: 'btn small', onclick: () => ctx.router.refresh() }, 'Tentar de novo')));
  });

  const el = h(
    'div',
    { class: 'reader', style: { '--book': info.color } },
    h('header', { class: 'reader-top' },
      h('button', { type: 'button', class: 'icon-btn', 'aria-label': 'Voltar', onclick: () => ctx.router.back('#/biblioteca') }, icon('back')),
      h('div', { class: 'reader-heading' }, h('strong', { class: 'reader-title' }, info.title), where),
      h('button', { type: 'button', class: 'icon-btn', 'aria-label': 'Sumário', onclick: () => pages.length && contents() }, icon('list')),
      h('button', { type: 'button', class: 'icon-btn', 'aria-label': 'Baixar o guia', onclick: downloads }, icon('download'))),
    progress,
    body,
    foot,
  );
  return { el };
}
