// Trail 4, for people who already read "Steal Like an Artist" (Austin Kleon) and want to use it.
// One lesson per principle, explained in our own words. Unofficial: not affiliated with the author.
import { pick } from '../../core/rng.js';
import * as B from '../banks.js';
import * as g from '../generators.js';
import { lesson, learn, quiz, sort, match, order, drawn, flip, fields, rate, rewrite, blackout, sketch, choose, mission } from '../steps.js';

const zone = (id, name, theme, depth, lessons) => ({ id, name, theme, depth, lessons });

const atelie = zone('atelie', 'Ateliê', 'Depois do livro: começar', '0 a 600 m', [
  lesson('k1-1', 'Colecione com critério', 'roubo', 'livre', 'Roubar bem é estudar várias fontes, misturar, transformar e dar crédito.', [
    learn('Nada vem do nada', [
      'Você leu **Roube como um Artista**, de Austin Kleon. Agora vamos usar. A primeira ideia: toda obra tem pais, e você pode **escolher** os seus.',
      'Roubar bem é **estudar, somar várias fontes, transformar e dar crédito**. Copiar uma pessoa só e assinar embaixo é plágio.',
    ], 'Some o ritmo de um cordelista com o humor da sua avó e um problema do seu bairro: já é outra coisa.'),
    sort('Transforma ou só copia?', ['Transforma', 'Copia'], [
      ['Misturar o ritmo de um poeta com o jeito de falar da sua avó', 0, 'Duas fontes viram algo novo.'],
      ['Publicar o texto de outra pessoa com o seu nome', 1, 'É plágio.'],
      ['Estudar como um filme cria suspense e usar na sua história', 0, 'Aprendeu a técnica.'],
      ['Decalcar o desenho de alguém e vender como seu', 1, 'Só reproduziu.'],
      ['Usar a estrutura de uma canção para falar do seu bairro', 0, 'Mesma forma, outro conteúdo.'],
      ['Levar a piada de outro comediante para o seu show', 1, 'Pegou a obra, não a técnica.'],
      ['Dizer de onde veio a ideia e ir além dela', 0, 'Crédito e transformação.'],
    ]),
    match('Os verbos do bom roubo', [
      ['Estudar', 'Conhecer a fundo alguém que você admira'],
      ['Somar', 'Juntar influências de áreas diferentes'],
      ['Transformar', 'Trocar o cenário, o público e o tom'],
      ['Creditar', 'Contar de onde veio'],
    ]),
    flip('Quem ou o que influencia você?', 'Pessoas, músicas, lugares, manias de família.', 'O que dá para roubar de cada um: o jeito, não a obra', { min: 3, goal: 7, placeholder: 'Uma influência…' }),
    g.retell,
    quiz('Onde guardar o que inspira?', ['Num arquivo de recortes que você revisita', 'Só na memória', 'Em lugar nenhum: atrapalha criar'], 0, 'Um arquivo de achados (fotos, frases, notas) vira matéria-prima para os dias secos.'),
    choose('Qual mistura você vai experimentar primeiro?'),
    mission('Comece um arquivo de achados: salve três coisas que moveram você hoje', 'Escolha um herói seu e descubra quem influenciou essa pessoa', 'Refaça algo que você ama mudando três coisas'),
  ]),
  lesson('k1-2', 'Comece antes de se achar', 'imitar', 'livre', 'Você descobre quem é fazendo. Imite para aprender e depois faça do seu jeito.', [
    learn('Ninguém nasce pronto', [
      'Esperar descobrir “quem eu sou” antes de criar é esperar para sempre. O estilo aparece **no fazer**, inclusive quando você imita quem admira.',
      '**Imitar** é copiar para aprender, em casa, sem publicar como seu. **Emular** é ir além: fazer do seu jeito, com o que só você tem.',
    ], 'Músicos aprendem tocando as canções dos outros. A própria voz chega no meio do caminho.'),
    order('Do copiar ao criar', ['Escolher quem você admira', 'Imitar para entender como funciona', 'Notar onde você não consegue igual', 'Assumir essa diferença como marca', 'Criar algo seu'], 'O que sai “errado” na imitação costuma ser o começo do seu estilo.'),
    quiz('O que você queria fazer saiu diferente do seu modelo. Isso é…', ['Uma pista do seu estilo', 'Prova de que você não leva jeito', 'Motivo para parar'], 0, 'A diferença mostra o que é só seu.'),
    rewrite('Emule em vez de clonar', [
      ['Um poema igual ao do seu poeta favorito, sobre o mesmo mar.', 'Os mesmos versos curtos, agora sobre o ônibus das seis.', 'A mesma calma do poeta, na fila da padaria.'],
      ['A mesma piada do comediante que você ama.', 'O mesmo ritmo de frase, com a sua família no lugar da dele.', 'A mesma estrutura, contada pelo seu cachorro.'],
      ['Um logotipo igual ao da marca que você admira.', 'A mesma simplicidade, com o traço torto da sua letra.', 'Um símbolo só, tirado de um objeto da sua loja.'],
    ], ['Aproveita a técnica', 'Traz algo da sua vida', 'Dá para saber que é sua']),
    drawn(['Coisas da sua vida que quase ninguém mais viveu', 'Jeitos seus de falar, cozinhar ou consertar', 'Manias suas que poderiam virar estilo'], { hint: 'É daqui que sai o que ninguém copia.', min: 4, goal: 8, placeholder: 'Uma coisa sua…' }),
    sketch(['Copie de olho um objeto e depois desenhe do seu jeito', 'Faça um autorretrato com poucos traços'], 'O que ficou com a sua cara?'),
    choose('Qual traço seu vai aparecer mais daqui para a frente?'),
    mission('Copie à mão um parágrafo que você ama e anote o que percebeu', 'Aja por dez minutos como a pessoa criativa que você quer ser'),
  ]),
  lesson('k1-3', 'Faça o que você queria ver', 'ler', 'livre', 'Crie a obra, o produto ou a piada que você gostaria de encontrar.', [
    learn('A obra que falta', [
      'Em vez de adivinhar o que “os outros” querem, faça o livro, o app ou a cena que **você** gostaria de encontrar.',
      'Olhe para o que você ama e para o que falta nisso: um final diferente, uma versão do seu bairro, um objeto que ninguém fez.',
    ], 'Quem sente falta de receitas para uma pessoa só já sabe o que escrever.'),
    drawn(['Coisas que você queria que existissem', 'Histórias que você queria ver contadas', 'Produtos que você compraria hoje'], { hint: 'Grandes ou bobas.', min: 4, goal: 9, placeholder: 'Eu queria…' }),
    flip('Algo que você ama mas podia ser melhor', 'Um filme, um produto, um lugar.', 'O que faltava em cada um?', { min: 3, goal: 6, placeholder: 'Uma coisa que amo…' }),
    match('Da falta ao projeto', [
      ['Um final que irritou você', 'Escrever o final que faria sentido'],
      ['Um app que quase resolve', 'Desenhar a versão para o seu caso'],
      ['Um gênero que você ama', 'Trazer as cenas para a sua cidade'],
      ['Um programa que acabou', 'Fazer o episódio que faltou'],
    ]),
    quiz('Qual é o filtro mais honesto para começar um projeto?', ['Eu mesmo usaria ou leria?', 'Todo mundo vai amar?', 'Parece com o que vende mais?'], 0, 'Se você é o primeiro fã, consegue julgar se está bom.'),
    fields('A obra que falta', [['O que eu amo', 'ex.: novela antiga'], ['O que falta nisso', 'ex.: gente da minha idade'], ['A minha versão', 'ex.: uma novela em áudio']], { template: 'Amo {0}, mas falta {1}. Minha versão: {2}.', min: 1, goal: 3 }),
    rate('Você faria isso mesmo?', 'Escolha a sua melhor “obra que falta”.', 'sum', [
      ['Vontade de ver pronto', 'pouca', 'enorme', 'Escolha outra falta, uma que incomode de verdade.'],
      ['Falta de verdade', 'já existe', 'ninguém fez', 'Procure o que já existe e aponte o que só a sua teria.'],
      ['Dá para começar hoje', 'não', 'sim', 'Reduza até caber numa tarde: uma página, uma cena, um protótipo.'],
    ]),
    mission('Faça em 20 minutos a primeira página da obra que você queria ler', 'Anote três obras que você ama e o que falta em cada uma'),
  ]),
  lesson('k1-4', 'Use as mãos', 'maos', 'livre', 'Telas são ótimas para arrumar. Para brincar, use papel, tesoura e objetos.', [
    learn('Pensar com o corpo', [
      'No computador a gente apaga antes de terminar a frase. No **papel**, o rabisco fica, e dele sai outra ideia.',
      'Uma prática útil é ter dois cantos: um **analógico** (papel, canetas, recortes) para criar e um **digital** para arrumar e publicar.',
    ]),
    sort('Mesa de criar ou mesa de arrumar?', ['Analógica', 'Digital'], [
      ['Rabiscar um mapa de ideias', 0, 'É brincadeira solta.'],
      ['Formatar o texto final', 1, 'É acabamento.'],
      ['Recortar palavras de uma revista velha', 0, 'As mãos mexem e a cabeça segue.'],
      ['Ajustar o tamanho das fotos', 1, 'Acabamento.'],
      ['Montar um protótipo de papelão', 0, 'Dá para ver e pegar.'],
      ['Publicar e responder comentários', 1, 'É distribuição.'],
      ['Desenhar a história em quadrinhos num caderno', 0, 'Primeiro rascunho.'],
    ]),
    sketch(['Desenhe uma ideia sua sem escrever nenhuma palavra', 'Desenhe o seu dia como se fosse um mapa'], 'Que ideia apareceu enquanto desenhava?'),
    blackout('Poema de apagamento', B.PASSAGES, { min: 5 }),
    quiz('Por que começar no papel?', ['Porque as mãos deixam brincar antes de corrigir', 'Porque telas não funcionam', 'Porque papel é sempre mais barato'], 0, 'Primeiro brincar, depois editar.'),
    drawn(['Coisas do lugar onde você está que poderiam virar material', 'Objetos da sua casa que poderiam virar protótipo', 'Sobras que você poderia transformar'], { hint: 'Olhe em volta agora.', min: 4, goal: 9, placeholder: 'Um material…' }),
    fields('Monte a sua mesa', [['Onde ela fica', 'ex.: canto da cozinha'], ['Três materiais', 'ex.: caderno, cola e revista'], ['Quando você vai usar', 'ex.: domingo cedo']], { template: 'Mesa de criar em {0}, com {1}, {2}.', min: 1, goal: 1 }),
    mission('Separe um canto com papel e caneta e use por dez minutos, sem celular', 'Faça um poema apagando palavras de um jornal ou folheto'),
  ]),
  lesson('k1-5', 'Projetos de lado', 'paralelo', 'livre', 'O que você faz por gosto alimenta o trabalho principal.', [
    learn('O que se faz por gosto', [
      'Projetos paralelos e hobbies não são fuga. É neles que a **brincadeira** acontece, e a brincadeira alimenta o trabalho sério.',
      'Com mais de um projeto, quando um trava você vai para o outro e continua em movimento. As ideias de um vazam para o outro.',
    ]),
    g.hobbyMix,
    quiz('Você tem um hobby que não dá dinheiro. O mais sábio costuma ser…', ['Manter: ele alimenta outras ideias', 'Largar: não serve para nada', 'Transformar em emprego já'], 0, 'Nem tudo precisa virar dinheiro para valer.'),
    flip('O que você faz só por prazer?', 'Cozinhar, jogar, cuidar de planta, cantar no chuveiro.', 'O que cada um ensina ao seu trabalho?', { min: 3, goal: 6, placeholder: 'Um prazer…' }),
    match('O que um hobby empresta', [
      ['Cozinhar', 'Provar e ajustar o tempero aos poucos'],
      ['Jardinagem', 'Esperar antes de podar'],
      ['Videogame', 'Dar fases e recompensas claras'],
      ['Música', 'Saber fazer pausa na hora certa'],
    ]),
    fields('Um projeto de domingo', [['O projeto', 'ex.: fotografar portas'], ['Quando', 'ex.: domingo, uma hora'], ['O que você quer aprender', 'ex.: olhar detalhes']], { template: 'Projeto de lado: {0}, {1}. Quero aprender: {2}.', min: 1, goal: 2 }),
    choose('Qual projeto de lado merece uma hora nesta semana?'),
    mission('Reserve uma hora nesta semana para um hobby sem objetivo', 'Comece um projeto pequeno que ninguém pediu'),
  ]),
]);

const galeria = zone('galeria', 'Galeria', 'Depois do livro: mostrar e cuidar', '600 a 1.300 m', [
  lesson('k2-1', 'Trabalhe e mostre', 'mostrar', 'livre', 'Faça bastante, depois compartilhe o que está aprendendo.', [
    learn('Faça bem e deixe ver', [
      'Não há atalho: primeiro vem o **trabalho**, muito, mesmo sem plateia. Depois vale **compartilhar** o que você está aprendendo, com os bastidores.',
      'Quem mostra o processo atrai gente que gosta das mesmas coisas, e é daí que surgem convites.',
    ]),
    sort('Mostrar ou guardar?', ['Mostrar', 'Guardar'], [
      ['Um rascunho e o que você aprendeu com ele', 0, 'Ensina alguém.'],
      ['Dados pessoais de um cliente', 1, 'Não são seus para publicar.'],
      ['Uma dica que poupou horas suas', 0, 'É útil.'],
      ['A briga de ontem com um colega', 1, 'Só gera ruído.'],
      ['O antes e depois do seu projeto', 0, 'Mostra evolução.'],
      ['A obra de outra pessoa sem dizer de quem é', 1, 'Parece que é sua.'],
      ['Uma pergunta que você não sabe responder', 0, 'Abre conversa.'],
    ]),
    rewrite('Conte o processo', [
      ['Olha meu desenho novo.', 'Desenhei mãos por uma semana. A terceira saiu menos estranha: o truque foi começar pela sombra.', 'Estou estudando mãos. Aqui estão as três piores tentativas e o que mudou na quarta.'],
      ['Fiz um bolo.', 'Meu bolo afundou duas vezes. Era o forno abrindo cedo demais. Hoje ele ficou de pé.', 'Testei três coberturas no mesmo bolo. Qual você provaria?'],
      ['Lancei meu site.', 'O botão mais usado do meu site é o que quase tirei. O que aprendi sobre palpites.', 'Meu site tem uma página só. Aqui está o que cortei e por quê.'],
    ], ['Conta algo que aprendeu', 'Mostra um pedaço do processo', 'Convida a conversar']),
    drawn(['Coisas do seu processo que dá para mostrar', 'Erros seus que ensinariam alguém', 'Perguntas que você está tentando responder'], { hint: 'Bastidor também é conteúdo.', min: 4, goal: 8, placeholder: 'Dá para mostrar…' }),
    quiz('Antes de publicar, uma boa pergunta é…', ['“Isto ajuda ou diverte alguém?”', '“Isto vai viralizar?”', '“Isto está perfeito?”'], 0, 'Utilidade e graça são alvos que você controla melhor do que o alcance.'),
    fields('Seu primeiro bastidor', [['O que você tentou', 'ex.: fazer pão'], ['O que deu errado', 'ex.: não cresceu'], ['O que aprendeu', 'ex.: a água estava quente demais']], { template: 'Tentei {0}. Deu errado: {1}. Aprendi: {2}.', min: 1, goal: 1 }),
    order('O ciclo de mostrar', ['Fazer bastante, mesmo que ninguém veja', 'Escolher o que vale mostrar', 'Contar o que aprendeu', 'Responder quem aparecer', 'Voltar ao trabalho'], 'O ciclo termina onde começou: fazendo.'),
    mission('Publique um bastidor de algo que você está fazendo', 'Mostre um rascunho a uma pessoa e pergunte o que ela entendeu'),
  ]),
  lesson('k2-2', 'Seu lugar, seu mundo', 'lugar', 'livre', 'A internet leva você a qualquer turma. Sair de casa leva ideias até você.', [
    learn('Onde você está conta menos', [
      'Dá para achar a sua turma de qualquer cidade. Você monta um mundo com livros, referências e gente que escolheu.',
      'Ainda assim, mudar de cenário muda o olhar. “Viajar” pode ser um bairro novo, uma profissão que você não conhece ou uma tarde de silêncio.',
    ]),
    drawn(['Lugares perto de você que ninguém fotografa', 'Coisas do seu bairro que só quem mora aí conhece', 'Pessoas por perto que fazem algo raro'], { hint: 'O perto também é exótico.', min: 4, goal: 9, placeholder: 'Perto de mim…' }),
    quiz('Morar longe dos grandes centros significa que…', ['Dá para buscar pares e referências a distância', 'Não dá para criar nada relevante', 'É melhor copiar o que se faz na capital'], 0, 'Seu lugar ainda é material que ninguém mais tem do mesmo jeito.'),
    flip('O que só existe onde você mora?', 'Comidas, expressões, festas, profissões.', 'Transforme cada um em uma ideia', { min: 3, goal: 6, placeholder: 'Só aqui…' }),
    match('Jeitos de viajar sem passagem', [
      ['Ofício estranho', 'Ler sobre um trabalho que você não conhece'],
      ['Bairro novo', 'Descer um ponto antes e caminhar'],
      ['Outra turma', 'Entrar num grupo de quem faz outra coisa'],
      ['Solidão', 'Uma tarde sem ninguém, para ouvir a própria cabeça'],
    ]),
    fields('Sua turma', [['Quem você quer conhecer', 'ex.: quem faz quadrinhos'], ['Onde essa gente está', 'ex.: feira de sábado'], ['O que você leva para a conversa', 'ex.: um desenho seu']], { template: 'Quero conhecer {0}. Estão em {1}. Levo {2}.', min: 1, goal: 2 }),
    sketch(['Desenhe o mapa do seu bairro com os lugares que dão ideia', 'Desenhe o mundo que você quer montar em volta de você'], 'Qual lugar você vai visitar?'),
    choose('Qual lugar ou pessoa você vai procurar?'),
    mission('Vá a um lugar diferente e anote três detalhes que você nunca tinha visto', 'Escreva a alguém cujo trabalho você admira, com uma pergunta específica'),
  ]),
  lesson('k2-3', 'Gentileza rende', 'gentileza', 'livre', 'O mundo é pequeno. Elogie, agradeça e transforme irritação em trabalho.', [
    learn('O mundo é pequeno', [
      'Falar bem do trabalho dos outros, agradecer e colaborar abre portas. Responder no calor quase sempre fecha.',
      'Quando algo irritar você na internet, use a energia para **fazer** alguma coisa. E guarde os elogios que receber para os dias ruins.',
    ]),
    sort('Abre portas ou fecha?', ['Abre', 'Fecha'], [
      ['Dizer exatamente o que gostou numa obra', 0, 'Elogio específico é presente.'],
      ['Xingar um criador para ganhar curtidas', 1, 'A conta chega.'],
      ['Citar quem ensinou você', 0, 'Gratidão visível.'],
      ['Responder uma crítica no calor da raiva', 1, 'Difícil de apagar.'],
      ['Apresentar duas pessoas que deveriam se conhecer', 0, 'Generosidade que volta.'],
      ['Diminuir o projeto de um colega numa roda', 1, 'As pessoas lembram.'],
      ['Agradecer a quem ajudou quando ninguém via', 0, 'Constrói confiança.'],
    ]),
    rewrite('Do ataque à construção', [
      ['Esse vídeo é horrível, você não sabe nada.', 'Gostei do tema. O som está baixo no começo: um microfone mais perto ajudaria.', 'A ideia do segundo minuto é ótima. Daria um vídeo só sobre ela.'],
      ['Copiaram a minha ideia, que absurdo!', 'Que bom ver esse tema andando. A minha versão vai por outro caminho, e é este.', 'Vi que pensamos parecido. Topa trocar uma ideia?'],
    ], ['Fala da obra, não da pessoa', 'Aponta algo bom ou útil', 'Deixa a porta aberta']),
    drawn(['Pessoas a quem você pode agradecer, e por quê', 'Trabalhos que mudaram o seu jeito de pensar', 'Gente pouco elogiada que merece'], { hint: 'Nome e motivo.', min: 3, goal: 7, placeholder: 'Obrigado a…' }),
    quiz('Um comentário maldoso apareceu no seu trabalho. O que fazer primeiro?', ['Esperar antes de responder', 'Responder na hora, à altura', 'Apagar tudo o que você já fez'], 0, 'Com o tempo, dá para separar o que é útil do que é só barulho.'),
    fields('Uma carta de fã', [['Para quem', 'uma pessoa que criou algo'], ['O que a obra fez em você', 'seja específico'], ['Uma pergunta ou um presente', 'sem cobrar resposta']], { template: 'Carta para {0}: {1}. {2}', min: 1, goal: 2 }),
    flip('O que irrita você no trabalho dos outros?', 'Sem citar nomes.', 'Transforme cada irritação num projeto seu', { min: 3, goal: 6, placeholder: 'Irrita-me…' }),
    mission('Mande um elogio específico a alguém que criou algo de que você gostou', 'Crie um arquivo de elogios para abrir num dia ruim'),
  ]),
  lesson('k2-4', 'Vida calma, obra ousada', 'chato', 'livre', 'Rotina estável dá energia para arriscar na obra.', [
    learn('Guarde energia para o que importa', [
      'Uma vida com sono, contas em dia e um **horário fixo** para criar não é sem graça: é o que sustenta a ousadia no papel.',
      'Um emprego pode pagar as contas e ainda dar material. Um **diário de bordo** curto, com o que aconteceu no dia, ajuda a lembrar e a ver progresso.',
    ]),
    sort('Ajuda ou atrapalha a criar?', ['Ajuda', 'Atrapalha'], [
      ['Um horário curto e fixo todo dia', 0, 'O hábito faz o começo ser automático.'],
      ['Esperar um fim de semana inteiro livre', 1, 'Ele quase nunca vem.'],
      ['Dormir bem', 0, 'Cabeça descansada liga pontos.'],
      ['Fazer dívida para parecer artista', 1, 'A preocupação come a atenção.'],
      ['Anotar o que aconteceu hoje', 0, 'Vira memória e material.'],
      ['Trocar de ferramenta toda semana', 1, 'O tempo vai para a novidade.'],
      ['Deixar o material pronto na véspera', 0, 'Menos atrito para começar.'],
    ]),
    order('Monte uma rotina possível', ['Escolher um horário curto e fixo', 'Preparar o material na véspera', 'Criar sem julgar por 20 minutos', 'Anotar no diário o que fez', 'Descansar'], 'Pequeno e repetido vence grande e raro.'),
    fields('Seu horário', [['A que horas', 'ex.: 7h'], ['Onde', 'ex.: na mesa da cozinha'], ['O que fazer lá', 'ex.: uma página']], { template: 'Todo dia às {0}, {1}: {2}.', min: 1, goal: 1 }),
    quiz('Chegou o horário e não há ideia nenhuma. O que fazer?', ['Aparecer mesmo assim e fazer algo pequeno', 'Esperar a inspiração voltar', 'Abandonar a rotina'], 0, 'A inspiração costuma chegar depois que a mão já começou.'),
    drawn(['Diário de bordo: o que aconteceu hoje', 'Diário de bordo: o que você ouviu hoje', 'Diário de bordo: o que deu certo e errado hoje'], { hint: 'Fatos curtos, sem capricho.', min: 4, goal: 10, timer: 120, placeholder: 'Hoje…' }),
    rate('Sua base está de pé?', 'Seja honesto: isto é só para você.', 'sum', [
      ['Sono', 'ruim', 'bom', 'Marque uma hora para desligar as telas e cumpra por três dias.'],
      ['Horário de criar', 'nenhum', 'todo dia', 'Comece com quinze minutos, sempre no mesmo momento.'],
      ['Contas em ordem', 'apertado', 'organizado', 'Anote o que entra e o que sai nesta semana.'],
    ]),
    mission('Marque no calendário 15 minutos diários para criar e cumpra hoje', 'Escreva três linhas no diário de bordo antes de dormir'),
  ]),
  lesson('k2-5', 'Menos é mais', 'subtracao', 'livre', 'Escolher o que fica de fora é parte da criação.', [
    learn('Cortar também é criar', [
      'Com tanta coisa disponível, quem escolhe o que **deixar de fora** se destaca. Sem limite, tudo parece possível e nada começa.',
      'Coloque restrições de propósito: pouco tempo, poucas cores, um só material, uma página. O limite obriga a inventar.',
    ]),
    blackout('Tire o que é enfeite', B.ADS, { mode: 'cut', min: 12 }),
    quiz('Qual começo tem mais chance de sair do papel?', ['Um livro sobre tudo da vida', 'Dez páginas sobre a feira de sábado', 'Uma obra que mude a literatura'], 1, 'Um recorte pequeno e claro dá para terminar.'),
    rewrite('Deixe só o essencial', [
      ['Um aplicativo completo com conversa, fotos, loja, agenda, pontos e vídeos para todo mundo.', 'Um aplicativo que lembra você de regar as plantas.', 'Uma agenda de barbearia que faz uma coisa: confirmar o horário.'],
      ['Um show com música, mágica, piadas, poesia e sorteio sobre a vida inteira.', 'Dez minutos de piadas sobre morar com os pais aos trinta.', 'Cinco músicas sobre o mesmo ponto de ônibus.'],
      ['Uma marca de roupa, comida, móveis e cursos para qualquer idade.', 'Aventais para quem cozinha em casa.', 'Uma camiseta, três cores, feita por costureiras do bairro.'],
    ], ['Tem uma ideia principal', 'Dá para entender num fôlego', 'Tirou o que era enfeite']),
    (rng) => flip(`O que ${pick(rng, B.PRODUCTS)} sempre tem?`, 'Liste as peças obrigatórias.', 'Remova uma de cada vez: o que nasce?', { min: 3, goal: 6, placeholder: 'Sempre tem…' }),
    drawn(['Projetos que caberiam numa única tarde', 'Obras feitas com um só material', 'Histórias que caberiam num guardanapo'], { hint: 'O limite é o motor.', min: 3, goal: 8, placeholder: 'Um projeto enxuto…' }),
    choose('Qual projeto pequeno você termina primeiro?'),
    mission('Corte um terço de algo que você escreveu e veja o que melhora', 'Faça um projeto usando só três materiais'),
  ]),
]);

export const artista = [atelie, galeria];
