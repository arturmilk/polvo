// The small markdown subset the ebooks are written in. It produces data, never markup,
// so the app builds DOM nodes from it and the build tool escapes it into HTML.

/**
 * Straight quotes to typographic ones: opening at the start, after a space or after an opening mark, closing otherwise.
 * Bold and italic marks are looked through, so `**"A"**` opens and closes like `"A"` does.
 */
export const typo = (text) =>
  text
    .replace(/"/g, (_, at) => {
      let before = at - 1;
      while (before >= 0 && text[before] === '*') before -= 1;
      return before < 0 || /[\s([\u2014\u2013/\u201c]/.test(text[before]) ? '\u201c' : '\u201d';
    })
    .replace(/(\p{L})'(\p{L})/gu, '$1\u2019$2');

export function inline(raw) {
  const text = typo(raw);
  const out = [];
  const marks = /\*\*(.+?)\*\*|\*(?!\s)([^*]+?)(?<!\s)\*/g;
  let last = 0;
  for (let m = marks.exec(text); m; m = marks.exec(text)) {
    if (m.index > last) out.push({ t: 'text', v: text.slice(last, m.index) });
    out.push(m[1] !== undefined ? { t: 'b', v: m[1] } : { t: 'i', v: m[2] });
    last = marks.lastIndex;
  }
  if (last < text.length) out.push({ t: 'text', v: text.slice(last) });
  return out;
}

const PRACTICE = /^\[\[pratique:([\w-]+)\|(.+)\]\]$/;
const LINES = /^\[\[linhas:(\d+)\]\]$/;
const startsBlock = (line) => /^(#{1,3} |- |\d+\. |> ?|\||\[\[|---+$)/.test(line);
const cells = (line) => line.replace(/^\||\|$/g, '').split('|').map((c) => inline(c.trim()));

export function parseBook(markdown) {
  const lines = markdown.replace(/\r\n?/g, '\n').split('\n');
  const book = { title: '', intro: [], chapters: [] };
  let blocks = book.intro;
  let i = 0;

  const takeWhile = (test) => {
    const taken = [];
    while (i < lines.length && test(lines[i])) taken.push(lines[i++]);
    return taken;
  };

  /** List items; indented lines continue the item above. */
  const list = (type, marker) => {
    const items = [];
    for (const line of takeWhile((l) => marker.test(l) || (/^\s{2,}\S/.test(l) && items.length >= 0))) {
      if (marker.test(line)) items.push(line.replace(marker, ''));
      else items[items.length - 1] += ` ${line.trim()}`;
    }
    blocks.push({ type, items: items.map(inline) });
  };

  while (i < lines.length) {
    const line = lines[i];
    let match;
    if (!line.trim()) i += 1;
    else if ((match = line.match(/^# (.+)/))) {
      book.title = typo(match[1].trim());
      i += 1;
    } else if ((match = line.match(/^## (.+)/))) {
      const chapter = { title: typo(match[1].trim()), blocks: [] };
      book.chapters.push(chapter);
      blocks = chapter.blocks;
      i += 1;
    } else if ((match = line.match(/^### (.+)/))) {
      blocks.push({ type: 'h3', text: inline(match[1].trim()) });
      i += 1;
    } else if ((match = line.match(PRACTICE))) {
      blocks.push({ type: 'practice', id: match[1], label: typo(match[2]) });
      i += 1;
    } else if ((match = line.match(LINES))) {
      blocks.push({ type: 'lines', count: Number(match[1]) });
      i += 1;
    } else if (/^---+$/.test(line.trim())) {
      blocks.push({ type: 'hr' });
      i += 1;
    } else if (line.startsWith('|')) {
      const [head, , ...rows] = takeWhile((l) => l.startsWith('|'));
      blocks.push({ type: 'table', head: cells(head), rows: rows.map(cells) });
    } else if (/^> ?/.test(line)) {
      const text = takeWhile((l) => /^> ?/.test(l)).map((l) => l.replace(/^> ?/, '')).join(' ');
      blocks.push({ type: 'quote', text: inline(text.trim()) });
    } else if (/^- /.test(line)) list('ul', /^- /);
    else if (/^\d+\. /.test(line)) list('ol', /^\d+\. /);
    else {
      const text = [lines[i++], ...takeWhile((l) => l.trim() && !startsBlock(l))].join(' ');
      blocks.push({ type: 'p', text: inline(text.trim()) });
    }
  }
  return book;
}

/** Class of a table: three or more columns turn into labeled cards on a phone. The name must not be one that another CSS rule styles on its own. */
export const tableClass = (columns) => (columns >= 3 ? 'table-cards' : '');
