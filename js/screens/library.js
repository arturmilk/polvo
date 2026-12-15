// The library: every ebook, grouped by trail. They are read here, without internet, or downloaded.
import { h } from '../ui/dom.js';
import { screenHeader } from '../ui/components.js';
import { TRACKS } from '../data/curriculum.js';
import { ebookById } from '../data/ebooks.js';

export const bookCover = (book, size = 'm') =>
  h('span', { class: `cover ${size}`, style: { '--book': book.color, '--book-ink': book.ink }, 'aria-hidden': 'true' }, h('b', null, book.title), h('i'));

export const readingStatus = (state, id) => {
  const reading = state.reading[id];
  if (reading?.done) return 'lido';
  return reading?.at > 0 ? 'lendo' : '';
};

export function libraryScreen(ctx) {
  const state = ctx.store.get();

  const book = (info) => {
    const status = readingStatus(state, info.id);
    return h(
      'button', { type: 'button', class: 'book', onclick: () => ctx.router.go(`#/ebook/${info.id}`) },
      bookCover(info),
      h('span', { class: 'book-text' },
        h('strong', null, info.title),
        h('span', null, info.subtitle),
        h('small', { class: 'muted' }, `${info.minutes} min de leitura${status === 'lido' ? ', lido' : status === 'lendo' ? ', em andamento' : ''}`)),
    );
  };

  const shelves = TRACKS.map((track) => {
    const books = track.ebooks.map(ebookById).filter(Boolean);
    if (!books.length) return null;
    return h('section', { class: 'shelf-group' }, h('h2', null, track.name), h('p', { class: 'muted small' }, track.about), h('div', { class: 'books' }, books.map(book)));
  });

  const el = h(
    'div',
    { class: 'page library' },
    screenHeader('Biblioteca', { back: () => ctx.router.go('#/oficina') }),
    h('p', { class: 'lead' }, 'Guias para ler no celular, sem internet, ou baixar em PDF e EPUB. Cada capítulo termina com uma fase para praticar.'),
    shelves,
  );
  return { el };
}
