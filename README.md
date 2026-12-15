# Polvo: ginásio de ideias

App para treinar ideias de **histórias, piadas e negócios** todo dia, em poucos minutos, com jogo no estilo Duolingo. Sem conta, sem servidor e sem IA: suas ideias ficam no seu aparelho.

## Instalar no Android

O Chrome só instala um app que vem de um endereço `https://`. Por isso a pasta `polvo` precisa estar hospedada em algum lugar. É um site estático, sem build:

- **GitHub Pages:** suba a pasta para um repositório e ative o Pages nas configurações. No plano grátis o repositório precisa ser público.
- **Netlify Drop:** em `app.netlify.com/drop`, arraste a pasta. Crie a conta grátis para o endereço continuar no ar.

Depois, no celular:

1. Abra o endereço no Chrome.
2. Menu ⋮ → **Instalar app** (em alguns celulares, **Adicionar à tela inicial** → **Instalar**). Escolha instalar, não "criar atalho": só o app instalado entra no Compartilhar.
3. Abra pelo ícone. Depois da primeira abertura funciona sem internet.

Instalado, o Polvo entra no **Compartilhar** de outros apps (o texto vai direto para o seu banco de ideias), e segurar o ícone mostra atalhos: capturar ideia, desafio do dia e colisor.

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
| **Mergulho** | A trilha (6 zonas, 30 lições) e o desafio do dia |
| **Oficina** | Colisor de ideias, sala dos seis chapéus, conselho dos doidos, casamento de ideias, garrafas na praia, abismo sem fim |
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

## Seus dados

Ficam só no navegador do aparelho. **Limpar os dados do Chrome apaga tudo**, então de vez em quando use **Ajustes → Salvar uma cópia**. Para mudar de celular: instale no novo, passe pelas boas-vindas e use **Ajustes → Restaurar de uma cópia**.

Não há notificações, porque não existe servidor. Em **Ajustes → Criar lembrete diário na agenda** o app abre um evento diário na Google Agenda para você escolher o horário e salvar.

As fontes vêm do Google Fonts na primeira abertura e ficam guardadas.

## Para mexer no código

```
js/core     regras: pontos, ofensiva, níveis, métricas (com testes)
js/data     conteúdo: lições, perguntas, conquistas, loja
js/screens  telas
js/ui       componentes, mascote, sons, roteador
tests       testes
```

- Testes: `node --test`
- Refazer os ícones: `python tools/make_icons.py` (precisa do Pillow)
- **Mudou algo depois de publicar? Aumente `VERSION` em `sw.js`**, senão o celular continua na versão antiga. Arquivo novo também entra na lista `SHELL` (um teste avisa se faltar).

As decisões de design estão em [docs/design.md](docs/design.md).
