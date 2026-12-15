import { h, fill } from '../ui/dom.js';
import { icon } from '../ui/icons.js';
import { mascot } from '../ui/mascot.js';
import { screenHeader } from '../ui/components.js';
import { toast } from '../ui/overlay.js';
import { sound, buzz } from '../ui/fx.js';
import { SHOP, MAX_BUOYS } from '../data/shop.js';
import { buy } from '../core/game.js';

export function shopScreen(ctx) {
  const body = h('div', { class: 'stack' });

  function paint() {
    const state = ctx.store.get();
    fill(
      body,
      h('div', { class: 'wardrobe' }, mascot({ hat: state.shop.wearing, size: 150, mood: 'happy' })),
      h('p', { class: 'balance' }, icon('pearl', 22), `${state.pearls} pérolas`),
      h('ul', { class: 'shelf' }, SHOP.map((item) => {
        const owned = item.kind === 'hat' && state.shop.owned.includes(item.id);
        const wearing = state.shop.wearing === item.id;
        const full = item.kind === 'buoy' && state.streak.freezes >= MAX_BUOYS;
        const label = wearing ? 'Em uso' : owned ? 'Usar' : full ? 'Cheio' : `${item.price}`;
        return h('li', { class: 'ware' },
          item.kind === 'hat' ? mascot({ hat: item.id, size: 64 }) : h('span', { class: 'buoy', 'aria-hidden': 'true' }),
          h('div', null,
            h('strong', null, item.name),
            item.kind === 'buoy' && h('span', { class: 'muted small' }, `${item.about} Você tem ${state.streak.freezes}.`)),
          h('button', {
            type: 'button', class: `btn small ${owned || wearing ? 'secondary' : 'pearl'}`, disabled: wearing || full,
            'aria-label': owned ? `${label} ${item.name}` : `Comprar ${item.name} por ${item.price} pérolas`,
            onclick: () => purchase(item),
          }, !owned && !full && !wearing && icon('pearl', 16), label));
      })),
      h('p', { class: 'muted small center' }, 'Pérolas vêm de mergulhos, conquistas e do baú da meta diária.'),
    );
  }

  function purchase(item) {
    const result = buy(ctx.store.get(), item.id);
    if (!result.ok) return toast(result.reason === 'perolas' ? 'Faltam pérolas. Mais um mergulho?' : 'Você já tem o máximo.');
    ctx.store.set(result.state);
    sound.pearl();
    buzz(20);
    paint();
  }

  paint();
  return { el: h('div', { class: 'page shop' }, screenHeader('Loja de pérolas', { back: () => ctx.router.back() }), body) };
}
