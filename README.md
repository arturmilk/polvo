# Polvo: ginásio de ideias

App para treinar ideias de **histórias, piadas e negócios** todo dia, com jogo no estilo Duolingo. Tem 4 trilhas, 67 fases e **6 guias para ler no app ou baixar em PDF e EPUB**. Sem conta, sem servidor e sem IA: suas ideias ficam no seu aparelho.

## Instalar no Android

Endereço do app: **https://arturmilk.github.io/polvo/**

1. No celular, abra o endereço no Chrome.
2. Menu ⋮ → **Instalar app** (em alguns celulares, **Adicionar à tela inicial** → **Instalar**). Escolha instalar, não "criar atalho": só o app instalado entra no Compartilhar.
3. Abra pelo ícone. Depois da primeira abertura funciona sem internet.

Instalado, o Polvo entra no **Compartilhar** de outros apps (o texto vai direto para o seu banco de ideias), e segurar o ícone mostra atalhos: capturar ideia, desafio do dia e colisor.

O site sai pelo GitHub Pages direto do ramo `main`: cada `git push` atualiza o endereço em um ou dois minutos.

## Testar no computador

Precisa do [Node.js](https://nodejs.org) (testado no 24). Na pasta do projeto:

```
node tools/serve.mjs
```

Abra `http://localhost:5178`.

Com `node tools/serve.mjs 5178 --lan` dá para abrir no celular pelo mesmo Wi-Fi, mas assim não instala nem funciona sem internet, porque é `http`.

## Como se usa

| Aba | O que tem |
|---|---|
| **Mergulho** | As 4 trilhas (troque pelas abas no topo), os guias da trilha, o desafio do dia, a fase pausada e as missões da vida real |
| **Oficina** | Colisor de ideias, sala dos seis chapéus, **simulador de ligação**, **biblioteca**, conselho dos doidos, casamento de ideias, garrafas na praia, abismo sem fim |
| **Capturar (+)** | Guarda uma ideia em segundos |
| **Ideias** | Seu banco; marque as boas |
| **Evolução** | Fluência, persistência, flexibilidade, elaboração e originalidade, semana contra semana |

A regra que manda em tudo é **o mergulho**: quanto mais ideias no mesmo exercício, mais fundo você desce e mais cada uma vale.

| Ideias | Zona | XP |
|---|---|---|
| 1 a 3 | Superfície | x1 |
| 4 a 6 | Recife | x1,5 |
| 7 a 10 | Mar aberto | x2 |
| 11 ou mais | Abismo | x3 |

## Trilhas e guias

| Trilha | Fases | Guia |
|---|---|---|
| **Criar** | 30, em 6 zonas | O Polvo Criativo |
| **Negócios** | 17: achar a oportunidade, montar a oferta, prospectar e ligar | Oceano Faminto · A Oferta Que Ninguém Ignora · Alô, Tem um Minuto? |
| **Piadas** | 10 | Como uma Piada Funciona |
| **Ateliê** | 10, para quem já leu *Roube como um artista* | Depois de Ler: Roube Como um Artista |

Cada fase tem de 6 a 10 passos (uns 8 minutos) e mistura 17 tipos de exercício: explicação curta, pergunta, ordenar, ligar pares, completar, cortar palavras, reescrever, desenhar, ligação simulada, listas de ideias e uma **missão para fazer fora do app** (25 XP quando você marca como feita). Dá para pausar no meio e voltar do mesmo ponto, pela tela inicial.

Os guias abrem dentro do app, lembram onde você parou, guardam suas anotações no banco de ideias e quase todo capítulo tem botões que abrem a fase certa para praticar na hora. Em **Biblioteca → guia → ícone de baixar** saem em **PDF** (para o celular ou para imprimir e preencher) e **EPUB** (para o app de livros); os arquivos ficam em `downloads/` e abrem sem internet.

Os textos são **originais, escritos para este app**. Os de negócios são estudos inspirados nas ideias que Alex Hormozi ensina em público, e o do Ateliê é um guia de prática para quem já leu *Roube como um artista*, de Austin Kleon. **Não são oficiais, não têm vínculo com eles nem com as editoras e não reproduzem os livros**: para o conteúdo completo, vá aos originais. Os personagens dos exemplos e do simulador de ligação são inventados; marcas e autores citados aparecem só como referência.

## Seus dados

Ficam só no navegador do aparelho. **Limpar os dados do Chrome apaga tudo**, então de vez em quando use **Ajustes → Salvar uma cópia**. Para mudar de celular: instale no novo, passe pelas boas-vindas e use **Ajustes → Restaurar de uma cópia**.

Os outros apps publicados em `arturmilk.github.io` dividem o mesmo armazenamento do navegador. Limpar os dados desse site, ou um "apagar tudo" de um deles, pode levar as ideias junto.

Não há notificações, porque não existe servidor. Em **Ajustes → Criar lembrete diário na agenda** o app abre um evento diário na Google Agenda para você escolher o horário e salvar.

As fontes vêm do Google Fonts na primeira abertura e ficam guardadas.

## Para mexer no código

```
js/core     regras: pontos, ofensiva, níveis, métricas, retomada de fase (com testes)
js/data     conteúdo: trilhas (tracks/), geradores, cenários de ligação, conquistas, loja
js/screens  telas; exercises/ guarda os tipos de exercício
js/ui       componentes, mascote, sons, roteador
ebooks      texto dos guias em Markdown (a fonte)
downloads   PDF e EPUB gerados a partir de ebooks/
tools       servidor local e geradores
tests       testes
```

- Testes: `node --test`
- Mexeu num guia? Gere os arquivos de novo: `node tools/build-ebooks.mjs` (um só: `node tools/build-ebooks.mjs oferta`; só EPUB: `--epub`, só PDF: `--pdf`). O PDF usa o Edge ou o Chrome sem janela (outro navegador: variável `BROWSER`). Os resultados vão para o repositório, porque o site não tem etapa de build.
- Refazer os ícones: `python tools/make_icons.py` (precisa do Pillow)
- **Mudou algo depois de publicar? Aumente `VERSION` em `sw.js`**, senão o celular continua na versão antiga. Arquivo novo também entra na lista `SHELL` (um teste avisa se faltar).

As decisões de design estão em [docs/design.md](docs/design.md).
