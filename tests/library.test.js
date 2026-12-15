import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseBook, inline, typo } from '../js/core/markdown.js';
import { EBOOKS } from '../js/data/ebooks.js';
import { TRACKS, lessonById } from '../js/data/curriculum.js';

const root = fileURLToPath(new URL('..', import.meta.url));
const source = (id) => readFileSync(join(root, 'ebooks', `${id}.md`), 'utf8');

test('markdown is read into chapters and blocks', () => {
  const book = parseBook(['# Livro', 'Introdução.', '', '## Capítulo um', '', 'Um **texto** com *ênfase*.', '', '- a', '- b', '', '1. x', '2. y', '', '> **Dica:** vai.', '', '| Bom | Ruim |', '|---|---|', '| estudar | copiar |', '', '### Parte', '', '[[pratique:1-1|Praticar agora]]', '', '[[linhas:3]]'].join('\n'));
  assert.equal(book.title, 'Livro');
  assert.equal(book.intro.length, 1);
  assert.equal(book.chapters.length, 1);
  assert.equal(book.chapters[0].title, 'Capítulo um');
  assert.deepEqual(book.chapters[0].blocks.map((b) => b.type), ['p', 'ul', 'ol', 'quote', 'table', 'h3', 'practice', 'lines']);
  assert.equal(book.chapters[0].blocks[1].items.length, 2);
  assert.deepEqual(book.chapters[0].blocks[4].head.map((c) => c[0].v), ['Bom', 'Ruim']);
  assert.equal(book.chapters[0].blocks[6].id, '1-1');
  assert.equal(book.chapters[0].blocks[7].count, 3);
});

test('inline marks become segments, never markup', () => {
  assert.deepEqual(inline('a **b** c *d*'), [{ t: 'text', v: 'a ' }, { t: 'b', v: 'b' }, { t: 'text', v: ' c ' }, { t: 'i', v: 'd' }]);
  assert.deepEqual(inline('<img src=x>'), [{ t: 'text', v: '<img src=x>' }]);
  assert.deepEqual(inline('2 * 3 = 6'), [{ t: 'text', v: '2 * 3 = 6' }]);
});

test('straight quotes become typographic ones, even around bold text', () => {
  assert.equal(typo('Ela disse "vou pensar" e saiu.'), 'Ela disse “vou pensar” e saiu.');
  assert.equal(typo('"Está caro", disse.'), '“Está caro”, disse.');
  assert.equal(typo("gota d'água"), 'gota d’água');
  assert.equal(typo('Melhorar: SCAMPER e "X para Y"'), 'Melhorar: SCAMPER e “X para Y”');
  assert.equal(inline('um "**texto**" aqui').map((s) => s.v).join(''), 'um “texto” aqui');
  // a quote that opens right after a bold or italic mark is still an opening quote
  assert.equal(inline('o guia **"A Oferta"** e fim').map((s) => s.v).join(''), 'o guia “A Oferta” e fim');
  assert.equal(inline('ele disse *"oi"* de novo').map((s) => s.v).join(''), 'ele disse “oi” de novo');
  assert.equal(typo('**"Tudo certo"**'), '**“Tudo certo”**');
  assert.equal(typo('"**Tudo** certo"'), '“**Tudo** certo”');
  assert.equal(parseBook('# Livro "um"\n\n## Capítulo "dois"\n\n[[pratique:1-1|Praticar "isto"]]').chapters[0].title, 'Capítulo “dois”');
});

test('every ebook has a source, a PDF and an EPUB', () => {
  assert.ok(EBOOKS.length >= 6);
  assert.equal(new Set(EBOOKS.map((b) => b.id)).size, EBOOKS.length);
  for (const book of EBOOKS) {
    assert.ok(book.title && book.about && book.minutes > 0 && book.color, book.id);
    const parsed = parseBook(source(book.id));
    assert.ok(parsed.chapters.length >= 5, `${book.id}: ${parsed.chapters.length} chapters`);
    assert.ok(source(book.id).split(/\s+/).length >= 1800, `${book.id}: too short to be worth downloading`);
    for (const [ext, magic] of [['pdf', '%PDF'], ['epub', 'PK']]) {
      const file = join(root, 'downloads', `${book.id}.${ext}`);
      assert.ok(existsSync(file), `${book.id}.${ext} was not built (node tools/build-ebooks.mjs)`);
      assert.ok(statSync(file).size > 2000, `${book.id}.${ext} is empty`);
      assert.equal(readFileSync(file).subarray(0, magic.length).toString('latin1'), magic);
    }
  }
});

test('practice buttons in the books point to lessons that exist', () => {
  for (const book of EBOOKS) {
    const parsed = parseBook(source(book.id));
    const links = parsed.chapters.flatMap((c) => c.blocks).filter((b) => b.type === 'practice');
    assert.ok(links.length >= 2, `${book.id}: no practice links`);
    for (const link of links) assert.ok(lessonById(link.id), `${book.id}: unknown lesson ${link.id}`);
  }
});

test('each track points to its own books', () => {
  for (const track of TRACKS) for (const id of track.ebooks) assert.ok(EBOOKS.some((b) => b.id === id), `${track.id}: ${id}`);
});
