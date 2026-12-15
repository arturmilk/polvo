# Polvo — ginásio de ideias

Decisões de design tomadas em 2026-12-15. O pedido deixou o "como" em aberto, então
as escolhas abaixo são minhas e podem ser trocadas.

## Para que serve

Treinar a criação de **histórias, piadas e ideias de negócio** todo dia, em 3 a 5
minutos, com jogo no estilo Duolingo, e guardar o que presta.

**Sucesso:** abrir no celular vira hábito; as ideias ficam guardadas; dá para ver
evolução semana a semana; o app força a passar da primeira resposta óbvia.

**Não é:** rede social, gerador com IA, nem app com conta, anúncio ou servidor.

## Abordagens consideradas

| Caminho | Prós | Contras | Escolha |
|---|---|---|---|
| HTML/CSS/JS puro, sem build | roda em qualquer hospedagem estática, nada para atualizar | mais código de interface à mão | **sim** |
| React + Vite | componentes prontos | dependências e build para um app pessoal | não |
| Gerador com IA (chave de API) | sugestões sem fim | custa dinheiro, precisa de internet e de chave no celular | não, por ora |

## A ideia central: o mergulho

Em testes de pensamento divergente, as ideias mais originais tendem a aparecer
depois das primeiras. O jogo transforma isso em profundidade:

| Ideias no exercício | Zona | XP |
|---|---|---|
| 1 a 3 | Superfície | x1 |
| 4 a 6 | Recife | x1,5 |
| 7 a 10 | Mar aberto | x2 |
| 11+ | Abismo | x3 |

A tela escurece conforme a pessoa desce. Parar cedo é ficar no óbvio.

O mascote é o **Nanquim**, um polvo: cerca de dois terços dos neurônios de um polvo
ficam nos braços, o bicho-símbolo de pensar em paralelo.

## Mecânicas

- **4 trilhas** (Criar, Negócios, Piadas, Ateliê), 67 fases, e depois um abismo sem fim para cada uma.
- **XP, níveis, ofensiva, boias** (protegem a ofensiva), **pérolas**, loja de chapéus.
- **Meta diária**, baú ao bater a meta, **desafio do dia**, conquistas.
- **Correnteza:** no meio de um exercício surge uma regra nova.
- **Rival fantasma:** você de 7 dias atrás.
- **Garrafas:** ideias antigas voltam à praia para serem transformadas.
- **Evolução:** fluência, persistência, flexibilidade, elaboração, originalidade.

## Oficina (gerar ideias de verdade)

Colisor (caça-níquel de premissas), Seis Chapéus (pensamento paralelo de Edward de
Bono, para uma ideia sua), Conselho e provocações (PO), Casamento de ideias,
captura rápida e receber textos compartilhados de outros apps. Na segunda versão
entram o **simulador de ligação** e a **biblioteca** (abaixo).

## Segunda versão: fases mais longas, trilhas e guias

**O pedido:** as fases estavam curtas e repetitivas; faltavam guias para baixar e
conteúdo de negócios, piadas e do livro *Roube como um artista*.

**Fases.** Cada fase tem de 6 a 10 passos (uns 8 minutos) e segue um arco: uma
explicação curta, algo para decidir ou ordenar, algo para criar e uma **missão fora
do app**. Os passos vêm de 17 tipos de exercício (js/screens/exercises e dive.js),
para a mesma técnica não aparecer sempre no mesmo formato. Uma fase pausada volta do
mesmo ponto: o registro guarda a semente que gerou o conteúdo, então o passo
reaparece igual.

**Trilhas.** Cada pessoa escolhe a que quer ver, e a escolha vale também para o
abismo e para os guias mostrados. A que fica ativa vem do interesse escolhido nas
boas-vindas ou do último guia terminado.

| Trilha | Fases | De onde vem o conteúdo |
|---|---|---|
| Criar | 30 | Técnicas de criatividade já existentes, esticadas e variadas |
| Negócios | 17 | Ideias que Alex Hormozi ensina em público (oportunidade, oferta, prospecção, ligação) |
| Piadas | 10 | Estrutura da piada: expectativa, quebra, soco, tag, callback, set |
| Ateliê | 10 | Prática para quem já leu *Roube como um artista*, de Austin Kleon |

**Conteúdo de terceiros.** Só ideias, nunca texto: tudo foi escrito do zero, com
exemplos inventados, sem trechos dos livros ou dos vídeos. Os textos dizem que são
**não oficiais, sem vínculo** com os autores e mandam para os originais; isso também
está em Ajustes. A parte de ligação fala de regras do Brasil em termos gerais e
manda conferir as regras atuais.

**Guias.** Seis, escritos em Markdown (ebooks/). O leitor do app e os arquivos para
baixar saem da mesma fonte, para não divergirem: `tools/build-ebooks.mjs` gera o PDF
(Edge ou Chrome sem janela, páginas de celular) e o EPUB (zip feito à mão, sem
dependências). Os arquivos entram no repositório, porque o site não tem build, e o
service worker guarda tudo para ler sem internet.

**Simulador de ligação.** Conversa com personagens inventados: cada resposta recebe
nota e motivo, e a ligação perfeita rende conquista. As respostas são uma árvore
escrita à mão, não IA: dá o mesmo resultado sempre e funciona sem internet.

**Missões.** Ao aceitar uma missão, ela fica na tela inicial e paga 25 XP quando a
pessoa marca como feita. O app não tem como conferir, então a regra é a confiança.

## Visual

- **Cores:** tinta `#10163A`, coral `#FF6B57`, espuma `#E4F6F4`, turquesa `#19A7B0`,
  oceano `#1D4E89`, pérola `#FFC93C`. As seis cores dos chapéus só aparecem com o
  significado de cada chapéu.
- **Tipos:** Bricolage Grotesque (títulos) e Atkinson Hyperlegible (texto).
- **Assinatura:** a profundidade. A trilha é uma descida em faixas de mar, e o
  exercício escurece a cada ideia. O resto fica quieto.
- **Evitado:** clima de clone do Duolingo (sem verde, sem coruja), cartões iguais em
  grade, sombras cinzas, rótulos em caixa alta.

## Estrutura

```
js/core    regras puras e testadas (pontos, ofensiva, níveis, métricas, retomada)
js/data    conteúdo em português e currículo (tracks/ tem uma trilha por arquivo)
js/ui      componentes, mascote, som, roteador
js/screens telas (exercises/ tem os tipos de exercício)
ebooks     fonte dos guias, em Markdown
downloads  PDF e EPUB gerados
tools      servidor local e geradores
tests      node --test
```

Nomes de classe: um modificador não pode ter o nome de um utilitário que já tem regra
propria (`.stack`, `.keep`); a regra pegaria o componente tambem. `tests/css-names.test.js` vigia isso.

Dados em `localStorage`, com exportar e importar em JSON.
