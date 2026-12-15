// The ebooks: written in ebooks/<id>.md, built into downloads/<id>.pdf and .epub by tools/build-ebooks.mjs.
// "ink" is the text color that reads well on the cover color.

export const EBOOKS = [
  {
    id: 'polvo-criativo',
    title: 'O Polvo Criativo',
    subtitle: 'Oito braços para pensar em paralelo',
    about: 'As técnicas do app num guia só: lista relâmpago, seis chapéus, SCAMPER, provocação PO e um ritual de 15 minutos.',
    minutes: 13,
    color: '#19A7B0',
    ink: '#10163A',
    track: 'criatividade',
  },
  {
    id: 'oceano-faminto',
    title: 'Oceano Faminto',
    subtitle: 'Como achar uma oportunidade que vale a pena',
    about: 'Escolher o mercado antes do produto, reconhecer uma dor que paga e testar a ideia gastando pouco.',
    minutes: 10,
    color: '#1D4E89',
    ink: '#FFFFFF',
    track: 'negocios',
    note: 'Guia não oficial, inspirado nas ideias públicas de Alex Hormozi. Sem vínculo com o autor.',
  },
  {
    id: 'oferta',
    title: 'A Oferta Que Ninguém Ignora',
    subtitle: 'Criar o produto, se destacar e cobrar bem',
    about: 'Equação do valor, do sonho ao pacote, nome que diz para quem é, preço, garantia, bônus e a segunda venda.',
    minutes: 13,
    color: '#FF6B57',
    ink: '#10163A',
    track: 'negocios',
    note: 'Guia não oficial, inspirado nas ideias públicas de Alex Hormozi. Sem vínculo com o autor.',
  },
  {
    id: 'alo',
    title: 'Alô, Tem um Minuto?',
    subtitle: 'Prospectar, ligar e fechar',
    about: 'Quatro caminhos até o cliente, isca honesta, abordagem fria, regra dos 100, ligação, perguntas, objeções e fechamento.',
    minutes: 16,
    color: '#FFC93C',
    ink: '#10163A',
    track: 'negocios',
    note: 'Guia não oficial, inspirado nas ideias públicas de Alex Hormozi. Sem vínculo com o autor.',
  },
  {
    id: 'piada',
    title: 'Como uma Piada Funciona',
    subtitle: 'Oficina de comédia para rir e inventar',
    about: 'Montagem e soco, corte, duplo sentido, detalhe, comparação, observação, persona, callback, tags e o seu primeiro set.',
    minutes: 13,
    color: '#B0457B',
    ink: '#FFFFFF',
    track: 'piadas',
  },
  {
    id: 'roube',
    title: 'Depois de Ler: Roube Como um Artista',
    subtitle: 'Guia de prática com exercícios',
    about: 'Para quem já leu o livro de Austin Kleon: as dez ideias, explicadas de novo, cada uma com exercício e prática.',
    minutes: 14,
    color: '#10163A',
    ink: '#FFC93C',
    track: 'artista',
    note: 'Guia não oficial para quem leu o livro. Sem vínculo com o autor nem com a editora. Não reproduz o texto original.',
  },
];

export const ebookById = (id) => EBOOKS.find((book) => book.id === id);
export const ebooksOfTrack = (trackId) => EBOOKS.filter((book) => book.track === trackId);
