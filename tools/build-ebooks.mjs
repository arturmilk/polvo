// Builds the downloadable ebooks: ebooks/<id>.md -> downloads/<id>.pdf and downloads/<id>.epub
//
//   node tools/build-ebooks.mjs            every book
//   node tools/build-ebooks.mjs alo roube  only those
//   node tools/build-ebooks.mjs --epub     only the EPUBs (no browser needed)
//
// No dependencies. The PDF is printed by a headless Edge or Chrome (set BROWSER to use another one);
// the EPUB is zipped here, with Node's own zlib. Commit the results: the site has no build step.
import { execFile } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync } from 'node:fs';
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { promisify } from 'node:util';
import zlib from 'node:zlib';
import { parseBook } from '../js/core/markdown.js';
import { EBOOKS } from '../js/data/ebooks.js';

const run = promisify(execFile);
const root = fileURLToPath(new URL('..', import.meta.url));
const args = process.argv.slice(2);
const only = args.filter((a) => !a.startsWith('--'));
const wantPdf = !args.includes('--epub');
const wantEpub = !args.includes('--pdf');

// ---------- text ----------

const esc = (text) => String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const inlineHtml = (segments) => segments.map((s) => (s.t === 'b' ? `<strong>${esc(s.v)}</strong>` : s.t === 'i' ? `<em>${esc(s.v)}</em>` : esc(s.v))).join('');

function blockHtml(b) {
  switch (b.type) {
    case 'p': return `<p>${inlineHtml(b.text)}</p>`;
    case 'h3': return `<h3>${inlineHtml(b.text)}</h3>`;
    case 'ul':
    case 'ol': return `<${b.type}>${b.items.map((item) => `<li>${inlineHtml(item)}</li>`).join('')}</${b.type}>`;
    case 'quote': return `<blockquote><p>${inlineHtml(b.text)}</p></blockquote>`;
    case 'hr': return '<hr/>';
    case 'lines': return `<div class="lines">${'<i></i>'.repeat(b.count)}</div>`;
    case 'practice': return `<p class="practice"><small>Pratique no app</small><span>${esc(b.label)}</span></p>`;
    case 'table': {
      const head = `<tr>${b.head.map((c) => `<th>${inlineHtml(c)}</th>`).join('')}</tr>`;
      const rows = b.rows.map((row) => `<tr${row.every((c) => !c.length) ? ' class="blank"' : ''}>${row.map((c) => `<td>${inlineHtml(c)}</td>`).join('')}</tr>`);
      return `<table><thead>${head}</thead><tbody>${rows.join('')}</tbody></table>`;
    }
    default: throw new Error(`unknown block ${b.type}`);
  }
}

const blocksHtml = (blocks) => blocks.map(blockHtml).join('\n');

// ---------- the cover (shared by the PDF and the EPUB picture) ----------

async function mascot() {
  const svg = await readFile(join(root, 'icons', 'icon.svg'));
  return `data:image/svg+xml;base64,${svg.toString('base64')}`;
}

function coverHtml(info, icon) {
  return `<section class="cover" style="background:${info.color};color:${info.ink}">
  <img class="mark" src="${icon}" alt="" width="64" height="64"/>
  <div class="titles">
    <h1>${esc(info.title)}</h1>
    <p class="sub">${esc(info.subtitle)}</p>
  </div>
  <div class="foot">
    <p>Polvo, ginásio de ideias</p>
    ${info.note ? `<p class="note">${esc(info.note)}</p>` : ''}
  </div>
</section>`;
}

const COVER_CSS = `
.cover{box-sizing:border-box;width:100mm;height:178mm;padding:15mm 12mm 13mm;display:flex;flex-direction:column;justify-content:space-between;font-family:'Segoe UI',Arial,sans-serif;break-after:page;page-break-after:always}
.cover .mark{width:17mm;height:17mm;border-radius:4mm}
.cover h1{font-size:25pt;line-height:1.04;margin:0 0 4mm;letter-spacing:-.01em}
.cover .sub{font-size:12.5pt;line-height:1.3;margin:0;opacity:.92}
.cover .foot p{margin:0;font-size:8.5pt;font-weight:600}
.cover .foot .note{margin-top:2mm;font-weight:400;font-size:7.5pt;line-height:1.35;opacity:.85}
`;

// ---------- the PDF ----------

const PRINT_CSS = `
@page{size:100mm 178mm;margin:13mm 10mm 15mm;@bottom-center{content:counter(page);font:8pt 'Segoe UI',Arial,sans-serif;color:#6B7280}}
@page :first{margin:0;@bottom-center{content:none}}
*{box-sizing:border-box}
html{-webkit-print-color-adjust:exact;print-color-adjust:exact}
body{margin:0;font:10.5pt/1.55 Cambria,Georgia,'Times New Roman',serif;color:#10163A;orphans:3;widows:3}
h1,h2,h3,.kicker,.practice,th,.toc li,.closing h2{font-family:'Segoe UI',Arial,sans-serif}
.kicker{margin:0 0 1.5mm;font-size:8.5pt;font-weight:600;color:#4B5563}
h2{font-size:18pt;line-height:1.12;margin:0 0 5mm;letter-spacing:-.01em;break-after:avoid}
h3{font-size:11.5pt;line-height:1.25;margin:5mm 0 1.5mm;break-after:avoid}
p{margin:0 0 3mm}
ul,ol{margin:0 0 3mm;padding-left:5.5mm}
li{margin:0 0 1.4mm}
strong{font-weight:700}
.chapter{break-before:page;page-break-before:always}
blockquote{margin:0 0 3.5mm;padding:2.2mm 3mm;border-left:1.6mm solid var(--accent);background:#F3F6F8;border-radius:0 2mm 2mm 0;break-inside:avoid}
blockquote p{margin:0;font-size:10pt}
table{width:100%;border-collapse:collapse;margin:1mm 0 4mm;font:8pt/1.35 'Segoe UI',Arial,sans-serif;break-inside:auto}
th,td{border:.3pt solid #9CA3AF;padding:1.4mm 1.6mm;text-align:left;vertical-align:top}
th{background:#E4F6F4;font-weight:700}
tr{break-inside:avoid}
tr.blank td{height:8.5mm}
.lines{margin:1mm 0 4mm;break-inside:avoid}
.lines i{display:block;height:7.6mm;border-bottom:.4pt solid #9CA3AF}
.practice{margin:0 0 4mm;padding:2mm 3mm;border:.6pt solid #10163A;border-radius:2mm;background:#FFF8E1;break-inside:avoid;display:flex;flex-direction:column;font-size:10pt}
.practice small{font-size:7.5pt;font-weight:400;color:#4B5563}
.practice span{font-weight:700}
.tocbox{break-inside:avoid}
.toc{margin:0 0 5mm;padding-left:5.5mm;font-size:10pt}
.toc li{margin:0 0 1.8mm}
.closing{break-before:page;page-break-before:always}
.closing h2{font-size:16pt}
${COVER_CSS}
`;

function bookHtml(info, book, icon) {
  const chapters = book.chapters
    .map((c, i) => `<section class="chapter"><p class="kicker">Capítulo ${i + 1}</p><h2>${esc(c.title)}</h2>\n${blocksHtml(c.blocks)}</section>`)
    .join('\n');
  const toc = book.chapters.map((c) => `<li>${esc(c.title)}</li>`).join('');
  return `<!doctype html>
<html lang="pt-BR"><head><meta charset="utf-8"><title>${esc(info.title)}</title>
<style>:root{--accent:${info.color}}${PRINT_CSS}</style></head><body>
${coverHtml(info, icon)}
<section class="intro"><h2>Antes de começar</h2>\n${blocksHtml(book.intro)}\n<div class="tocbox"><h3>Neste guia</h3><ol class="toc">${toc}</ol></div></section>
${chapters}
<section class="closing"><h2>Continue no Polvo</h2>
<p>Abra o app Polvo e toque em Biblioteca para voltar a este guia a qualquer hora, sem internet. Cada caixa "Pratique no app" aponta para uma fase: procure o nome dela na trilha correspondente.</p>
<p>Texto e exemplos escritos pelo Polvo. ${info.note ? esc(info.note) : 'Todos os exemplos são originais.'}</p>
</section></body></html>`;
}

function findBrowser() {
  const candidates = [
    process.env.BROWSER,
    'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
    'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
    '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/usr/bin/microsoft-edge',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
  ];
  return candidates.find((path) => path && existsSync(path));
}

async function headless(browser, extra, url) {
  const profile = await mkdtemp(join(tmpdir(), 'polvo-browser-'));
  try {
    await run(browser, ['--headless', '--disable-gpu', '--hide-scrollbars', '--no-first-run', '--no-default-browser-check', '--disable-extensions', `--user-data-dir=${profile}`, ...extra, url], { timeout: 180000, windowsHide: true });
  } finally {
    await rm(profile, { recursive: true, force: true });
  }
}

async function buildPdf(browser, info, book, icon, work, out) {
  const html = join(work, `${info.id}.html`);
  await writeFile(html, bookHtml(info, book, icon));
  await headless(browser, [`--print-to-pdf=${out}`, '--no-pdf-header-footer'], pathToFileURL(html).href);
}

async function buildCoverPng(browser, info, icon, work) {
  const html = join(work, `${info.id}-cover.html`);
  const png = join(work, `${info.id}-cover.png`);
  // The printed cover is 100 x 178 mm (378 x 673 px); zoom it to a 600 px wide picture.
  await writeFile(html, `<!doctype html><meta charset="utf-8"><style>${COVER_CSS}html,body{margin:0}.cover{zoom:1.5873}</style>${coverHtml(info, icon)}`);
  await headless(browser, [`--screenshot=${png}`, '--window-size=600,1068', '--force-device-scale-factor=1'], pathToFileURL(html).href);
  return readFile(png);
}

// ---------- the EPUB ----------

const EPUB_CSS = `body{font-family:serif;line-height:1.55;margin:0 5%}
h1,h2,h3{font-family:sans-serif;line-height:1.2}
h2{margin:1.2em 0 .6em}
.kicker{margin:1.5em 0 0;font-family:sans-serif;font-size:.85em;color:#4B5563}
blockquote{margin:1em 0;padding:.4em .9em;border-left:.4em solid #19A7B0;background:#F3F6F8}
blockquote p{margin:.3em 0}
table{border-collapse:collapse;width:100%;margin:1em 0;font-size:.85em}
th,td{border:1px solid #9CA3AF;padding:.3em .4em;text-align:left;vertical-align:top}
th{background:#E4F6F4}
tr.blank td{height:2em}
.lines i{display:block;height:1.9em;border-bottom:1px solid #9CA3AF}
.practice{margin:1em 0;padding:.5em .8em;border:1px solid #10163A;border-radius:.4em;background:#FFF8E1}
.practice small{display:block;font-size:.75em;color:#4B5563}
.practice span{font-weight:bold}
.cover{text-align:center;margin:0}
.cover img{max-width:100%;max-height:100%}`;

const xhtml = (title, body, { cover = false } = {}) => `<?xml version="1.0" encoding="utf-8"?>
<!DOCTYPE html>
<html xmlns="http://www.w3.org/1999/xhtml" xmlns:epub="http://www.idpf.org/2007/ops" lang="pt-BR" xml:lang="pt-BR">
<head><meta charset="utf-8"/><title>${esc(title)}</title><link rel="stylesheet" type="text/css" href="style.css"/></head>
<body${cover ? ' class="cover"' : ''}>
${body}
</body>
</html>
`;

const uuidFor = (id) => {
  const h = createHash('sha1').update(`polvo:${id}`).digest('hex');
  return `${h.slice(0, 8)}-${h.slice(8, 12)}-5${h.slice(13, 16)}-a${h.slice(17, 20)}-${h.slice(20, 32)}`;
};

function buildEpubFiles(info, book, coverPng, builtAt) {
  const uuid = uuidFor(info.id);
  const chapterFiles = book.chapters.map((c, i) => ({
    name: `chap-${i + 1}.xhtml`,
    title: c.title,
    data: xhtml(c.title, `<p class="kicker">Capítulo ${i + 1}</p><h2>${esc(c.title)}</h2>\n${blocksHtml(c.blocks)}`),
  }));
  const front = { name: 'intro.xhtml', title: 'Antes de começar', data: xhtml('Antes de começar', `<h1>${esc(info.title)}</h1><p><em>${esc(info.subtitle)}</em></p>\n${info.note ? `<p><small>${esc(info.note)}</small></p>` : ''}\n${blocksHtml(book.intro)}`) };
  const pages = [front, ...chapterFiles];
  const coverPage = coverPng ? { name: 'cover.xhtml', title: 'Capa', data: xhtml(info.title, '<img src="cover.png" alt="Capa"/>', { cover: true }) } : null;

  const nav = xhtml('Sumário', `<nav epub:type="toc" id="toc"><h1>Sumário</h1><ol>${pages.map((p) => `<li><a href="${p.name}">${esc(p.title)}</a></li>`).join('')}</ol></nav>`);
  const ncx = `<?xml version="1.0" encoding="utf-8"?>
<ncx xmlns="http://www.daisy.org/z3986/2005/ncx/" version="2005-1"><head><meta name="dtb:uid" content="urn:uuid:${uuid}"/><meta name="dtb:depth" content="1"/><meta name="dtb:totalPageCount" content="0"/><meta name="dtb:maxPageNumber" content="0"/></head>
<docTitle><text>${esc(info.title)}</text></docTitle>
<navMap>${pages.map((p, i) => `<navPoint id="n${i + 1}" playOrder="${i + 1}"><navLabel><text>${esc(p.title)}</text></navLabel><content src="${p.name}"/></navPoint>`).join('')}</navMap></ncx>
`;
  const manifest = [
    '<item id="nav" href="nav.xhtml" media-type="application/xhtml+xml" properties="nav"/>',
    '<item id="ncx" href="toc.ncx" media-type="application/x-dtbncx+xml"/>',
    '<item id="css" href="style.css" media-type="text/css"/>',
    ...(coverPage ? ['<item id="cover-page" href="cover.xhtml" media-type="application/xhtml+xml"/>', '<item id="cover-image" href="cover.png" media-type="image/png" properties="cover-image"/>'] : []),
    ...pages.map((p, i) => `<item id="p${i + 1}" href="${p.name}" media-type="application/xhtml+xml"/>`),
  ];
  const spine = [...(coverPage ? ['<itemref idref="cover-page" linear="yes"/>'] : []), ...pages.map((_, i) => `<itemref idref="p${i + 1}"/>`)];
  const opf = `<?xml version="1.0" encoding="utf-8"?>
<package xmlns="http://www.idpf.org/2007/opf" version="3.0" unique-identifier="bookid" xml:lang="pt-BR">
<metadata xmlns:dc="http://purl.org/dc/elements/1.1/">
<dc:identifier id="bookid">urn:uuid:${uuid}</dc:identifier>
<dc:title>${esc(info.title)}: ${esc(info.subtitle)}</dc:title>
<dc:creator>Polvo, ginásio de ideias</dc:creator>
<dc:language>pt-BR</dc:language>
<dc:description>${esc(info.about)}</dc:description>
<meta property="dcterms:modified">${builtAt}</meta>
${coverPage ? '<meta name="cover" content="cover-image"/>' : ''}
</metadata>
<manifest>
${manifest.join('\n')}
</manifest>
<spine toc="ncx">
${spine.join('\n')}
</spine>
</package>
`;
  const container = `<?xml version="1.0" encoding="utf-8"?>
<container version="1.0" xmlns="urn:oasis:names:tc:opendocument:xmlns:container"><rootfiles><rootfile full-path="OEBPS/content.opf" media-type="application/oebps-package+xml"/></rootfiles></container>
`;
  const text = (name, data) => ({ name, data: Buffer.from(data, 'utf8') });
  return [
    { name: 'mimetype', data: Buffer.from('application/epub+zip'), store: true },
    text('META-INF/container.xml', container),
    text('OEBPS/content.opf', opf),
    text('OEBPS/nav.xhtml', nav),
    text('OEBPS/toc.ncx', ncx),
    text('OEBPS/style.css', EPUB_CSS),
    ...(coverPage ? [text(`OEBPS/${coverPage.name}`, coverPage.data), { name: 'OEBPS/cover.png', data: coverPng, store: true }] : []),
    ...pages.map((p) => text(`OEBPS/${p.name}`, p.data)),
  ];
}

/** A zip archive made by hand: the format is small, and EPUB wants "mimetype" first and uncompressed. */
function zip(entries) {
  const DOS_DATE = ((2026 - 1980) << 9) | (1 << 5) | 1;
  const parts = [];
  const central = [];
  let offset = 0;
  for (const { name, data, store } of entries) {
    const nameBytes = Buffer.from(name, 'utf8');
    const packed = store ? data : zlib.deflateRawSync(data, { level: 9 });
    const crc = zlib.crc32(data) >>> 0;
    const method = store ? 0 : 8;

    const local = Buffer.alloc(30);
    local.writeUInt32LE(0x04034b50, 0);
    local.writeUInt16LE(20, 4);
    local.writeUInt16LE(0x0800, 6);
    local.writeUInt16LE(method, 8);
    local.writeUInt16LE(0, 10);
    local.writeUInt16LE(DOS_DATE, 12);
    local.writeUInt32LE(crc, 14);
    local.writeUInt32LE(packed.length, 18);
    local.writeUInt32LE(data.length, 22);
    local.writeUInt16LE(nameBytes.length, 26);
    local.writeUInt16LE(0, 28);
    parts.push(local, nameBytes, packed);

    const entry = Buffer.alloc(46);
    entry.writeUInt32LE(0x02014b50, 0);
    entry.writeUInt16LE(20, 4);
    entry.writeUInt16LE(20, 6);
    entry.writeUInt16LE(0x0800, 8);
    entry.writeUInt16LE(method, 10);
    entry.writeUInt16LE(0, 12);
    entry.writeUInt16LE(DOS_DATE, 14);
    entry.writeUInt32LE(crc, 16);
    entry.writeUInt32LE(packed.length, 20);
    entry.writeUInt32LE(data.length, 24);
    entry.writeUInt16LE(nameBytes.length, 28);
    entry.writeUInt32LE(offset, 42);
    central.push(entry, nameBytes);

    offset += local.length + nameBytes.length + packed.length;
  }
  const directory = Buffer.concat(central);
  const end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50, 0);
  end.writeUInt16LE(entries.length, 8);
  end.writeUInt16LE(entries.length, 10);
  end.writeUInt32LE(directory.length, 12);
  end.writeUInt32LE(offset, 16);
  return Buffer.concat([...parts, directory, end]);
}

// ---------- main ----------

const books = only.length ? EBOOKS.filter((b) => only.includes(b.id)) : EBOOKS;
if (!books.length) throw new Error(`No ebook matches: ${only.join(', ')}`);

await mkdir(join(root, 'downloads'), { recursive: true });
const work = await mkdtemp(join(tmpdir(), 'polvo-ebooks-'));
const browser = findBrowser();
if (!browser) console.warn('No Edge or Chrome found (set BROWSER): PDFs and EPUB covers will be skipped.');
const icon = await mascot();
const builtAt = `${new Date().toISOString().slice(0, 19)}Z`;

try {
  for (const info of books) {
    const book = parseBook(await readFile(join(root, 'ebooks', `${info.id}.md`), 'utf8'));
    if (wantPdf && browser) {
      await buildPdf(browser, info, book, icon, work, join(root, 'downloads', `${info.id}.pdf`));
      console.log(`${info.id}.pdf`);
    }
    if (wantEpub) {
      const cover = browser ? await buildCoverPng(browser, info, icon, work).catch(() => null) : null;
      await writeFile(join(root, 'downloads', `${info.id}.epub`), zip(buildEpubFiles(info, book, cover, builtAt)));
      console.log(`${info.id}.epub${cover ? '' : ' (no cover picture)'}`);
    }
  }
} finally {
  await rm(work, { recursive: true, force: true });
}
