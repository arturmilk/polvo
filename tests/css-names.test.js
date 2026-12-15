import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { blackoutClass } from '../js/core/play.js';
import { tableClass } from '../js/core/markdown.js';

// A class a component sets for itself must not be one that some rule already styles on its own: the rule
// would hit the component too. That happened twice (".keep" turned a paragraph into a 1100px row, ".stack"
// pulled table headers away from their columns), and neither shows up in a unit test of the logic.
const dir = join(fileURLToPath(new URL('..', import.meta.url)), 'css');
const css = readdirSync(dir).filter((f) => f.endsWith('.css')).map((f) => readFileSync(join(dir, f), 'utf8')).join('\n');

/** True when some rule starts with this class, like the ".stack" and ".keep" utilities do (".a .stack" does not count). */
const styledAlone = (name) => new RegExp(`(^|[,{}])\\s*\\.${name}(?![\\w-])`, 'm').test(css);

test('the check sees the utilities that caused trouble', () => {
  assert.ok(styledAlone('stack'), 'the .stack utility is in base.css');
  assert.ok(styledAlone('keep'), 'the .keep star button is in screens.css');
  assert.ok(!styledAlone('blackout-no-such-class'));
});

test('the blackout modes use class names that no other rule styles on its own', () => {
  for (const mode of ['cut', 'keep']) {
    const [base, modifier, ...rest] = blackoutClass(mode).split(' ');
    assert.equal(base, 'blackout');
    assert.equal(rest.length, 0);
    assert.ok(!styledAlone(modifier), `.${modifier} is styled by itself somewhere in the CSS`);
    assert.ok(css.includes(`.blackout.${modifier}`), `.blackout.${modifier} has no rule of its own`);
  }
});

test('wide tables get a class of their own, narrow ones none', () => {
  assert.equal(tableClass(1), '');
  assert.equal(tableClass(2), '');
  const wide = tableClass(3);
  assert.ok(wide, 'three columns need the cards layout on a phone');
  assert.equal(tableClass(6), wide);
  assert.ok(!styledAlone(wide), `.${wide} is styled by itself somewhere in the CSS`);
  assert.ok(css.includes(`.reading .${wide}`), `.reading .${wide} has no rule of its own`);
});
