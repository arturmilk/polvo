import { h, fill } from '../ui/dom.js';
import { icon } from '../ui/icons.js';
import { screenHeader, segmented } from '../ui/components.js';
import { confirmSheet, toast } from '../ui/overlay.js';

export const GOALS = [['30', 'Marolinha, 30'], ['60', 'Correnteza, 60'], ['120', 'Maré alta, 120'], ['200', 'Tsunami, 200']];
export const INTERESTS = [['historias', 'Histórias'], ['piadas', 'Piadas'], ['negocios', 'Negócios'], ['artista', 'Ateliê'], ['tudo', 'De tudo']];

// A recurring Google Calendar event: a reminder that works without a server or notifications.
const reminderUrl = () => {
  const params = new URLSearchParams({ action: 'TEMPLATE', text: 'Mergulhar no Polvo (5 min de ideias)', recur: 'RRULE:FREQ=DAILY', details: location.origin + location.pathname });
  return `https://calendar.google.com/calendar/render?${params}`;
};

export function settingsScreen(ctx) {
  const body = h('div', { class: 'stack' });
  const patch = (section, values) => {
    const state = ctx.store.get();
    ctx.store.set({ ...state, [section]: { ...state[section], ...values } });
    paint();
  };

  function toggle(key, title, about) {
    const on = ctx.store.get().settings[key];
    return h('button', { type: 'button', class: 'switch', role: 'switch', 'aria-checked': String(on), onclick: () => patch('settings', { [key]: !on }) },
      h('span', null, h('strong', null, title), h('span', { class: 'muted small' }, about)), h('i', { 'aria-hidden': 'true' }));
  }

  function download() {
    const url = URL.createObjectURL(new Blob([ctx.store.export()], { type: 'application/json' }));
    const link = h('a', { href: url, download: `polvo-copia-${new Date().toISOString().slice(0, 10)}.json` });
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    toast('Cópia salva nos downloads');
  }

  const file = h('input', {
    type: 'file', accept: 'application/json,.json', hidden: true,
    onchange: async (e) => {
      const chosen = e.target.files[0];
      e.target.value = '';
      if (!chosen) return;
      const text = await chosen.text();
      confirmSheet({
        title: 'Substituir os dados deste aparelho?',
        text: 'A cópia importada toma o lugar das ideias e do progresso atuais.',
        yes: 'Importar',
        danger: true,
        onYes: () => {
          toast(ctx.store.import(text).ok ? 'Cópia restaurada' : 'Esse arquivo não é uma cópia do Polvo.');
          paint();
        },
      });
    },
  });

  function paint() {
    const state = ctx.store.get();
    const name = h('input', { type: 'text', class: 'field-input', maxlength: '30', autocomplete: 'given-name', 'aria-label': 'Seu nome', placeholder: 'Como o Nanquim te chama?', onchange: (e) => patch('profile', { name: e.target.value.trim() }) });
    name.value = state.profile.name;
    fill(
      body,
      h('section', null, h('h2', null, 'Seu nome'), name),
      h('section', null, h('h2', null, 'Meta diária em XP'), segmented(GOALS, String(state.profile.goal), (g) => patch('profile', { goal: Number(g) }), 'Meta diária')),
      h('section', null, h('h2', null, 'Você quer criar mais'), segmented(INTERESTS, state.profile.interest, (interest) => patch('profile', { interest }), 'Interesse')),
      h('section', { class: 'stack' },
        toggle('sound', 'Som de bolhas', 'Mais grave quanto mais fundo.'),
        toggle('haptics', 'Vibração', 'Um toque a cada ideia.'),
        toggle('chaos', 'Correnteza', 'Regras surpresa no meio de alguns mergulhos.')),
      h('section', { class: 'stack' },
        h('h2', null, 'No celular'),
        ctx.installPrompt
          ? h('button', { type: 'button', class: 'btn', onclick: () => ctx.install() }, 'Instalar o app')
          : h('p', { class: 'muted small' }, matchMedia('(display-mode: standalone)').matches ? 'O Polvo já está instalado.' : 'No Chrome do Android: menu de três pontos, depois "Instalar app" ou "Adicionar à tela inicial".'),
        h('a', { class: 'btn secondary', href: reminderUrl(), target: '_blank', rel: 'noopener' }, 'Criar lembrete diário na agenda')),
      h('section', { class: 'stack' },
        h('h2', null, 'Seus dados'),
        h('p', { class: 'muted small' }, 'Tudo fica só neste aparelho. Limpar os dados do navegador apaga as ideias, então salve uma cópia de vez em quando.'),
        h('button', { type: 'button', class: 'btn secondary', onclick: download }, icon('download', 20), 'Salvar uma cópia'),
        h('button', { type: 'button', class: 'btn secondary', onclick: () => file.click() }, 'Restaurar de uma cópia'),
        file,
        h('button', { type: 'button', class: 'btn ghost danger-text', onclick: () => confirmSheet({
          title: 'Apagar tudo?',
          text: 'Ideias, pontos e ofensiva somem deste aparelho. Não dá para desfazer.',
          yes: 'Apagar tudo',
          danger: true,
          onYes: () => {
            ctx.store.reset();
            localStorage.removeItem('polvo:resume');
            localStorage.removeItem('polvo:draft');
            ctx.router.go('#/boas-vindas', { replace: true });
          },
        }) }, 'Apagar tudo')),
      h('p', { class: 'muted small' }, 'Inspirado em Edward de Bono (Seis Chapéus e provocação PO), em J. P. Guilford (usos alternativos), no SCAMPER de Bob Eberle e na espinha da história de Kenn Adams.'),
      h('p', { class: 'muted small' }, 'As trilhas de Negócios e do Ateliê, e os guias da Biblioteca, são material de estudo não oficial, escrito com palavras e exemplos próprios a partir das ideias públicas de Alex Hormozi e do livro Roube como um artista, de Austin Kleon. Sem vínculo com os autores nem com as editoras: para o conteúdo completo, leia os originais.'),
    );
  }

  paint();
  return { el: h('div', { class: 'page settings' }, screenHeader('Ajustes', { back: () => ctx.router.back() }), body) };
}
