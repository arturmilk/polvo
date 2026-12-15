// Trail 3, comedy: how a joke works, then how to find your own voice and build a set.
import { pick } from '../../core/rng.js';
import * as B from '../banks.js';
import * as g from '../generators.js';
import { lesson, learn, quiz, sort, match, order, list, drawn, flip, fields, rate, rewrite, blackout, sketch, choose, mission } from '../steps.js';

const zone = (id, name, theme, depth, lessons) => ({ id, name, theme, depth, lessons });
const cap = (text) => text[0].toUpperCase() + text.slice(1);

const palco = zone('palco', 'Palco', 'A máquina da piada', '0 a 500 m', [
  lesson('c1-1', 'Caminho e surpresa', 'surpresa', 'piada', 'A primeira parte monta uma expectativa. A segunda entrega outra coisa.', [
    learn('Montagem e soco', [
      'Quase toda piada tem duas partes: a **montagem**, que leva o público a imaginar um caminho, e o **soco**, que revela outro.',
      'A surpresa precisa fazer sentido depois: o público olha para trás e pensa “claro!”.',
    ], '“Meu médico mandou cortar o açúcar. Agora como o bolo sem faca.”'),
    quiz('“Finalmente arrumei o meu quarto.” Qual soco surpreende mais?', ['Agora está muito organizado.', 'Achei o meu irmão, sumido desde 2019.', 'Levou a tarde inteira.'], 1, 'Você esperava uma arrumação e veio um resgate.'),
    sort('É montagem ou é soco?', ['Montagem', 'Soco'], [
      ['“Meu avô era um homem de poucas palavras.”', 0, 'Abre um caminho.'],
      ['“Três, na verdade. E duas eram palavrão.”', 1, 'Quebra o caminho.'],
      ['“Comecei uma dieta nova.”', 0, 'É a promessa.'],
      ['“Já perdi duas semanas.”', 1, 'Perdeu, mas não o que se esperava.'],
      ['“Sou ótimo em guardar dinheiro.”', 0, 'Elogio a si mesmo pede uma queda.'],
      ['“Guardei tão bem que não acho.”', 1, 'O talento vira problema.'],
      ['“Minha casa tem vista para o mar.”', 0, 'Uma boa imagem de partida.'],
      ['“É só subir no vizinho com um binóculo.”', 1, 'Desmancha a imagem.'],
    ]),
    g.expected,
    g.unexpected,
    rewrite('Faça o final mudar de caminho', [
      ['Acordei cedo para correr e fui correr.', 'Acordei cedo para correr. Corri de volta para a cama.', 'Acordei cedo para correr, e o despertador me alcançou.'],
      ['Meu cachorro é muito inteligente.', 'Meu cachorro é tão inteligente que finge não saber sentar para eu parar de pedir.', 'Meu cachorro é muito inteligente: já aprendeu a dizer não.'],
      ['Fui ao banco e esperei muito.', 'Fui ao banco e esperei tanto que saí aposentado.', 'Fui ao banco abrir uma conta e saí afilhado do gerente.'],
    ], ['O começo aponta para um lado', 'O fim vai para outro', 'Faz sentido depois']),
    choose('Qual soco você vai testar em voz alta?'),
    mission('Conte uma piada sua para alguém e repare em que palavra a pessoa ri', 'Anote três coisas do seu dia que deram o contrário do esperado'),
  ]),
  lesson('c1-2', 'Soco no fim', 'enxugar', 'piada', 'A palavra engraçada vai por último, e o que sobra sai.', [
    learn('Economia de palavras', [
      'O riso vem na **última** informação. Se depois do soco vem mais frase, o público ri no meio ou nem ri.',
      'Corte explicações, adjetivos repetidos e tudo que não ajuda a montar o caminho ou a quebrá-lo.',
    ], 'Longo: “Eu sou muito, muito ansioso mesmo, demais.” Curto: “Sou tão ansioso que já me preocupei com o fim desta frase.”'),
    order('Monte a piada na melhor ordem', ['Meu pai é tão econômico', 'que no aniversário dele', 'a vela do bolo', 'é alugada.'], 'A palavra que quebra, “alugada”, fica por último.'),
    quiz('Qual versão termina no soco?', ['Alugada é a vela do meu pai, que é econômico.', 'Meu pai é tão econômico que a vela do bolo é alugada.', 'Meu pai aluga vela porque ele é econômico demais.'], 1, 'Na segunda, nada vem depois da surpresa.'),
    blackout('Corte o que não ajuda', B.BLOATED, { mode: 'cut', min: 10 }),
    sort('Termina no soco?', ['Termina', 'Sobra frase'], [
      ['Meu Wi-Fi é tão lento que a novela chega no mês seguinte.', 0, 'A imagem fecha a frase.'],
      ['Meu Wi-Fi é tão lento, e isso me irrita muito todo dia, é horrível.', 1, 'Depois da ideia vem só reclamação.'],
      ['Fiz academia por um dia. Ainda estou me recuperando.', 0, 'O fim é a revelação.'],
      ['Fiquei dolorido depois da academia porque não treino, sabe, faz tempo.', 1, 'Explica em vez de surpreender.'],
      ['Comecei a guardar dinheiro. Já achei onde.', 0, 'Curto, com a virada no fim.'],
      ['Guardar dinheiro é difícil, e eu digo isso porque tentei e foi complicado.', 1, 'Não há soco, só opinião.'],
    ]),
    rewrite('Leve o soco para o fim', [
      ['O rato pediu para dividir o aluguel, porque a minha casa é pequena.', 'Minha casa é tão pequena que o rato pediu para dividir o aluguel.', 'Minha casa é tão pequena que até o rato mora de favor.'],
      ['Vendi a torradeira porque o meu carro gasta muita gasolina.', 'Meu carro bebe tanto que vendi a torradeira para encher o tanque.', 'Meu carro gasta tanto que o frentista me chama pelo apelido.'],
      ['O boleto venceu enquanto eu esperava o atendimento demorado do banco.', 'O atendimento demorou tanto que o boleto venceu na minha mão.', 'Fiquei tanto na fila que o boleto fez aniversário.'],
    ], ['O soco é a última informação', 'Não explica depois', 'A frase ficou enxuta']),
    fields('Sua piada em duas peças', [['Montagem', 'leve o público para um lado'], ['Soco', 'a virada, curta']], { template: '{0}. {1}.', min: 1, goal: 3, type: 'piada' }),
    choose('Qual é a sua versão mais curta?'),
    mission('Pegue uma piada que você conta e corte um terço das palavras', 'Grave-se contando uma piada e veja onde sobra frase'),
  ]),
  lesson('c1-3', 'Duplo sentido', 'duplo', 'piada', 'Uma palavra com dois sentidos: comece em um, termine no outro.', [
    learn('A porta de duas folhas', [
      'Algumas palavras têm dois sentidos: **banco**, **manga**, **pena**, **ponto**. A montagem usa um e o soco revela o outro.',
      'Funciona melhor quando a frase soa natural nos dois sentidos. Se precisar explicar, troque a palavra.',
    ], '“O banco me ofereceu um assento. Recusei: ali até sentar cobra juros.”'),
    quiz('Qual frase brinca com os dois sentidos de “manga”?', ['Comi uma manga doce no almoço.', 'Arregacei a manga e ela ficou ofendida: queria ser sobremesa.', 'A manga da camisa está rasgada.'], 1, 'Usa o sentido da roupa e revela o da fruta.'),
    match('Uma palavra, dois sentidos', [
      ['Vela', 'Acende no bolo e empurra o barco'],
      ['Rede', 'Balança na varanda e pega peixe'],
      ['Pena', 'Voa com a ave e dá no coração'],
      ['Chave', 'Abre a porta e aperta parafuso'],
      ['Nota', 'Paga a conta e sai no boletim'],
    ]),
    g.puns,
    sort('Tem duplo sentido?', ['Tem', 'Não tem'], [
      ['O eletricista terminou o noivado: faltava conexão.', 0, 'Conexão elétrica e afetiva.'],
      ['O eletricista chegou cedo.', 1, 'Só informa.'],
      ['Plantei bananeira a tarde toda e não nasceu banana.', 0, 'Plantar bananeira é ficar de ponta-cabeça.'],
      ['Plantei uma muda de banana no quintal.', 1, 'Sentido literal.'],
      ['O padeiro reclama que está sem massa.', 0, 'Massa de pão e dinheiro.'],
      ['O padeiro acorda muito cedo.', 1, 'Não brinca com nada.'],
      ['Saí da fábrica de elevadores: era muito alto e baixo.', 0, 'Literal e figurado.'],
      ['Trabalho numa fábrica de elevadores.', 1, 'Só descreve.'],
    ]),
    fields('Monte um trocadilho', [['A palavra', 'ex.: folha'], ['O primeiro sentido', 'a montagem, para um lado'], ['O outro sentido', 'o soco que revela']], { template: '{0}: {1}. {2}.', min: 1, goal: 3, type: 'piada' }),
    choose('Qual trocadilho arranca um gemido e uma risada?'),
    mission('Ache uma placa ou anúncio com duplo sentido e anote', 'Conte um trocadilho seu para alguém da sua casa'),
  ]),
  lesson('c1-4', 'O detalhe certo', 'detalhe', 'piada', 'Específico é engraçado: troque o genérico por nome, número e cheiro.', [
    learn('Genérico não faz rir', [
      '“Um carro velho” é um conceito. “Um Fusca 72 que só liga se você cantar” é uma **imagem**.',
      'Número exato, marca, lugar, cheiro, hora e nome próprio deixam a cena viva e o exagero crível.',
    ], 'Em vez de “minha tia fala muito”: “minha tia Sônia narrou o próprio exame no grupo da família, ao vivo”.'),
    sort('Genérico ou específico?', ['Genérico', 'Específico'], [
      ['Um vizinho barulhento', 0, 'Poderia ser qualquer um.'],
      ['O vizinho do 302 que ensaia trombone às 6h07', 1, 'Tem lugar, hora e instrumento.'],
      ['Uma comida estranha', 0, 'Estranha como?'],
      ['Lasanha de gelatina com azeitona', 1, 'Dá até para sentir o gosto.'],
      ['Um dia quente', 0, 'Todo verão tem.'],
      ['Quarenta e um graus no ponto de ônibus sem sombra', 1, 'Número e lugar.'],
      ['Uma roupa feia', 0, 'Sem imagem.'],
      ['Bermuda de tactel com estampa de golfinho', 1, 'Visível na hora.'],
    ]),
    g.specific,
    quiz('Qual frase é mais engraçada?', ['O meu chefe é muito exigente.', 'O meu chefe pede relatório até em velório.', 'O meu chefe é exigente demais da conta.'], 1, 'Uma ação concreta num lugar inesperado.'),
    rewrite('Pinte o quadro', [
      ['O hotel era ruim.', 'O hotel era tão ruim que a barata deixou uma estrela na avaliação.', 'No hotel, o café da manhã era um pão e a foto de um segundo pão.'],
      ['Minha avó cozinha muito.', 'Minha avó pergunta “já comeu?” com a panela de feijoada na mão, às 7h.', 'Minha avó faz almoço para vinte e reclama que ninguém veio, com vinte na mesa.'],
      ['O ônibus estava cheio.', 'O ônibus estava tão cheio que desci levando o cotovelo de outra pessoa.', 'No 8012 das 18h, conheci intimamente a mochila de um estudante.'],
    ], ['Tem nome, número ou lugar', 'Dá para desenhar', 'Nada sobra depois do soco']),
    sketch(['Desenhe o detalhe mais ridículo que você lembrar', 'Desenhe o vizinho mais barulhento do mundo'], 'Legenda com um número exato'),
    choose('Qual detalhe vai para o seu repertório?'),
    mission('Anote três detalhes bem específicos que ouvir hoje', 'Troque uma palavra genérica de uma história sua por um nome próprio'),
  ]),
  lesson('c1-5', 'Comparação maluca', 'comparacao', 'piada', 'Junte duas coisas distantes e diga o porquê: a graça está na ligação.', [
    learn('É tipo… porque…', [
      'A comparação cômica une dois mundos e só funciona quando o **porquê** é verdadeiro e inesperado.',
      'Escolha uma coisa comum, ache uma característica dela e procure outro mundo onde essa característica é exagerada.',
    ], '“Reunião sem pauta é tipo elevador quebrado: todo mundo preso esperando alguém resolver.”'),
    quiz('O que faz uma comparação funcionar?', ['As duas coisas serem parecidas em tudo', 'Um porquê claro e inesperado', 'Usar palavras difíceis'], 1, 'Sem o porquê, vira só uma frase esquisita.'),
    g.compare,
    match('Complete as comparações', [
      ['Segunda-feira é tipo boleto', 'porque chega mesmo que você finja que não viu.'],
      ['Meu cabelo é tipo novela', 'porque todo dia tem um drama novo.'],
      ['Grupo da família é tipo panela de pressão', 'porque uma hora alguém apita.'],
      ['Dieta é tipo senha nova', 'porque eu esqueço no segundo dia.'],
      ['Atendimento automático é tipo labirinto', 'porque você sempre volta ao começo.'],
    ]),
    fields('Sua comparação em três peças', [['A coisa comum', 'ex.: fila do banco'], ['O outro mundo', 'ex.: um casamento longo'], ['O porquê', 'o elo entre os dois']], { template: '{0} é tipo {1}, porque {2}.', min: 1, goal: 3, type: 'piada' }),
    sort('A comparação pinta ou só repete?', ['Pinta', 'Repete'], [
      ['Rápido como fofoca no prédio', 0, 'Todo mundo sabe o quanto é rápido.'],
      ['Rápido como uma coisa muito rápida', 1, 'Não diz nada.'],
      ['Silencioso como adolescente lavando louça', 0, 'Imagem inesperada.'],
      ['Muito silencioso, bem silencioso', 1, 'Só repete.'],
      ['Caro como estacionamento de aeroporto', 0, 'Dói no bolso só de ler.'],
      ['Caro de um jeito muito caro', 1, 'Sem imagem.'],
    ]),
    choose('Qual comparação você usaria numa conversa?'),
    mission('Use uma comparação sua numa conversa e repare na reação', 'Anote cinco coisas irritantes e o que cada uma lembra'),
  ]),
]);

const bastidores = zone('bastidores', 'Bastidores', 'Voz própria e set', '500 a 1.100 m', [
  lesson('c2-1', 'Humor de observação', 'observacao', 'piada', 'O que todo mundo faz e ninguém comenta já é quase uma piada.', [
    learn('Olhe como se fosse a primeira vez', [
      'O humor de observação acha o **absurdo no normal**: a mania que todos têm, a regra que ninguém entende.',
      'Descreva a cena como um visitante de outro planeta. Depois diga o que ninguém tem coragem de dizer.',
    ], '“Por que a gente abre a geladeira três vezes, como se o bolo fosse aparecer?”'),
    g.habits,
    sort('Observação ou só opinião?', ['Observação', 'Opinião'], [
      ['No elevador, todos encaram o número do andar como se fosse final de campeonato', 0, 'Descreve um comportamento.'],
      ['Elevador é muito chato', 1, 'Só opinião.'],
      ['A gente diz “passa lá em casa” torcendo para a pessoa não passar', 0, 'Revela o que muitos fazem.'],
      ['As pessoas são falsas', 1, 'Julgamento geral.'],
      ['Ninguém sabe para onde olhar enquanto cantam parabéns', 0, 'Uma cena que todo mundo viveu.'],
      ['Aniversário é bobagem', 1, 'Sem cena.'],
    ]),
    (rng) => {
      const moment = pick(rng, B.MOMENTS);
      return fields(`Observe: alguém ${moment}`, [['O que todo mundo faz', 'o gesto comum'], ['O que ninguém comenta', 'o absurdo escondido'], ['A frase que fecha', 'o soco']], { template: `${cap(moment)}: {0}. E ninguém comenta: {1}. {2}.`, min: 1, goal: 2, type: 'piada' });
    },
    quiz('De onde costuma vir a melhor observação?', ['De algo que você viveu e reparou', 'De uma lista de piadas prontas', 'De um assunto que você não conhece'], 0, 'O detalhe verdadeiro faz o público se reconhecer.'),
    flip('Manias da sua casa que visita estranha', 'Aquelas que só fazem sentido aí dentro.', 'Exagere cada uma até virar cena', { type: 'piada', placeholder: 'Uma mania…' }),
    choose('Qual observação faria a sala dizer “é verdade”?'),
    mission('Passe dez minutos num lugar cheio só observando e anote três manias', 'Pergunte a alguém qual mania sua é a mais estranha'),
  ]),
  lesson('c2-2', 'Sua persona', 'persona', 'piada', 'O público ri mais quando sabe quem está falando.', [
    learn('Quem é você no palco', [
      'A **persona** é uma versão sua com um traço ligado no máximo: o medroso, o mão de vaca, a planejadora que planeja até o improviso.',
      'Ela dá um ponto de vista. A mesma fila do banco vira outra piada conforme quem conta.',
    ]),
    match('Cada persona na fila do banco', [
      ['O mão de vaca', '“Fiquei duas horas, mas o ar-condicionado era de graça.”'],
      ['A ansiosa', '“Ensaiei 40 vezes e gritei bom dia para o caixa eletrônico.”'],
      ['O competitivo', '“Ultrapassei uma senhora de 80 anos. Sem arrependimento.”'],
      ['A dramática', '“Entrei jovem. Saí fazendo testamento.”'],
      ['O preguiçoso', '“Deitei no chão e esperei o banco vir até mim.”'],
    ]),
    drawn((rng) => `Persona “${pick(rng, B.TRAITS)}” em: ${pick(rng, B.SITUATIONS).toLowerCase()}`, { hint: 'Reaja do jeito que só essa pessoa reagiria.', type: 'piada', min: 3, goal: 6, placeholder: 'Uma fala…' }),
    quiz('Para achar a sua persona, o melhor ponto de partida é…', ['Um traço real seu, aumentado', 'Imitar o comediante do momento', 'Falar de tudo do mesmo jeito'], 0, 'Traço real rende material sem fim e soa verdadeiro.'),
    fields('Desenhe a sua persona', [['O traço que os amigos citam', 'ex.: perfeccionismo'], ['O que ela mais odeia', 'ex.: improviso'], ['O que ela diria numa festa', 'uma fala']], { template: 'Persona: {0}. Odeia {1}. Diria: “{2}”.', min: 1, goal: 2, type: 'piada' }),
    sort('Fala da persona medrosa ou da confiante?', ['Medrosa', 'Confiante'], [
      ['“Li o manual do micro-ondas duas vezes antes de apertar.”', 0, 'Cautela extrema.'],
      ['“Apertei todos os botões; algum há de esquentar.”', 1, 'Zero medo.'],
      ['“Levei um kit de primeiros socorros para a padaria.”', 0, 'Preparo ansioso.'],
      ['“Nunca li um contrato e continuo vivo, por enquanto.”', 1, 'Otimismo sem base.'],
      ['“Pedi desculpa para o cachorro que latiu para mim.”', 0, 'Medo até do conflito.'],
      ['“Peguei o microfone do karaokê sem saber a música.”', 1, 'Coragem de sobra.'],
    ]),
    choose('Qual fala combina mais com você?'),
    mission('Pergunte a três amigos qual é o seu traço mais engraçado', 'Conte um dia comum seu exagerando um único traço'),
  ]),
  lesson('c2-3', 'Callback', 'callback', 'piada', 'Traga de volta algo que o público já riu. A memória vira risada.', [
    learn('A piada que volta', [
      'Um **callback** retoma um detalhe de antes num lugar novo. O público ri duas vezes: da piada e de se lembrar.',
      'Plante o detalhe cedo, deixe o assunto mudar e colha quando ninguém espera.',
    ], 'No começo: “meu vizinho toca trombone”. Muito depois, no casamento: “e adivinha quem era a orquestra”.'),
    quiz('Quando o callback funciona melhor?', ['Logo na frase seguinte', 'Depois que o público quase esqueceu', 'Antes de o detalhe aparecer'], 1, 'A distância faz a volta surpreender.'),
    order('Monte um set com callback', ['“Meu dentista puxa papo com a mão na minha boca.”', '“Passei o feriado na casa da minha sogra.”', '“Ela mora longe: três horas para andar três quadras.”', '“E no fim, ela puxou papo com a mão na minha boca. É dentista.”'], 'O detalhe do dentista volta no fim, num lugar novo.'),
    (rng) => fields(`Plante e colha: ${pick(rng, ['um guarda-chuva quebrado', 'o bolo de cenoura da sua tia', 'um pombo atrevido', 'uma meia sem par', 'o grito do vendedor de pamonha', 'uma senha esquecida'])}`, [['Plantar', 'mencione de leve'], ['Desviar', 'mude de assunto'], ['Colher', 'traga de volta num lugar inesperado']], { template: '{0}. (…) {1}. (…) {2}.', min: 1, goal: 2, type: 'piada' }),
    g.habits,
    rewrite('Feche voltando ao começo', [
      ['Começo: meu chefe adora planilha. Final: e depois fui para casa.', 'Cheguei em casa e meu bebê me entregou o relatório do dia em colunas.', 'Fui dormir e sonhei em células mescladas.'],
      ['Começo: minha sogra faz lasanha para vinte. Final: a viagem foi boa.', 'Na volta, a lasanha veio no porta-malas e pagou pedágio.', 'O avião atrasou porque a lasanha não passou no raio-x.'],
      ['Começo: comprei uma esteira. Final: e comecei um curso.', 'O curso é ótimo. Penduro o certificado na esteira.', 'Estudo na esteira: é o primeiro uso dela, e é sentado.'],
    ], ['Retoma um detalhe do começo', 'Num contexto novo', 'Fecha a história']),
    choose('Que detalhe vale a pena fazer voltar?'),
    mission('Numa conversa, retome uma piada que apareceu antes', 'Escreva três piadas curtas e ligue a última à primeira'),
  ]),
  lesson('c2-4', 'Tags: mais um soco', 'tags', 'piada', 'Depois do soco o público está quente. Um acréscimo curto rende outra risada.', [
    learn('O “e ainda por cima”', [
      'Uma **tag** é uma frase curta depois do soco, na mesma premissa, sem montar nada novo.',
      'Pergunte: o que aconteceu depois? O que alguém disse? O que piorou?',
    ], '“Meu Wi-Fi é tão lento que a novela chega no mês seguinte.” Tag: “Ainda não sei quem matou.”'),
    quiz('Qual é uma tag de “Fiz academia por um dia. Ainda estou me recuperando.”?', ['Também comprei um livro sobre nutrição.', 'O médico me deu três meses de atestado e um abraço.', 'Academia anda cara no Brasil.'], 1, 'Continua na mesma premissa e aumenta.'),
    g.tags,
    order('Do soco às tags', ['Meu chefe pediu para eu pensar fora da caixa.', 'Agora eu trabalho na calçada.', 'O guardador de carros virou meu gerente.', 'Semana que vem peço aumento em moedas.'], 'Cada tag empurra a mesma ideia um degrau acima.'),
    sort('É tag ou assunto novo?', ['Tag', 'Assunto novo'], [
      ['Depois da piada do Wi-Fi: “O técnico chorou comigo.”', 0, 'Mesma premissa.'],
      ['Depois da piada do Wi-Fi: “Meu gato está gordo.”', 1, 'Mudou de assunto.'],
      ['Depois da piada da dieta: “Agora escondo brigadeiro na gaveta de meias.”', 0, 'Continua a dieta.'],
      ['Depois da piada da dieta: “Ontem choveu muito.”', 1, 'Nada a ver.'],
      ['Depois da piada do cofrinho: “O cofrinho pediu demissão.”', 0, 'Aumenta a ideia.'],
      ['Depois da piada do cofrinho: “Eu gosto de praia.”', 1, 'Outro assunto.'],
    ]),
    rewrite('Dê uma segunda volta', [
      ['Minha casa é tão pequena que o rato pediu para dividir o aluguel.', 'E ainda atrasa a parte dele.', 'Agora somos três: o rato trouxe a namorada.'],
      ['Meu carro bebe tanto que vendi a torradeira.', 'Agora o pão esquenta no capô.', 'A torradeira foi a primeira. A geladeira está nervosa.'],
      ['Meu despertador é tão alto que acorda o bairro.', 'Virei presidente da associação de moradores por castigo.', 'O padeiro agradece: passou a abrir mais cedo.'],
    ], ['Não monta uma história nova', 'É curta', 'Aumenta a premissa']),
    flip('O que piorou depois daquele dia?', 'Escolha um soco seu e liste as consequências.', 'Transforme cada uma em uma frase curta', { type: 'piada', placeholder: 'Piorou…' }),
    choose('Qual tag arranca a segunda risada?'),
    mission('Conte uma piada com duas tags e repare nas risadas', 'Releia uma piada sua antiga e acrescente uma tag'),
  ]),
  lesson('c2-5', 'Seu primeiro set', 'set', 'piada', 'Poucos minutos: abrir forte, agrupar por assunto e fechar com o melhor.', [
    learn('A forma de um set curto', [
      'Um **set** é a sua lista de piadas em ordem. Abra com uma boa e curta, agrupe por assunto, ligue com frases simples e guarde a **melhor para o fim**.',
      'Teste em voz alta, grave e marque onde riram. Material se escreve duas vezes: no papel e no público.',
    ]),
    order('A ordem de um set', ['Uma piada curta e forte para abrir', 'Um assunto com duas ou três piadas', 'Outro assunto, ligado por uma frase', 'Um callback do começo', 'A melhor piada para fechar'], 'Começar e terminar fortes. O meio constrói.'),
    rate('Teste a sua melhor piada', 'Escreva as primeiras palavras dela e dê notas.', 'sum', [
      ['Clareza', 'confusa', 'entende de primeira', 'Corte detalhes que não ajudam a montagem.'],
      ['Surpresa', 'previsível', 'ninguém espera', 'Liste o que o público espera e vá para o outro lado.'],
      ['Sua cara', 'de qualquer um', 'só você conta', 'Troque por um detalhe da sua vida.'],
    ]),
    fields('Rascunho do set', [['Abertura', 'uma piada curta'], ['Meio', 'um assunto seu'], ['Fecho', 'o seu melhor soco']], { template: 'Abertura: {0}. Meio: {1}. Fecho: {2}.', min: 1, goal: 2, type: 'piada' }),
    drawn(['Assuntos da sua vida que rendem piada', 'Coisas que irritam você toda semana', 'Histórias que você sempre conta'], { type: 'piada', hint: 'O que é seu rende mais.', min: 4, goal: 9, placeholder: 'Um assunto…' }),
    quiz('Uma piada não funcionou no teste. O melhor é…', ['Ajustar a montagem ou o soco e testar de novo', 'Desistir da comédia', 'Explicar a piada ao público'], 0, 'Todo material passa por várias versões.'),
    blackout('Enxugue antes de subir ao palco', B.BLOATED, { mode: 'cut', min: 12 }),
    choose('Qual piada abre o seu set?'),
    mission('Conte um set de um minuto para alguém e anote onde a pessoa riu', 'Grave um minuto de set e escute uma vez'),
  ]),
]);

export const piadas = [palco, bastidores];
