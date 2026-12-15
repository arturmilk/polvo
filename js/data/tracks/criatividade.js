// Trail 1, creativity: six sea zones with five lessons each.
// Lesson ids are part of saved progress: never renumber them.
import { pick, sample } from '../../core/rng.js';
import * as B from '../banks.js';
import * as g from '../generators.js';
import { lesson, learn, quiz, sort, match, order, fill, list, flip, fields, hats, rate, rewrite, blackout, sketch, choose, mission } from '../steps.js';

const zone = (id, name, theme, depth, lessons) => ({ id, name, theme, depth, lessons });

const superficie = zone('superficie', 'Superfície', 'Soltar a cuca', '0 a 200 m', [
  lesson('1-1', 'Primeiro mergulho', 'usos', 'livre', 'Quantidade vem antes de qualidade. As primeiras respostas são as que todo mundo daria.', [
    learn('Quantidade primeiro', [
      'Criar e julgar ao mesmo tempo é dirigir com o freio puxado. No mergulho, primeiro você **despeja** ideias. Só depois escolhe.',
      'Alex Osborn, que popularizou o **brainstorming**, pedia quatro coisas: adiar o julgamento, buscar quantidade, aceitar o estranho e combinar ideias.',
    ], 'Para um clipe de papel, as primeiras costumam ser prender folha, abrir o chip e marcar página. A décima já pode ser brinco de emergência.'),
    quiz('Numa chuva de ideias, o que fazer primeiro?', ['Julgar cada ideia na hora', 'Juntar muitas e julgar depois', 'Esperar a ideia perfeita'], 1, 'Julgar enquanto cria trava a criação. Primeiro abra, depois escolha.'),
    g.uses({ min: 3, goal: 6 }),
    sort('Abrir o leque ou escolher?', ['Abrir', 'Escolher'], [
      ['Anotar a ideia mais boba que aparecer', 0, 'Ideia boba costuma ser degrau para a boa.'],
      ['Riscar as que custam caro demais', 1, 'Cortar é escolher.'],
      ['Pedir mais dez antes de comentar', 0, 'Quantidade vem antes do julgamento.'],
      ['Marcar as três favoritas', 1, 'Escolher é o segundo tempo.'],
      ['Somar a sua ideia à de outra pessoa', 0, 'Combinar ainda é abrir.'],
      ['Comparar duas e ficar com uma', 1, 'Comparar reduz o leque.'],
      ['Trocar o público de uma ideia já anotada', 0, 'Variar uma ideia cria outra.'],
      ['Separar o que dá para testar amanhã', 1, 'É um filtro de escolha.'],
    ]),
    g.lightning({ min: 3, goal: 7 }),
    choose(),
    mission('Conte para alguém o uso mais estranho que você inventou hoje', 'Ande pela casa e invente um novo uso para três objetos', 'Anote um problema pequeno do seu dia e três gambiarras para ele', 'Escolha um objeto do bolso e invente dez usos no caminho'),
  ]),
  lesson('1-2', 'Relâmpago', 'lista', 'livre', 'Com o relógio correndo, o crítico interno não tem tempo de falar.', [
    learn('O relógio cala o crítico', [
      'Pressa bem usada ajuda: sem tempo de polir, a mão anota o que viria a ser censurado.',
      'Se travar, mude a pergunta por dentro: “e para uma criança?”, “e sem dinheiro nenhum?”, “e se fosse gigante?”.',
    ]),
    match('Cada regra evita um tropeço', [
      ['Adiar o julgamento', 'Matar a ideia antes de ela nascer'],
      ['Buscar quantidade', 'Parar na primeira resposta'],
      ['Aceitar o estranho', 'Repetir só o que já existe'],
      ['Combinar ideias', 'Defender a sua como se fosse a única'],
    ]),
    g.lightning(),
    fill('Complete a regra do mergulho', 'Primeiro ___ muitas ideias. Depois ___ as melhores.', ['gere', 'escolha'], ['julgue', 'apague'], 'São dois momentos. Misturar os dois é o erro mais comum.'),
    fields('Um problema, três saídas', [['Um problema pequeno de hoje', 'ex.: esqueço o guarda-chuva'], ['A saída esperada', 'o que qualquer um faria'], ['A saída maluca', 'sem medo']], { template: '{0}. Saída comum: {1}. Saída maluca: {2}.', min: 1, goal: 3 }),
    g.lightning({ min: 3, goal: 7 }),
    choose(),
    mission('Ponha 2 minutos no relógio e liste usos para uma tampa de garrafa', 'Antes de dormir, escreva cinco ideias sem riscar nenhuma'),
  ]),
  lesson('1-3', 'Palavra intrusa', 'aleatorio', 'livre', 'Uma palavra sorteada tira a cabeça do caminho de sempre.', [
    learn('A palavra intrusa', [
      'Edward de Bono chamou de **entrada aleatória**: pegue uma palavra sem escolher e force uma ligação com o seu problema.',
      'Não use a palavra inteira. Desmonte: o que ela faz, do que é feita, onde mora, que som tem.',
    ], 'Escova de dentes + “farol”: luz, alcance, guiar. Sai uma escova que acende até completar os dois minutos.'),
    quiz('A palavra é “polvo” e o tema é escova de dentes. O que fazer?', ['Desistir, porque não combina', 'Listar o que um polvo faz e testar cada coisa na escova', 'Sortear até sair uma palavra fácil'], 1, 'Braços, tinta, camuflagem: cada atributo é uma porta.'),
    order('Ordene a técnica', ['Escrever o problema em uma frase', 'Sortear uma palavra sem escolher', 'Listar o que a palavra tem e faz', 'Forçar cada item no problema', 'Só então julgar'], 'O julgamento fica por último para a ligação estranha ter chance.'),
    g.randomEntry,
    rewrite('Deixe a palavra aparecer de verdade', [
      ['Uma escova de dentes com cabo confortável. (palavra: farol)', 'Uma escova que fica acesa até você completar os dois minutos.', 'Uma escova com luz no cabo para achar no escuro sem acordar ninguém.'],
      ['Um café com mesas na calçada. (palavra: semente)', 'Um café que empresta mudas: você leva, cuida e devolve maior.', 'Um café em que cada xícara vem com três sementes para plantar em casa.'],
      ['Uma agenda com capa de couro. (palavra: cachorro)', 'Uma agenda que cobra um passeio a cada três tarefas feitas.', 'Uma agenda que abana o rabo: um lembrete que só para quando você levanta.'],
    ], ['Dá para ver a palavra intrusa na ideia', 'Alguém de verdade iria querer', 'Cabe em uma frase']),
    g.forced(),
    choose(),
  ]),
  lesson('1-4', 'Abrir e fechar', 'divergir', 'livre', 'Divergir é abrir o leque. Convergir é escolher. Nunca os dois ao mesmo tempo.', [
    learn('Dois movimentos', [
      '**Divergir**: sair de um ponto em muitas direções. **Convergir**: reduzir, comparar e decidir.',
      'O psicólogo J. P. Guilford mediu a divergência por quatro coisas: quantidade, variedade, originalidade e detalhe. É o que o seu painel de evolução acompanha.',
    ]),
    quiz('Você tem 20 ideias na tela. Escolher a melhor é pensamento…', ['Divergente', 'Convergente', 'Aleatório'], 1, 'Convergir é reduzir: comparar, cortar, lapidar.'),
    g.badNames,
    match('As quatro medidas', [
      ['Fluência', 'Quantas ideias saíram'],
      ['Flexibilidade', 'Quantos tipos diferentes apareceram'],
      ['Originalidade', 'O quanto fogem do que todo mundo diz'],
      ['Elaboração', 'Quanto detalhe cada uma tem'],
    ]),
    rate('Agora feche: meça uma ideia', 'Escolha uma ideia sua, qualquer uma, e dê notas.', 'sum', [
      ['Novidade', 'já vi muito', 'nunca vi', 'Troque o público, o lugar ou a forma de entregar.'],
      ['Utilidade', 'enfeite', 'resolve algo', 'Volte ao incômodo real: quem sofre com isso?'],
      ['Dá para testar', 'em um ano', 'neste sábado', 'Encolha: qual é a versão de um dia só?'],
      ['Vontade de fazer', 'nenhuma', 'enorme', 'Junte com algo que você já gosta de fazer.'],
    ]),
    g.lightning({ min: 3, goal: 7 }),
    choose(),
  ]),
  lesson('1-5', 'Fôlego longo', 'folego', 'livre', 'Hoje a meta é o Abismo: 11 ideias. Quando achar que acabou, espere dez segundos.', [
    learn('A segunda onda', [
      'A primeira leva de ideias é memória: o que você já viu. A segunda, depois do silêncio, costuma ser invenção.',
      'Para destravar, troque de **categoria**: usos para crianças, para uma festa, para um gigante, para um lugar sem energia.',
    ]),
    g.uses({ min: 5, goal: 11, chaos: true }),
    quiz('As ideias pararam de vir. O que costuma funcionar?', ['Encerrar: acabou a criatividade', 'Esperar um pouco e trocar a categoria das respostas', 'Repetir a melhor com outras palavras'], 1, 'Trocar de categoria abre uma gaveta nova sem trocar de problema.'),
    fill('Categorias destravam', 'Travou? Pense em usos para ___, depois para uma ___, depois para um ___.', ['crianças', 'festa', 'gigante'], ['nada', 'sempre'], 'Cada categoria puxa lembranças diferentes.'),
    g.lightning({ min: 4, goal: 9 }),
    sketch(['Desenhe o uso mais absurdo que você imaginou', 'Desenhe um objeto da sua casa fazendo outro trabalho', 'Desenhe uma invenção que ninguém pediu'], 'Dê um nome a essa invenção'),
    choose(),
  ]),
]);

const recife = zone('recife', 'Recife dos Chapéus', 'Pensamento paralelo', '200 a 500 m', [
  lesson('2-1', 'Fatos e frio na barriga', 'chapeus', 'livre', 'Pensar em paralelo é olhar em uma direção por vez. Cada cor de chapéu é uma direção.', [
    learn('Uma direção de cada vez', [
      'Em **Os Seis Chapéus do Pensamento**, Edward de Bono troca a discussão (cada um puxa para um lado) pelo **pensamento paralelo**: todos olham para o mesmo lado, um de cada vez.',
      'O **branco** cuida dos fatos. O **vermelho** dá voz à sensação, sem precisar justificar.',
    ]),
    quiz('No pensamento paralelo, o grupo…', ['Divide-se para defender lados opostos', 'Olha na mesma direção ao mesmo tempo', 'Pensa em dois assuntos juntos'], 1, 'Sozinho funciona igual: um modo por vez.'),
    sort('Fato ou sensação?', ['Branco', 'Vermelho'], [
      ['O aluguel subiu 12% neste ano', 0, 'É um dado que dá para conferir.'],
      ['Tenho um mau pressentimento sobre esse sócio', 1, 'Sensação vale, sem precisar provar.'],
      ['Três concorrentes fecharam no bairro', 0, 'Fato observável.'],
      ['Essa logo me dá preguiça', 1, 'Reação, não dado.'],
      ['Não sabemos quantos passam na rua às 8h', 0, 'O branco também aponta o que falta saber.'],
      ['Fico animado só de imaginar a inauguração', 1, 'É sentimento.'],
      ['O fornecedor entrega em cinco dias úteis', 0, 'Informação verificável.'],
    ]),
    hats(['branco', 'vermelho'], B.DILEMMAS),
    match('Cada chapéu, um olhar', [
      ['Branco', 'Fatos e o que falta saber'],
      ['Vermelho', 'Sensação, sem justificar'],
      ['Preto', 'Riscos e falhas'],
      ['Amarelo', 'Ganhos e o que dá certo'],
      ['Verde', 'Alternativas novas'],
      ['Azul', 'O processo e o próximo passo'],
    ]),
    choose(),
    mission('Numa conversa hoje, separe em voz alta o que é fato e o que é palpite', 'Antes de decidir algo pequeno, escreva um fato e uma sensação sobre isso'),
  ]),
  lesson('2-2', 'Nuvem e sol', 'chapeus', 'livre', 'Preto procura onde quebra. Amarelo procura o que há de bom. Os dois precisam de motivos.', [
    learn('Riscos e ganhos, separados', [
      'O **preto** pergunta: onde isso pode falhar? O **amarelo**: o que de bom pode sair daqui, e para quem?',
      'Usar os dois ao mesmo tempo vira briga. Um de cada vez, cada um é ouvido até o fim.',
    ]),
    quiz('“Se chover no dia, o prejuízo é certo.” Que chapéu é esse?', ['Preto', 'Amarelo', 'Verde'], 0, 'O preto aponta riscos. É útil, desde que tenha a sua hora.'),
    hats(['preto', 'amarelo'], B.DILEMMAS),
    sort('De que chapéu é a frase?', ['Preto', 'Amarelo'], [
      ['O cliente pode não entender o preço', 0, 'Aponta um risco.'],
      ['Sem estoque, quase não há perda', 1, 'Aponta um ganho.'],
      ['Se o sócio sair, o projeto para', 0, 'Aponta uma fragilidade.'],
      ['Quem testar vai indicar aos vizinhos', 1, 'Aponta um benefício, com motivo.'],
      ['A lei do bairro pode proibir', 0, 'Risco externo.'],
      ['Dá para começar no sábado com o que já tenho', 1, 'Vantagem prática.'],
    ]),
    (rng) => flip(`Onde pode quebrar: “${pick(rng, B.DILEMMAS)}”?`, 'Liste os riscos sem dó.', 'Agora o avesso: uma proteção para cada risco'),
    choose(),
  ]),
  lesson('2-3', 'Tudo verde', 'chapeus', 'livre', 'No chapéu verde ninguém critica. É só alternativa, desvio e maluquice.', [
    learn('A hora do verde', [
      'No verde, toda ideia é bem-vinda, inclusive a impraticável: ela pode ser o trampolim para a praticável.',
      'Uma sequência que funciona bem: **azul** define a pergunta, **branco** informa, **verde** cria, **amarelo** e **preto** pesam, **vermelho** sente e **azul** decide.',
    ]),
    g.greenList,
    order('Arrume os chapéus na sequência sugerida', ['Azul: qual é a pergunta?', 'Branco: o que sabemos?', 'Verde: que saídas existem?', 'Amarelo: o que há de bom em cada uma?', 'Preto: onde cada uma pode falhar?', 'Vermelho: qual dá frio na barriga?', 'Azul: o que fazemos agora?'], 'Não é a única ordem possível, mas começar pela pergunta e terminar num próximo passo evita conversa sem fim.'),
    rewrite('Diga sem matar a ideia', [
      ['“Isso nunca vai dar certo.”', 'O que precisaria ser verdade para funcionar?', 'E se o orçamento fosse a metade, como faríamos?'],
      ['“Já tentaram isso e não funcionou.”', 'O que mudou desde a última tentativa?', 'Qual parte falhou? Dá para testar só ela?'],
      ['“O cliente não vai entender.”', 'Como explicaríamos isso para uma criança?', 'E se o cliente provasse antes de entender?'],
    ], ['Não julga: propõe', 'Abre um caminho novo', 'É uma pergunta ou um “e se”']),
    g.forced(),
    choose(),
    mission('Numa conversa hoje, troque um “não” por um “e se…”', 'Liste cinco alternativas para algo que você sempre faz do mesmo jeito'),
  ]),
  lesson('2-4', 'O capitão', 'chapeus', 'livre', 'O azul cuida do processo: o que vamos pensar, o que aprendemos e o que fazer agora.', [
    learn('Quem segura o leme', [
      'O **azul** não dá ideias sobre o assunto: ele organiza o pensamento sobre o assunto.',
      'Começa com a pergunta, escolhe a ordem dos chapéus, controla o tempo e termina com um resumo e um próximo passo.',
    ]),
    quiz('Qual chapéu costuma abrir e fechar a conversa?', ['Vermelho', 'Azul', 'Branco'], 1, 'O azul define a pergunta no começo e o próximo passo no fim.'),
    hats(['branco', 'azul'], B.DILEMMAS),
    fields('Abra a reunião como capitão', [['A pergunta de hoje é…', 'Como…?'], ['Primeiro vamos usar o chapéu…', 'ex.: branco'], ['Sairemos daqui com…', 'ex.: um teste marcado']], { labeled: true }),
    sort('É trabalho do azul?', ['Azul', 'Outro chapéu'], [
      ['“Vamos gastar dez minutos só em riscos”', 0, 'Organiza o processo.'],
      ['“Acho que isso vai falhar”', 1, 'É uma opinião de risco: preto.'],
      ['“Resumindo: temos duas opções”', 0, 'Resumir é do azul.'],
      ['“E se vendêssemos por assinatura?”', 1, 'Ideia nova é verde.'],
      ['“Qual é a decisão que precisamos tomar?”', 0, 'Define o foco.'],
      ['“O concorrente cobra 30 reais”', 1, 'Fato: branco.'],
    ]),
    choose('Qual é o próximo passo, com dia marcado?'),
  ]),
  lesson('2-5', 'Os seis de uma vez', 'chapeus', 'livre', 'Chefão do recife: passe a mesma ideia pelos seis modos.', [
    learn('O mapa completo', [
      'Passar por seis direções dá um **mapa** da ideia: o que se sabe, o que se sente, o que pode dar errado, o que há de bom, o que mais existe e o que fazer.',
      'No fim do mergulho, o mapa fica pronto para copiar ou mandar para alguém.',
    ]),
    match('Revise os seis', [
      ['Branco', '“O que sabemos?”'],
      ['Vermelho', '“O que eu sinto?”'],
      ['Preto', '“O que pode falhar?”'],
      ['Amarelo', '“O que há de bom?”'],
      ['Verde', '“O que mais dá para fazer?”'],
      ['Azul', '“Qual o próximo passo?”'],
    ], 5),
    hats(['azul', 'branco', 'vermelho', 'amarelo', 'preto', 'verde'], B.DILEMMAS),
    quiz('Depois dos seis chapéus, o que fazer?', ['Votar na ideia de quem falou mais', 'Voltar ao azul: resumir e escolher o próximo passo', 'Recomeçar até todos concordarem'], 1, 'Pensar tem fim quando vira um passo.'),
    rate('Vale a pena seguir?', 'Dê notas à ideia que você acabou de explorar.', 'sum', [
      ['Vale o esforço', 'nem um pouco', 'muito', 'Qual seria a versão com um décimo do esforço?'],
      ['Riscos controláveis', 'assustadores', 'tranquilos', 'Escolha o maior risco e desenhe um teste só para ele.'],
      ['Ganho claro', 'vago', 'evidente', 'Diga o ganho em uma frase com número.'],
    ]),
    choose(),
    mission('Leve um problema real para os seis chapéus na Oficina', 'Convide alguém para usar um chapéu por vez numa decisão de vocês'),
  ]),
]);

const algas = zone('piadas', 'Floresta de Algas', 'Humor para ideias', '500 a 900 m', [
  lesson('3-1', 'O tombo', 'expectativa', 'piada', 'A piada leva o público para um lado e termina no outro.', [
    learn('O caminho e o tombo', [
      'O humor treina o mesmo músculo da ideia nova: criar uma expectativa e saber sair dela.',
      'Quanto mais claro o caminho que o começo sugere, maior o tombo quando o fim vai para outro lado.',
    ], '“Meu plano é acordar cedo. O plano está dormindo.”'),
    quiz('“Minha academia é tão boa que…” Qual final quebra a expectativa?', ['tem muitos aparelhos novos', 'eu já emagreci R$ 90 por mês', 'abre todos os dias'], 1, 'Você espera perder quilos; quem emagreceu foi a carteira.'),
    g.setup,
    sort('Surpreende ou é previsível?', ['Surpreende', 'Previsível'], [
      ['Sou ótimo guardando segredos: esqueço todos.', 0, 'O motivo do talento é um defeito.'],
      ['Está tão frio que precisei de um casaco.', 1, 'Frio pede casaco. Não há desvio.'],
      ['Comprei um livro sobre procrastinação. Começo na segunda.', 0, 'O fim é a prova do problema.'],
      ['Meu carro é velho e faz barulho.', 1, 'Descrição, sem virada.'],
      ['Meu carro é tão velho que o seguro é feito num museu.', 0, 'A consequência leva para outro mundo.'],
      ['Fiquei duas horas na fila e foi muito demorado.', 1, 'O fim repete o começo.'],
      ['Faço dieta rigorosa: não como nada que esteja longe.', 0, 'Rigor promete privação; entrega preguiça.'],
    ]),
    rewrite('Dê um tombo', [
      ['Minha casa é tão pequena que quase não tem espaço.', 'Minha casa é tão pequena que a visita entra e já está no quintal.', 'Minha casa é tão pequena que o rato pediu para dividir o aluguel.'],
      ['Meu chefe fala muito nas reuniões.', 'Meu chefe fala tanto que a reunião de uma hora já passou por duas eleições.', 'Meu chefe fala tanto que o café da reunião pediu demissão.'],
      ['Meu celular descarrega muito rápido.', 'Meu celular descarrega tão rápido que eu ligo para as pessoas só para me despedir.', 'A bateria do meu celular é tão fraca que ele dorme antes de mim.'],
    ], ['A parte engraçada está no fim', 'Tem uma imagem concreta', 'Não explica a piada']),
    blackout('Corte até a piada ficar afiada', B.BLOATED, { mode: 'cut', min: 8 }),
    choose(),
  ]),
  lesson('3-2', 'Um, dois, tropeço', 'tres', 'piada', 'Duas coisas criam um padrão. A terceira quebra.', [
    learn('Regra de três', [
      'Dois itens parecidos ensinam o ritmo. O cérebro já prepara o terceiro, e é aí que ele muda.',
      'O terceiro precisa ser da mesma família o bastante para caber, e diferente o bastante para derrubar.',
    ], '“No verão eu tomo água, uso protetor e finjo que não moro no sol.”'),
    g.three,
    quiz('Qual lista obedece à regra de três?', ['Trouxe pão, leite e queijo', 'Trouxe pão, leite e a dúvida se deixei o fogão ligado', 'Trouxe pão, leite, queijo, ovos e café'], 1, 'Dois normais e um que sai da sacola.'),
    order('Monte a piada', ['Para emagrecer já tentei de tudo:', 'dieta,', 'academia', 'e mentir na balança.'], 'A promessa, dois itens normais e o tombo por último.'),
    match('Ligue o começo ao tombo', [
      ['Academia tem esteira, bicicleta e', 'a minha desculpa na porta.'],
      ['Em casa eu cozinho, lavo e', 'finjo que a ideia foi minha.'],
      ['Meu médico pediu exercício, água e', 'que eu pare de inventar sintomas.'],
      ['Para dormir preciso de silêncio, escuro e', 'esquecer o que falei em 2009.'],
      ['No meu currículo: pontualidade, organização e', 'ficção.'],
    ]),
    g.three,
    choose(),
  ]),
  lesson('3-3', 'Aumenta que é pouco', 'exagero', 'piada', 'Exagero bom é específico: troque “muito caro” pelo que o preço fez acontecer.', [
    learn('Exagero que vira cena', [
      '“Muito” não pinta nada. O exagero funciona quando aparece uma **consequência** que dá para ver.',
      'Pergunte: se isso fosse verdade ao extremo, o que aconteceria em volta?',
    ], '“O café estava tão forte que a colher ficou acordada a noite toda.”'),
    quiz('Qual exagero é mais engraçado?', ['A fila estava muito, muito grande', 'A fila era tão grande que o último já era bisneto do primeiro', 'A fila estava enorme mesmo'], 1, 'Uma consequência concreta vira imagem.'),
    g.exaggeration,
    sort('Pinta uma cena ou só aumenta o volume?', ['Pinta a cena', 'Só volume'], [
      ['Tão quente que o asfalto pediu um ventilador', 0, 'Há um personagem agindo.'],
      ['Muito, muito quente mesmo', 1, 'Só repete a intensidade.'],
      ['Tão caro que o garçom trouxe a conta com um psicólogo', 0, 'A consequência é visível.'],
      ['Absurdamente caro, sem noção', 1, 'Adjetivo não é imagem.'],
      ['Tão lento que a tartaruga ultrapassou e buzinou', 0, 'Comparação com ação.'],
      ['Extremamente lento, nunca vi igual', 1, 'Não dá para desenhar.'],
    ]),
    sketch(['Desenhe a maior fila do mundo', 'Desenhe o calor mais absurdo', 'Desenhe o seu cansaço numa segunda-feira'], 'Legende a cena'),
    rewrite('Troque o “muito” por uma consequência', [
      ['O trânsito estava muito ruim.', 'O trânsito estava tão parado que o GPS sugeriu adotar um cachorro.', 'O trânsito estava tão ruim que nasceu uma feira entre os carros.'],
      ['O meu vizinho é muito barulhento.', 'O meu vizinho é tão barulhento que os meus quadros já sabem dançar.', 'O meu vizinho é tão barulhento que o silêncio se mudou do prédio.'],
      ['Eu estava com muita fome.', 'Eu estava com tanta fome que o desenho da pizza no panfleto ficou com medo.', 'Eu estava com tanta fome que comi o suspense do filme.'],
    ], ['Não usa “muito” nem “demais”', 'Dá para desenhar', 'O melhor fica no fim']),
    choose(),
  ]),
  lesson('3-4', 'Na pele do outro', 'olhar', 'piada', 'O assunto mais batido fica novo quando quem fala é um objeto, um bicho ou a pessoa errada.', [
    learn('Troque quem fala', [
      'Mudar o ponto de vista muda o que é importante. Para o elevador, o problema é o botão apertado vinte vezes.',
      'Serve para piada, história e negócio: olhar pelo lado de quem ninguém consulta revela detalhes.',
    ]),
    g.voice,
    quiz('Quem conta a história do elevador de um jeito mais novo?', ['O próprio elevador', 'Um homem no elevador', 'Um narrador neutro'], 0, 'Quem nunca fala tem coisas inéditas para dizer.'),
    (rng) => {
      const scene = pick(rng, B.SITUATIONS);
      return fields(`A mesma cena por três narradores: ${scene.toLowerCase()}`, [['O celular conta', 'Ele viu tudo…'], ['A cadeira conta', 'De onde eu estava…'], ['Uma criança conta', 'Aí a moça…']], { min: 1, goal: 2, template: `${scene}. Celular: {0}. Cadeira: {1}. Criança: {2}.` });
    },
    match('Quem diria isso?', [
      ['“Me apertam o dia inteiro e ninguém agradece.”', 'O botão do elevador'],
      ['“Prometem me usar em janeiro. Todo janeiro.”', 'A esteira da sala'],
      ['“Só lembram de mim quando chove, e me esquecem no ônibus.”', 'O guarda-chuva'],
      ['“Me abrem de cinco em cinco minutos e não mudo nada.”', 'A geladeira'],
      ['“Ouço todos os segredos e só respondo com travesseiro.”', 'A cama'],
    ]),
    choose(),
    mission('Observe um objeto por um minuto e anote três reclamações dele', 'Conte um problema seu do ponto de vista de um bicho'),
  ]),
  lesson('3-5', 'Levando a sério', 'premissa', 'piada', 'Aceite a premissa absurda e raciocine direito dentro dela.', [
    learn('Se isso é verdade…', [
      'A premissa é a regra do seu mundo. Depois dela, não some absurdos soltos: **tire consequências**.',
      'O mesmo método serve para inventar produtos: se a padaria só abrisse à noite, o que mais mudaria?',
    ]),
    quiz('Combinado: seu chefe é um ganso. Qual é o próximo passo bom?', ['“Então nada faz sentido”', '“Então a reunião tem pauta de migalhas”', 'Trocar para outro absurdo'], 1, 'Seguir a lógica da premissa rende mais do que somar absurdos.'),
    g.premise,
    order('Monte a escalada', ['Seu chefe é um ganso.', 'A reunião começa com grasnidos.', 'Promoção agora é para quem voa em formação.', 'O RH abriu uma vaga de pão dormido.'], 'Cada passo é consequência do anterior, e fica maior.'),
    rewrite('Fique dentro da premissa', [
      ['O gato manda na casa, e aí o carro vira um foguete.', 'O gato manda na casa: o aluguel é pago em sachê e ele reclama do fiador.', 'O gato manda na casa: toda compra precisa passar pela caixa de papelão.'],
      ['Todo mundo nasce sabendo cozinhar, então chovem sapatos.', 'Todo mundo nasce sabendo cozinhar: os restaurantes viraram lugares para comer mal de propósito.', 'Todo mundo nasce sabendo cozinhar: pedir delivery virou confissão.'],
    ], ['Tudo segue da mesma premissa', 'É um passo maior que a premissa', 'Tem detalhe concreto']),
    g.tags,
    choose(),
  ]),
]);

const naufragio = zone('historias', 'Naufrágio', 'Histórias', '900 a 1.400 m', [
  lesson('4-1', 'E se…?', 'ese', 'historia', 'Uma boa pergunta “E se” muda uma regra do mundo e o conflito nasce sozinho.', [
    learn('A pergunta que abre o mundo', [
      'Uma boa pergunta **“E se…?”** mexe numa regra e coloca alguém em apuros na mesma hora.',
      'Teste rápido: depois de ler a pergunta, você consegue ver quem sofre primeiro?',
    ], '“E se toda vez que alguém mentisse, a sombra ficasse para trás?”'),
    quiz('Qual pergunta puxa mais história?', ['E se chovesse na terça?', 'E se toda mentira deixasse uma marca no rosto?', 'E se a casa fosse azul?'], 1, 'Ela muda as regras e cria um problema para alguém.'),
    g.whatIf,
    sort('Essa pergunta puxa história?', ['Puxa', 'Não puxa'], [
      ['E se as crianças pudessem demitir os pais?', 0, 'Há poder, conflito e consequência.'],
      ['E se a parede fosse um pouco mais alta?', 1, 'Nada muda na vida de ninguém.'],
      ['E se o seu melhor amigo esquecesse você toda segunda?', 0, 'Há um problema que volta.'],
      ['E se fizesse um dia bonito?', 1, 'Sem conflito.'],
      ['E se os sonhos fossem cobrados por minuto?', 0, 'Vira um mundo com regras e vítimas.'],
      ['E se alguém comesse um pão?', 1, 'Fato comum, sem desvio.'],
    ]),
    fields('Dê vida à sua melhor pergunta', [['A pergunta', 'E se…'], ['Quem mais sofre com isso', 'um personagem'], ['A primeira coisa que dá errado', 'no primeiro dia']], { labeled: false, template: '{0}? Quem sofre: {1}. Primeiro problema: {2}.' }),
    g.whatIf,
    choose(),
  ]),
  lesson('4-2', 'Querer e não poder', 'desejo', 'historia', 'História é alguém que quer algo e não consegue fácil.', [
    learn('Desejo e obstáculo', [
      'O motor da história: alguém **quer** alguma coisa, e algo **atrapalha**. Sem os dois, é só um dia.',
      'O obstáculo pode vir de fora (chuva, chefe), de dentro (medo, orgulho) ou de quem se ama.',
    ]),
    quiz('Qual personagem puxa mais a leitura?', ['Uma pessoa feliz com a vida', 'Uma pessoa que quer muito algo e tem medo de tentar', 'Uma pessoa simpática e alta'], 1, 'Querer e temer já é um conflito pronto.'),
    g.desire,
    match('Ligue o desejo ao obstáculo', [
      ['Quer dançar no casamento da filha', 'Quebrou o tornozelo na véspera'],
      ['Quer vender o último pão', 'A rua inteira começou dieta'],
      ['Quer pedir desculpas', 'Não lembra o que fez'],
      ['Quer dormir', 'O vizinho comprou uma bateria'],
      ['Quer sumir da festa', 'É o aniversariante'],
    ]),
    rewrite('Dê desejo e risco', [
      ['Um homem queria ser feliz.', 'Seu Abel queria voltar a falar com o irmão antes do leilão da casa da mãe, no sábado.', 'Seu Abel queria rir outra vez, mas só o irmão, que ele xingou, sabia fazê-lo.'],
      ['Uma menina gostava de música.', 'Lia precisava tocar na festa da escola para o pai ver, e o violão está sem uma corda.', 'Lia quer cantar no coral, mas a voz some sempre que a mãe aparece.'],
    ], ['Tem um nome ou um detalhe', 'Dá para filmar o desejo', 'Existe um prazo ou um risco']),
    sketch(['Desenhe o obstáculo', 'Desenhe o personagem diante do problema'], 'O que impede o seu personagem?'),
    choose(),
  ]),
  lesson('4-3', 'A espinha', 'espinha', 'historia', 'A “espinha da história”, de Kenn Adams, monta começo, meio e fim em poucas frases.', [
    learn('A espinha da história', [
      'Kenn Adams, do teatro de improviso, propôs um esqueleto: **era uma vez**, **todos os dias**, **até que um dia**, **por causa disso**, **até que finalmente**.',
      'Ele serve para conto, vídeo curto e até para apresentar uma ideia de negócio.',
    ]),
    order('Arrume a história', ['Era uma vez um padeiro que só fazia pão francês.', 'Todos os dias vendia tudo até as nove.', 'Até que um dia o forno quebrou na véspera do feriado.', 'Por causa disso, pediu o forno da vizinha, com quem não falava há anos.', 'Até que finalmente os dois abriram uma padaria na garagem dela.'], 'A rotina precisa vir antes da quebra, e cada passo causa o próximo.'),
    g.spine,
    fill('As juntas da espinha', 'Era uma ___. Todos os ___, a mesma coisa. Até que um ___, tudo mudou. Até que ___, resolveu.', ['vez', 'dias', 'dia', 'finalmente'], ['noite', 'talvez'], 'Essas expressões puxam a próxima frase quase sozinhas.'),
    quiz('Para que serve o “até que um dia”?', ['Descrever o cenário', 'Quebrar a rotina e começar o conflito', 'Encerrar a história'], 1, 'Sem quebra, não há história.'),
    choose(),
    mission('Conte uma história do seu dia usando as cinco frases', 'Use a espinha para explicar uma ideia sua a alguém'),
  ]),
  lesson('4-4', 'Clichê ao avesso', 'cliche', 'historia', 'Clichê é atalho que o público conhece. Pegue o atalho e vire na contramão.', [
    learn('Vire o clichê', [
      'O clichê já vem com uma expectativa pronta: ótimo material para quebrar.',
      'Troque **quem** faz, o **motivo** ou o **resultado**. Um de cada vez.',
    ], '“O vilão explica o plano” vira “o herói explica o plano, e o vilão pede para ele resumir”.'),
    g.cliche,
    sort('Clichê ou virada?', ['Clichê', 'Virada'], [
      ['O detetive genial é antissocial', 0, 'Já vimos muitas vezes.'],
      ['O detetive genial é carente e pede abraço a cada pista', 1, 'Inverteu o traço esperado.'],
      ['A casa abandonada é assombrada', 0, 'É o que o público espera.'],
      ['A casa assombrada reclama do barulho dos moradores', 1, 'Trocou quem sofre.'],
      ['O mocinho salva o mundo no último segundo', 0, 'Fórmula conhecida.'],
      ['O mocinho chega atrasado e precisa conviver com o fim do mundo', 1, 'Mudou o resultado.'],
    ]),
    rewrite('Refaça a premissa', [
      ['Um professor durão transforma uma turma problemática.', 'Uma turma exemplar tenta recuperar um professor que desistiu.', 'Um professor durão é transformado pela turma e vira o aluno.'],
      ['Um casal se odeia e depois se apaixona.', 'Um casal se apaixona e precisa fingir que se odeia para salvar o negócio.', 'Um casal se odeia, se apaixona e volta a se odiar com muito mais carinho.'],
    ], ['Muda quem, o motivo ou o resultado', 'Cria um conflito novo', 'Cabe em uma frase']),
    (rng) => flip(`Liste clichês de ${pick(rng, ['filmes de terror', 'novelas', 'comédias românticas', 'filmes de super-herói', 'filmes de escola'])}`, 'Os que todo mundo reconhece.', 'Vire um de cada vez', { type: 'historia', min: 3, goal: 6 }),
    choose(),
  ]),
  lesson('4-5', 'Seis palavras', 'seis', 'historia', 'Limite apertado obriga a escolher cada palavra.', [
    learn('O que fica de fora', [
      'Numa história minúscula, o leitor completa o resto. A força está no que você **não** conta.',
      'Procure um objeto e um verbo: eles carregam a cena sozinhos.',
    ], '“Guardei seu lugar. Ninguém veio.”'),
    g.sixWords,
    quiz('Qual frase conta mais com menos?', ['Ele ficou muito triste depois disso tudo', 'Guardei o lugar dele à mesa', 'Aconteceu uma coisa bem triste ontem'], 1, 'Um gesto concreto faz o leitor imaginar o resto.'),
    blackout('Ache uma história escondida no texto', B.PASSAGES, { min: 4 }),
    match('A frase e o que ela esconde', [
      ['“Aliança na gaveta. Gaveta no mar.”', 'Um casamento que acabou'],
      ['“Aprendeu meu nome. Esqueceu o dela.”', 'Uma memória que se vai'],
      ['“Plantei a muda. Ela me ofereceu sombra.”', 'Uma vida inteira que passou'],
      ['“Mudei de cidade. O medo também.”', 'Uma fuga que não funcionou'],
    ]),
    choose(),
    mission('Escreva uma história de seis palavras sobre alguém da sua casa', 'Mande sua melhor história de seis palavras para um amigo'),
  ]),
]);

const fendas = zone('negocios', 'Fendas do Tesouro', 'Criar negócios', '1.400 a 2.000 m', [
  lesson('5-1', 'Caça-chatices', 'chatice', 'negocio', 'Comece pelo problema. Incômodo que se repete é pista de que alguém pagaria.', [
    learn('Problema antes de produto', [
      'Quem começa pelo produto procura comprador depois. Quem começa pelo **incômodo** já sabe para quem vender.',
      'Pistas boas: gambiarra, fila, planilha improvisada, reclamação repetida.',
    ]),
    quiz('Onde costuma morar uma boa ideia de negócio?', ['Num produto bonito procurando comprador', 'Num incômodo que se repete e alguém já remenda', 'Na moda desta semana'], 1, 'Gambiarra é prova de dor: alguém já gasta tempo ou dinheiro.'),
    g.annoyances,
    sort('Problema ou solução disfarçada?', ['Problema', 'Solução disfarçada'], [
      ['Perco meia hora achando vaga', 0, 'Descreve a dor.'],
      ['Precisamos de um app de vagas', 1, 'Já decidiu a resposta.'],
      ['Meu pai esquece o horário do remédio', 0, 'Descreve o que acontece.'],
      ['Falta uma caixinha com alarme', 1, 'É uma solução.'],
      ['O salão fica vazio às terças', 0, 'Problema observável.'],
      ['O salão precisa de cupom às terças', 1, 'Pulou direto para o remédio.'],
    ]),
    rewrite('Troque a solução pelo problema', [
      ['As pessoas precisam de um aplicativo de receitas.', 'Quem mora sozinho joga comida fora porque as receitas rendem para quatro.', 'Pais chegam às 19h sem saber o que fazer com o que há na geladeira.'],
      ['O bairro precisa de um site de serviços.', 'Quando o chuveiro queima à noite, ninguém sabe qual eletricista atende.', 'Moradores novos perdem um sábado perguntando onde consertar as coisas.'],
    ], ['Diz quem sofre', 'Diz quando acontece', 'Não fala da solução']),
    choose(),
    mission('Pergunte a três pessoas o que mais irritou a semana delas', 'Fotografe três gambiarras no seu caminho'),
  ]),
  lesson('5-2', 'Do contra', 'contra', 'negocio', 'É mais fácil imaginar como estragar. Depois é só virar cada estrago do avesso.', [
    learn('Brainstorm ao contrário', [
      'Em vez de “como melhorar?”, pergunte **“como piorar de propósito?”**. O crítico vira aliado.',
      'Depois inverta cada horror: a lista vira um mapa do que ninguém está resolvendo.',
    ]),
    g.worst,
    quiz('Por que imaginar o pior ajuda?', ['Porque dá vontade de desistir', 'Porque é fácil e revela o que realmente importa ao cliente', 'Porque o pior vende mais'], 1, 'Cada horror aponta uma expectativa que você pode superar.'),
    match('Do horror à virada', [
      ['Fila sem fim', 'Senha no celular e aviso quando chegar a vez'],
      ['Atendente que some', 'Botão de chamar com tempo prometido'],
      ['Preço que surpreende no final', 'Valor fechado antes de começar'],
      ['Cardápio com 90 itens', 'Três sugestões do dia'],
      ['Precisa explicar tudo de novo a cada visita', 'Ficha que lembra o seu pedido'],
    ]),
    rate('A melhor virada passa no teste?', 'Escolha a sua melhor virada.', 'sum', [
      ['Alguém pagaria', 'duvido', 'com certeza', 'Procure o público em que esse horror acontece mais.'],
      ['Fácil de fazer', 'muito difícil', 'simples', 'Faça a versão manual antes de automatizar.'],
      ['Difícil de copiar', 'qualquer um copia', 'é só seu', 'Some algo que você já tem: contatos, jeito, história.'],
    ]),
    choose(),
  ]),
  lesson('5-3', 'SCAMPER', 'scamper', 'negocio', 'Sete alavancas para mexer no que já existe.', [
    learn('Sete alavancas', [
      '**SCAMPER**, organizado por Bob Eberle a partir das perguntas de Alex Osborn: **S**ubstituir, **C**ombinar, **A**daptar, **M**odificar, dar outro uso (**P**ut to another use), **E**liminar e **R**eorganizar.',
      'Você não precisa inventar do zero: escolha algo que existe e puxe uma alavanca de cada vez.',
    ]),
    match('Qual alavanca foi puxada?', [
      ['Substituir', 'Canudo de papel no lugar do de plástico'],
      ['Combinar', 'Lavanderia com café para esperar'],
      ['Adaptar', 'Assinatura, como a de filmes, agora de marmitas'],
      ['Modificar', 'Pizza do tamanho de uma mão'],
      ['Dar outro uso', 'Contêiner de navio que vira loja'],
      ['Eliminar', 'Banco sem agência'],
      ['Reorganizar', 'Pagar antes de o prato ser feito'],
    ]),
    g.scamper,
    quiz('“E se a padaria não tivesse balcão?” Qual alavanca é essa?', ['Eliminar', 'Adaptar', 'Combinar'], 0, 'Tirar uma peça obrigatória força outro desenho.'),
    sketch(['Desenhe o produto reinventado', 'Desenhe a versão estranha que você criou'], 'O que mudou?'),
    choose(),
    mission('Aplique uma alavanca em algo que você usa todo dia', 'Mostre um produto reinventado para alguém e peça a opinião'),
  ]),
  lesson('5-4', 'Uber de quê?', 'xy', 'negocio', 'Pegue o mecanismo de um negócio conhecido e plante em outro público.', [
    learn('Copie o mecanismo', [
      '“X para Y” funciona quando você leva o **mecanismo** (assinatura, avaliação, chamada na hora) e não a aparência.',
      'Pergunte: que incômodo esse mecanismo resolveu lá, e onde mais ele existe?',
    ]),
    quiz('O que vale copiar de um aplicativo de transporte?', ['A cor do botão', 'Quem está perto atende na hora, com preço combinado antes', 'O nome em inglês'], 1, 'O mecanismo é o que resolve. O resto é roupa.'),
    g.xForY,
    match('Qual é o mecanismo?', [
      ['Assinatura de vídeos', 'Paga por mês e usa à vontade'],
      ['Aluguel por temporada', 'Quem tem espaço sobrando aluga a quem precisa'],
      ['Clube do livro por correio', 'Alguém escolhe por você todo mês'],
      ['Aplicativo de entregas', 'Muitos vendedores numa só vitrine'],
      ['Consórcio', 'Um grupo junta dinheiro e cada um compra na sua vez'],
    ]),
    fields('Monte o seu “X para Y”', [['O mecanismo copiado', 'ex.: assinatura'], ['Para quem', 'ex.: donos de pet'], ['O que a pessoa recebe', 'ex.: kit de banho por mês']], { template: '{0} para {1}: a pessoa recebe {2}.' }),
    g.xForY,
    choose(),
  ]),
  lesson('5-5', 'Sábado com R$ 100', 'cem', 'negocio', 'Ideia boa dá para testar pequeno e logo.', [
    learn('Teste pequeno', [
      'Antes de investir, descubra com o mínimo se alguém quer. Um teste de sábado ensina mais que um mês de planos.',
      'Meça um sinal que custa algo à pessoa: dinheiro, horário marcado, contato.',
    ]),
    quiz('Antes de investir numa ideia, o melhor é…', ['Encomendar um logotipo', 'Oferecer para dez pessoas e ver quem paga', 'Alugar um ponto'], 1, 'Pagamento é a opinião que vale.'),
    g.hundred,
    order('Do teste mais barato ao mais caro', ['Conversar com dez pessoas sobre o problema', 'Oferecer por mensagem e anotar quem reserva', 'Vender uma primeira leva feita à mão', 'Alugar um ponto'], 'Só suba um degrau quando o de baixo der sinal.'),
    rate('Dá para testar já?', 'Escolha um teste da sua lista.', 'sum', [
      ['Custo', 'caro', 'quase nada', 'Use o que já tem em casa ou emprestado.'],
      ['Prazo', 'meses', 'neste fim de semana', 'Corte tudo que não muda a resposta.'],
      ['Sinal claro', '“acharam legal”', 'alguém paga ou marca', 'Defina antes o número que conta como sim.'],
    ]),
    choose(),
    mission('Ofereça sua ideia a três pessoas hoje e anote a resposta exata', 'Escreva num papel o que conta como “sim” antes de testar'),
  ]),
]);

const abismo = zone('abismo', 'Abismo', 'Pensamento lateral', '2.000 m e além', [
  lesson('6-1', 'PO!', 'po', 'livre', 'PO marca uma provocação: uma frase que não precisa ser verdade, só precisa empurrar você.', [
    learn('A provocação PO', [
      'Edward de Bono criou a palavra **PO** para avisar: a frase a seguir é um trampolim, não uma opinião.',
      'Não discuta se é possível. Pergunte: o que aconteceria de verdade? Que parte disso serve?',
    ], '“PO: o restaurante não tem cozinha.” Sai uma sala onde vizinhos cozinheiros servem em rodízio.'),
    quiz('Para que serve uma provocação PO?', ['Provar que a frase é verdadeira', 'Saltar para fora do caminho de sempre', 'Encerrar a discussão'], 1, 'O que vale é onde você cai.'),
    g.provocation,
    sort('Provocação ou ideia comum?', ['Provocação PO', 'Ideia comum'], [
      ['O ônibus passa dentro das casas', 0, 'Impossível de propósito.'],
      ['O ônibus poderia passar mais vezes', 1, 'É um pedido normal.'],
      ['A escola dá aula só de madrugada', 0, 'Vira o mundo do avesso.'],
      ['A escola poderia ter mais livros', 1, 'Melhoria esperada.'],
      ['A loja paga para o cliente entrar', 0, 'Inverte a regra básica.'],
      ['A loja poderia fazer uma promoção', 1, 'Caminho conhecido.'],
    ]),
    fill('Como funciona a PO', 'Uma ___ não precisa ser ___: ela serve de ___ para uma ideia nova.', ['provocação', 'verdadeira', 'trampolim'], ['opinião', 'barata'], 'Julgar a provocação é não entender a brincadeira.'),
    rewrite('Puxe uma ideia da provocação', [
      ['PO: a padaria abre só de madrugada.', 'Pão quente na porta de quem sai para o turno das 6h.', 'Um balcão noturno para plantonistas, com café e mesa para cochilar.'],
      ['PO: os livros da biblioteca andam sozinhos.', 'Uma estante que viaja por semana entre prédios do bairro.', 'Um clube em que cada livro vai com um bilhete para o próximo leitor.'],
    ], ['Saiu da provocação e virou algo possível', 'Alguém iria usar', 'É diferente do que já existe']),
    g.provocation,
    choose(),
  ]),
  lesson('6-2', 'Cruzamento', 'conexao', 'livre', 'Duas coisas sem nada a ver. Sua cabeça é obrigada a construir a ponte.', [
    learn('Cruzar mundos', [
      'Arthur Koestler chamou de **bissociação**: a faísca que salta quando dois mundos distantes se encostam.',
      'O truque é cruzar **funções** e não só nomes: o que uma coisa faz bem que a outra nunca fez?',
    ]),
    g.forced(),
    match('Invenções e suas faíscas', [
      ['Velcro', 'Carrapichos presos no pelo do cachorro'],
      ['Bloco de recados adesivo', 'Uma cola fraca que parecia um fracasso'],
      ['Forno de micro-ondas', 'Um doce derretido no bolso perto de um radar'],
      ['Penicilina', 'Mofo numa placa esquecida no laboratório'],
    ]),
    quiz('O que fazer quando as duas palavras parecem impossíveis de juntar?', ['Trocar de palavras', 'Listar o que cada uma faz e cruzar as funções', 'Juntar só os nomes'], 1, 'As funções quase sempre se encontram em algum lugar.'),
    fields('Anatomia do cruzamento', [['O que a coisa A faz bem', 'ex.: o farol orienta'], ['O que a coisa B faz bem', 'ex.: a mochila carrega'], ['O filho das duas', 'uma invenção']], { template: 'Filho de “{0}” com “{1}”: {2}.' }),
    sketch(['Desenhe o filho de duas coisas que estão perto de você', 'Desenhe um animal que também é um objeto'], 'Como se chama essa criatura?'),
    choose(),
  ]),
  lesson('6-3', 'Virando as regras', 'inversao', 'livre', 'Toda área tem regras que ninguém questiona. Liste e inverta.', [
    learn('A regra invisível', [
      'Toda atividade carrega suposições que ninguém escreveu: o cliente escolhe antes, a aula tem hora, a loja vende.',
      'Encontre uma, inverta e pergunte: quem adoraria essa versão?',
    ]),
    g.rules,
    order('Como quebrar uma regra', ['Listar o que todo mundo faz', 'Escolher a regra mais intocável', 'Inverter e imaginar que é verdade', 'Achar quem amaria essa versão', 'Testar pequeno'], 'A inversão só vale quando encontra alguém que a queira.'),
    quiz('Qual destas é uma regra de restaurante que dá para inverter?', ['O cliente escolhe o prato', 'Comida alimenta', 'O fogo é quente'], 0, 'Menu surpresa é a inversão dela. As outras são natureza.'),
    match('Regra quebrada, negócio criado', [
      ['Loja precisa de vendedor', 'Mercadinho de autoatendimento no condomínio'],
      ['Aula tem hora marcada', 'Curso gravado'],
      ['Carro se compra', 'Carro por assinatura'],
      ['Roupa boa é nova', 'Brechó de curadoria'],
      ['Cozinha é do restaurante', 'Cozinha compartilhada para vários vendedores'],
    ]),
    choose(),
    mission('Escolha uma regra da sua casa e invente o contrário dela', 'Pergunte a alguém por que uma coisa é feita daquele jeito'),
  ]),
  lesson('6-4', 'De mãos amarradas', 'restricao', 'livre', 'Restrição não atrapalha: fecha a porta óbvia e força outra.', [
    learn('A restrição abre portas', [
      'Sem limite, a mente pega o caminho mais curto. Um limite bloqueia o caminho e obriga a procurar outro.',
      'Escolha limites que doam um pouco: sem uma letra, sem uma palavra, só com o que está à vista.',
    ]),
    g.noA,
    quiz('Por que a restrição ajuda?', ['Porque dá menos trabalho', 'Porque tira a resposta automática do caminho', 'Porque deixa tudo igual'], 1, 'Sem o óbvio, sobra o interessante.'),
    blackout('Só com as palavras que estão aqui', B.PASSAGES, { min: 5 }),
    rewrite('Diga sem a palavra proibida', [
      ['Nossa padaria tem pão quentinho e gostoso. (sem: pão)', 'O cheiro daqui acorda a rua antes do despertador.', 'Saiu do forno agora: a manteiga nem precisa de faca.'],
      ['Temos um curso de inglês muito bom. (sem: inglês)', 'Em oito semanas, você pede o café em Londres sem apontar.', 'Sua próxima entrevista pode ser em outra língua.'],
      ['Lavamos o seu carro com cuidado. (sem: carro)', 'Devolvemos o brilho que você esqueceu que existia.', 'O banco de trás volta a ser um lugar de gente.'],
    ], ['Não usa a palavra proibida', 'Dá para imaginar', 'Tem no máximo uma frase']),
    (rng) => {
      const [a, b, c] = sample(rng, B.WORDS, 3);
      return fields(`Uma história obrigada a usar: ${a}, ${b}, ${c}`, [['Começo', 'com uma das palavras'], ['Meio', 'com outra'], ['Fim', 'com a que sobrou']], { min: 1, goal: 2, type: 'historia', template: '{0}. {1}. {2}.' });
    },
    choose(),
  ]),
  lesson('6-5', 'O Kraken', 'conexao', 'livre', 'Chefão final: conexão forçada, chapéus e correnteza.', [
    learn('Tudo junto', [
      'Aqui você usa o que aprendeu: **divergir** sem julgar, **cruzar** mundos, olhar de **chapéu** em chapéu e obedecer à correnteza.',
      'Respire. O Kraken só aparece para quem desce fundo.',
    ]),
    g.forced({ goal: 6 }),
    hats(['verde', 'preto'], B.DILEMMAS),
    g.lightning({ chaos: true }),
    rate('A sua criatura sobrevive?', 'Escolha a melhor ideia deste mergulho.', 'sum', [
      ['Originalidade', 'já existe', 'nunca vi', 'Cruze com mais uma palavra sorteada.'],
      ['Utilidade', 'só graça', 'resolve algo', 'Aponte uma pessoa que usaria amanhã.'],
      ['Força para explicar', 'precisa de aula', 'entende na hora', 'Resuma em sete palavras.'],
    ]),
    choose(),
    mission('Conte a ideia do Kraken para alguém em uma frase', 'Passe um problema real seu por conexão forçada e chapéus na Oficina'),
  ]),
]);

export const criatividade = [superficie, recife, algas, naufragio, fendas, abismo];
