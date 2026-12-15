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

- **Trilha** com 6 zonas e 30 lições, depois um abismo sem fim.
- **XP, níveis, ofensiva, boias** (protegem a ofensiva), **pérolas**, loja de chapéus.
- **Meta diária**, baú ao bater a meta, **desafio do dia**, conquistas.
- **Correnteza:** no meio de um exercício surge uma regra nova.
- **Rival fantasma:** você de 7 dias atrás.
- **Garrafas:** ideias antigas voltam à praia para serem transformadas.
- **Evolução:** fluência, persistência, flexibilidade, elaboração, originalidade.

## Oficina (gerar ideias de verdade)

Colisor (caça-níquel de premissas), Seis Chapéus (pensamento paralelo de Edward de
Bono, para uma ideia sua), Conselho e provocações (PO), Casamento de ideias,
captura rápida e receber textos compartilhados de outros apps.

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
js/core    regras puras e testadas (pontos, ofensiva, níveis, métricas)
js/data    conteúdo em português e currículo
js/ui      componentes, mascote, som, roteador
js/screens telas
tests      node --test
```

Dados em `localStorage`, com exportar e importar em JSON.
