// Trail 2, business: find a problem, shape the offer, find buyers and talk to them.
// The frameworks Alex Hormozi teaches, explained in our own words. Not affiliated with him.
import { pick } from '../../core/rng.js';
import * as B from '../banks.js';
import * as g from '../generators.js';
import { lesson, learn, quiz, sort, match, order, fill, drawn, flip, fields, rate, rewrite, blackout, sketch, talk, choose, mission, VALUE_CRITERIA } from '../steps.js';

const zone = (id, name, theme, depth, lessons) => ({ id, name, theme, depth, lessons });
const business = { type: 'negocio', placeholder: 'Uma ideia…' };
const who = (rng) => pick(rng, B.AUDIENCES);
const SERVICES = ['um curso de culinária', 'uma academia de bairro', 'uma aula de inglês', 'um serviço de faxina', 'um pet shop', 'uma consultoria de finanças', 'um lava-jato', 'um salão de beleza', 'uma oficina de bicicleta', 'um curso de violão'];

const mapa = zone('mapa', 'Oportunidades', 'Achar o que vender', '0 a 300 m', [
  lesson('n1-1', 'Oceano faminto', 'oceano', 'negocio', 'Antes do produto, o mercado: gente com dor, com dinheiro, fácil de achar e em crescimento.', [
    learn('O mercado vem antes do produto', [
      'Imagine duas barracas. Uma tem a melhor receita numa rua vazia. A outra, uma receita comum na saída de um show. Qual vende?',
      'Alex Hormozi chama isso de procurar uma **multidão faminta**. No livro $100M Offers ele aponta quatro sinais: **dor** forte, **dinheiro** para pagar, **fácil de achar** e mercado **crescendo**.',
    ], 'Clínicas com horários vazios sentem no caixa, já pagam anúncios e aparecem em qualquer mapa.'),
    sort('Faminto ou morno?', ['Faminto', 'Morno'], [
      ['Restaurantes que perdem margem com taxas de entrega', 0, 'Dor repetida, dinheiro em jogo e fáceis de achar.'],
      ['Pessoas que talvez queiram aprender caligrafia um dia', 1, 'Vontade fraca e sem pressa.'],
      ['Salões que perdem dinheiro com clientes que faltam', 0, 'A dor volta toda semana.'],
      ['Todo mundo que tem celular', 1, 'Amplo demais: como você acharia essa gente?'],
      ['Oficinas cujos clientes somem depois do primeiro serviço', 0, 'Custa dinheiro e dá para listar uma por uma.'],
      ['Gente que gostaria de ter mais tempo', 1, 'Vago: qual é o problema exatamente?'],
      ['Síndicos afogados em reclamações de barulho', 0, 'Dor frequente num grupo fácil de localizar.'],
      ['Colecionadores de um selo que saiu de linha', 1, 'Grupo pequeno e que não cresce.'],
    ]),
    match('Os quatro sinais', [
      ['Dor', 'Atrapalha toda semana'],
      ['Dinheiro', 'Já gasta tentando resolver'],
      ['Fácil de achar', 'Existe um lugar onde se reúnem'],
      ['Crescendo', 'Há mais gente assim a cada ano'],
    ]),
    quiz('Três grandes mercados aparecem quase sempre: saúde, dinheiro e…', ['Relacionamentos', 'Tecnologia', 'Moda'], 0, 'Dentro deles, escolha um nicho: um grupo específico com um problema específico.'),
    drawn((rng) => `Nichos com fome em ${pick(rng, ['saúde', 'dinheiro', 'relacionamentos'])}: quem sofre de quê?`, { ...business, hint: 'Diga o grupo e o problema: “pais de gêmeos que não dormem”.', min: 3, goal: 8, placeholder: 'Grupo + problema…' }),
    rate('Nota do seu nicho', 'Escolha o nicho que mais interessou você.', 'sum', [
      ['Dor', 'incômodo leve', 'urgente', 'Procure o grupo em que a mesma dor custa mais caro.'],
      ['Poder de pagar', 'sem verba', 'já gasta com isso', 'Mude o pagador: a empresa pode pagar o que a pessoa não paga.'],
      ['Fácil de achar', 'espalhados', 'tem lista e grupo', 'Aperte o recorte por bairro, profissão ou ferramenta que usam.'],
      ['Crescimento', 'encolhendo', 'crescendo', 'Veja o que mudou na lei, na tecnologia ou nos hábitos a favor.'],
    ]),
    choose('O que você vai perguntar a essas pessoas nesta semana?'),
    mission('Ache um lugar onde o seu nicho se reúne e leia dez postagens', 'Anote três coisas pelas quais essas pessoas já pagam', 'Converse com alguém do nicho sobre o que mais irrita essa pessoa'),
  ]),
  lesson('n1-2', 'Dor que paga', 'dor', 'negocio', 'Uma dor vira negócio quando é frequente, cara de ignorar e a pessoa já tenta resolver.', [
    learn('O teste do mês parado', [
      'Pergunte: **o que acontece se a pessoa não fizer nada por um mês?** Se a resposta for “nada”, a venda vai ser difícil.',
      'Dores boas são **frequentes**, **caras de ignorar** e já têm um **remendo**: planilha, gambiarra, um favor pedido toda semana.',
    ], 'Oficina com o elevador quebrado: cada dia parado é dinheiro que não volta.'),
    rewrite('Troque a reclamação vaga pela dor concreta', [
      ['Pequenos negócios precisam de marketing.', 'A padaria joga fora 40 pães por dia porque ninguém sabe da promoção das 19h.', 'A manicure tem três horários vazios por dia e não sabe como avisar quem mora perto.'],
      ['As pessoas querem ser mais saudáveis.', 'Motoristas de aplicativo ficam dez horas sentados e acordam com dor nas costas.', 'Pais de bebê jantam biscoito porque não sobra meia hora para cozinhar.'],
      ['Estudantes têm dificuldade.', 'Quem trabalha de dia e estuda à noite esquece tudo até a semana seguinte.', 'Universitários perdem o prazo de estágio porque as vagas estão em dez grupos diferentes.'],
    ], ['Diz quem sofre', 'Mostra quando ou quanto', 'Mostra o que se perde']),
    sort('Dói de verdade ou só seria legal?', ['Dói', 'Seria legal'], [
      ['Perco vendas porque demoro a responder', 0, 'Há dinheiro escapando.'],
      ['Queria um logotipo mais moderno', 1, 'Gosto pessoal, sem perda clara.'],
      ['O sistema cai no fim de semana de maior venda', 0, 'Caro e urgente.'],
      ['Seria bom ter um aplicativo com o meu nome', 1, 'Vaidade, não problema.'],
      ['Minha mãe erra o remédio e já foi parar no hospital', 0, 'Risco alto, que não espera.'],
      ['Gostaria de um caderno com capa personalizada', 1, 'Um mimo.'],
      ['Faço orçamento à mão até meia-noite', 0, 'Custa tempo todo dia.'],
      ['Um robô que me manda frases motivacionais', 1, 'Se sumir, ninguém sente.'],
    ]),
    quiz('Qual é o sinal mais forte de que a dor é real?', ['A pessoa achou a ideia legal', 'Ela já gasta tempo ou dinheiro tentando resolver', 'A postagem teve muitas curtidas'], 1, 'Gasto de hoje é prova. Elogio é educação.'),
    g.annoyances,
    fields('Anatomia de uma dor', [['Quem sofre', 'ex.: donos de oficina'], ['O que acontece', 'ex.: o elevador para'], ['Quanto custa ignorar', 'ex.: R$ 300 por dia']], { template: '{0}: {1}. Ignorar custa {2}.', min: 1, goal: 3, type: 'negocio' }),
    choose('Com quem você vai confirmar essa dor?'),
    mission('Pergunte a alguém do nicho quanto já gastou tentando resolver o problema', 'Anote uma gambiarra que viu hoje e o tempo que ela consome'),
  ]),
  lesson('n1-3', 'Onde nascem as ideias', 'fontes', 'negocio', 'Você já tem matéria-prima: suas dores, seu ofício, sua rede e o que mudou em volta.', [
    learn('Quatro minas', [
      '**Sua dor**: algo que você resolveu para si. **Seu ofício**: o que sabe fazer e os outros pagam. **Sua rede**: o que pedem a você de graça.',
      'E as **mudanças**: uma lei, uma tecnologia ou um hábito novo sempre deixa alguém perdido por um tempo.',
    ], 'Se três pessoas por mês pedem ajuda com a mesma planilha, já existe uma fila.'),
    flip('O que as pessoas já pedem a você?', 'Favores, consertos, dicas, opiniões.', 'Transforme cada favor em algo que dá para vender', { type: 'negocio', placeholder: 'Um pedido…' }),
    match('De onde veio a ideia?', [
      ['Da própria dor', 'Um alarme criado para não esquecer o remédio'],
      ['Do ofício', 'A confeiteira que sabe qual bolo vende na quinta'],
      ['Da rede', 'Vizinhos que sempre pedem para passear com o cachorro'],
      ['De uma mudança', 'O prédio que passou a ter hora para obra'],
    ]),
    drawn(['Mudanças no seu bairro que criam problemas novos', 'Tecnologias novas que deixam alguém perdido', 'Hábitos que mudaram e o que ficou faltando'], { ...business, hint: 'Depois da mudança, quem ficou sem saber o que fazer?', min: 3, goal: 7 }),
    sort('Que mina é essa?', ['Dor própria', 'Ofício', 'Mudança'], [
      ['Eu esquecia o que estudava e montei um método', 0, 'Nasceu do próprio problema.'],
      ['Sou eletricista há anos e sei o que todo mundo faz errado', 1, 'Conhecimento do ofício.'],
      ['Muita gente passou a trabalhar de casa e o barulho virou problema', 2, 'O mundo mudou.'],
      ['Eu não tinha onde deixar o cachorro e organizei um rodízio', 0, 'Resolveu para si.'],
      ['Conserto bicicleta desde os quinze anos', 1, 'Habilidade antiga.'],
      ['Uma regra nova exigiu outro documento dos food trucks', 2, 'Regra nova, dúvida nova.'],
    ]),
    quiz('Por que começar pelo que você já sabe fazer?', ['Porque dispensa clientes', 'Porque você entrega mais cedo e com menos risco', 'Porque ninguém mais consegue copiar'], 1, 'A primeira entrega é a sua primeira prova. Quanto antes, melhor.'),
    choose('Qual pedido antigo você vai transformar em oferta?'),
    mission('Pergunte a três pessoas: “em que você sempre pede a minha ajuda?”', 'Liste cinco coisas que sabe fazer e quem pagaria por cada uma', 'Releia suas mensagens e anote os pedidos de ajuda que recebeu'),
  ]),
  lesson('n1-4', 'Teste antes de construir', 'teste', 'negocio', 'Venda uma versão pequena e manual. Só construa o que alguém já quis pagar.', [
    learn('Primeiro o sim', [
      'Antes de gastar meses, ofereça a versão **menor** do que quer vender, feita à mão. Um “sim” que custa algo vale mais que cem elogios.',
      'Defina **antes** o número que conta como sucesso: “se 3 de 20 reservarem, sigo”. Assim você não se engana depois.',
    ], 'Antes de um aplicativo de marmitas, venda dez marmitas por mensagem numa segunda-feira.'),
    order('Do teste mais barato ao mais caro', ['Perguntar a dez pessoas sobre o problema', 'Mandar a oferta por mensagem e ver quem reserva', 'Entregar à mão para os primeiros', 'Automatizar o que já vende', 'Contratar uma equipe'], 'Só suba um degrau quando o de baixo der sinal.'),
    quiz('Qual destes é um sinal forte?', ['“Que ideia ótima!”', 'Um sinal de R$ 20 para reservar', 'Um seguidor novo'], 1, 'Sinais fortes custam dinheiro, tempo ou reputação a quem dá.'),
    sort('Sinal forte ou fraco?', ['Forte', 'Fraco'], [
      ['Pagou adiantado', 0, 'Pôs dinheiro.'],
      ['Disse que um dia compraria', 1, 'Promessa não custa nada.'],
      ['Marcou horário para ver', 0, 'Reservou tempo.'],
      ['Curtiu a postagem', 1, 'Custa um toque.'],
      ['Indicou um vizinho com o mesmo problema', 0, 'Arriscou o próprio nome.'],
      ['“Manda mais detalhes depois”', 1, 'Pode ser só educação.'],
      ['Deixou o telefone e pediu para ser o primeiro', 0, 'Deu contato e compromisso.'],
    ]),
    g.hundred,
    fields('Desenhe o seu teste', [['O que vou oferecer', 'ex.: 10 marmitas'], ['Para quem e onde', 'ex.: vizinhos do prédio'], ['O que conta como sim', 'ex.: 4 reservas pagas até sexta']], { template: 'Teste: {0} para {1}. Sigo se: {2}.', min: 1, goal: 2, type: 'negocio' }),
    rate('Seu teste é barato e claro?', 'Dê notas ao teste que você desenhou.', 'sum', [
      ['Custo', 'caro', 'quase zero', 'Use o que já tem, peça emprestado ou faça à mão.'],
      ['Prazo', 'meses', 'nesta semana', 'Corte o que não muda a resposta.'],
      ['Força do sinal', 'elogios', 'pagamento', 'Peça algo que custe à pessoa: sinal, horário ou contato.'],
    ]),
    mission('Envie sua oferta para dez pessoas e anote cada resposta', 'Peça um sinal pequeno a quem disse que compraria'),
  ]),
]);

const estaleiro = zone('estaleiro', 'Estaleiro', 'Criar e se destacar', '300 a 700 m', [
  lesson('n2-1', 'A equação do valor', 'valor', 'negocio', 'Valor sobe com o sonho e a confiança. Desce com a demora e o esforço.', [
    learn('O que faz algo valer', [
      'No livro $100M Offers, Hormozi resume o valor numa conta. Em cima ficam o **resultado dos sonhos** e a **chance** que a pessoa sente de conseguir.',
      'Embaixo, a **demora** até o resultado e o **esforço**. Para valer mais, aumente o que está em cima e diminua o que está embaixo.',
    ], 'Duas academias prometem o mesmo corpo. Uma manda o treino pronto no celular e mostra o primeiro resultado em 14 dias.'),
    match('Os quatro ingredientes de um curso de sono do bebê', [
      ['Resultado dos sonhos', 'A casa toda dormindo a noite inteira'],
      ['Chance de dar certo', 'Relatos de pais com bebês da mesma idade'],
      ['Demora', 'Primeira melhora já na terceira noite'],
      ['Esforço', 'Roteiro pronto, é só seguir'],
    ]),
    quiz('Você quer valer mais sem mexer no preço. O que ajuda?', ['Entregar uma primeira vitória em 48 horas', 'Colocar mais 40 páginas no manual', 'Trocar a cor da embalagem'], 0, 'Menos demora, mais valor percebido. Mais páginas costumam ser mais esforço.'),
    sort('Aumenta ou diminui o valor?', ['Aumenta', 'Diminui'], [
      ['Mostrar antes e depois de clientes parecidos', 0, 'Sobe a chance percebida.'],
      ['O cliente precisa preencher 12 formulários', 1, 'Sobe o esforço.'],
      ['Resultado visível na primeira semana', 0, 'Cai a demora.'],
      ['“Você verá mudanças em um ano”', 1, 'Demora longa.'],
      ['Modelos prontos para copiar', 0, 'Cai o esforço.'],
      ['Promessa vaga, sem nenhum exemplo', 1, 'Chance percebida baixa.'],
      ['Acompanhar o cliente no primeiro uso', 0, 'Mais chance e menos esforço.'],
      ['Exigir que aprenda uma ferramenta complicada', 1, 'Mais esforço e mais demora.'],
    ]),
    rate('Passe a sua ideia pela equação', 'Dê notas de 1 a 5. Demora e esforço contam ao contrário.', 'value', VALUE_CRITERIA),
    drawn((rng) => `Como fazer ${pick(rng, SERVICES)} dar resultado com menos espera e menos esforço?`, { ...business, hint: 'Pronto, feito junto, feito por você, automático…', min: 3, goal: 7 }),
    choose('Qual mudança encurta mais a espera do seu cliente?'),
    mission('Pergunte a um cliente o que mais demora ou cansa no que você oferece', 'Invente uma primeira vitória que leve menos de um dia'),
  ]),
  lesson('n2-2', 'Monte a oferta', 'oferta', 'negocio', 'Comece pelo sonho, liste o que atrapalha e transforme cada obstáculo em parte do pacote.', [
    learn('Do sonho ao pacote', [
      'Diga o **resultado dos sonhos**. Liste **tudo** que pode impedir: medos, dúvidas, preguiça, custo. Transforme cada item em “**como…**” e depois em uma entrega.',
      'Por fim, corte o que custa muito e ajuda pouco, junte o resto e dê um **nome**. É a receita de oferta que Hormozi ensina.',
    ], 'Obstáculo: “não sei o que comprar”. Entrega: a lista de mercado da semana, pronta.'),
    (rng) => flip(`Tudo que impede alguém de ${pick(rng, B.WISHES)}`, 'Medos, desculpas, custos, dúvidas. Quanto mais, melhor.', 'Agora transforme cada obstáculo em uma entrega', { type: 'negocio', min: 3, goal: 7, placeholder: 'Um obstáculo…' }),
    order('Monte a oferta na ordem', ['Definir o resultado dos sonhos', 'Listar problemas e medos', 'Transformar cada um em solução', 'Escolher como entregar cada solução', 'Cortar o caro que ajuda pouco', 'Dar um nome ao pacote'], 'Quem começa pelo pacote adivinha. Quem começa pelo sonho responde.'),
    match('Jeitos de entregar', [
      ['Em grupo', 'Aula ao vivo semanal para várias pessoas'],
      ['Feito por você', 'Sua equipe configura tudo para o cliente'],
      ['O cliente faz sozinho', 'Vídeos e planilhas prontos'],
      ['Um a um', 'Conversa individual toda semana'],
    ]),
    quiz('O que cortar primeiro do pacote?', ['O que é caro de entregar e ajuda pouco', 'O que o cliente mais pede', 'O que é barato e ajuda muito'], 0, 'Depois corte o barato que ajuda pouco. Fica o que pesa no resultado.'),
    fields('Seu pacote', [['Nome do pacote', 'ex.: Marmita sem Drama'], ['Três coisas que entram', 'ex.: cardápio, lista e vídeo'], ['A primeira vitória', 'o que a pessoa sente na semana 1']], { template: '{0}: inclui {1}. Primeira vitória: {2}.', min: 1, goal: 2, type: 'negocio' }),
    sketch(['Desenhe o pacote como uma caixa na prateleira', 'Desenhe o antes e o depois do seu cliente'], 'A promessa do pacote em uma frase'),
    mission('Escreva sua oferta em meia página e mostre a alguém do nicho', 'Corte da sua oferta um item que custa muito e ajuda pouco'),
  ]),
  lesson('n2-3', 'Destaque-se', 'destaque', 'negocio', 'Se parece igual, vira leilão de preço. Mude o público, a promessa ou o jeito de entregar.', [
    learn('Não seja mais um', [
      'Quando sua oferta parece igual às outras, a conversa vira **preço**. Escolha um público mais **estreito**, uma promessa mais **clara** ou uma entrega **diferente**.',
      'Para o nome, Hormozi propõe a fórmula **MAGIC**: motivo atraente, avatar (para quem), objetivo, intervalo de tempo e o “recipiente” (desafio, programa, kit). Duas ou três partes já bastam.',
    ], '“Desafio de 21 Dias: Jantar Sem Drama para Pais”.'),
    match('As peças de um nome', [
      ['Motivo', 'Para o verão que vem aí'],
      ['Avatar', 'Para noivas'],
      ['Objetivo', 'Pele sem manchas'],
      ['Intervalo', 'Em seis semanas'],
      ['Recipiente', 'Programa'],
    ]),
    rewrite('Troque o nome sem graça', [
      ['Consultoria de beleza', 'Pele de Festa: 4 semanas para noivas chegarem ao altar tranquilas.', 'Desafio do Espelho: 15 dias cuidando da pele em casa antes do casamento.'],
      ['Aulas de violão', 'Primeira Música em 30 Dias, para adultos que nunca tocaram.', 'Violão no Sofá: quatro músicas da sua adolescência em um mês.'],
      ['Serviço de marmitas', 'Semana Sem Panela: 10 almoços para quem trabalha em casa.', 'Kit Treino: 21 dias de proteína sem precisar cozinhar.'],
    ], ['Diz para quem é', 'Mostra um resultado', 'Tem tempo ou formato']),
    sort('Destaca ou se confunde?', ['Destaca', 'Confunde'], [
      ['Banho e tosa para cães idosos, com busca em casa', 0, 'Público claro e um motivo para escolher.'],
      ['Pet shop de qualidade', 1, 'Todos dizem isso.'],
      ['Faxina pós-obra em 24 horas, com fotos antes e depois', 0, 'Situação específica, prazo e prova.'],
      ['Serviços gerais para a sua casa', 1, 'Serve para qualquer um, então não chama ninguém.'],
      ['Inglês para quem atende turistas no balcão', 0, 'Uma situação real.'],
      ['Curso de inglês completo', 1, 'Igual a centenas.'],
      ['Conserto de celular enquanto você almoça', 0, 'A promessa é o tempo.'],
      ['Assistência técnica de confiança', 1, 'Palavra vazia sem prova.'],
    ]),
    quiz('Dois salões cobram o mesmo. O que mais diferencia um deles?', ['Atender só noivas, com ensaio antes do grande dia', 'Escrever “qualidade” na fachada', 'Baixar cinco reais'], 0, 'Um público claro muda a comparação: o salão vira especialista.'),
    drawn((rng) => `Nomes de oferta para ${who(rng)}`, { ...business, hint: 'Misture para quem, o resultado e o tempo.', min: 3, goal: 7, placeholder: 'Um nome…' }),
    blackout('Enxugue o anúncio', B.ADS, { mode: 'cut', min: 10 }),
    choose('Que nome você testaria primeiro?'),
    mission('Pergunte a alguém o que entendeu do nome da sua oferta, sem explicar', 'Escreva três nomes e peça a alguém do nicho para escolher'),
  ]),
  lesson('n2-4', 'Preço e garantia', 'preco', 'negocio', 'Ganhe no valor, não no preço. Tire o risco do cliente e nunca invente urgência.', [
    learn('Cobrar bem, sem truque', [
      'Competir só por preço é uma corrida até o fundo. Para cobrar mais, entregue mais **valor**: resultado, prova, rapidez e menos esforço.',
      'Uma **garantia** tira o risco do cliente. **Escassez** (vagas) e **urgência** (prazo) só valem se forem **verdadeiras**: oito vagas porque você só consegue atender oito.',
    ], '“Se em 30 dias você não fizer três jantares, devolvo o que pagou.”'),
    sort('Honesto ou armadilha?', ['Honesto', 'Armadilha'], [
      ['Turma de 10 porque só há 10 cadeiras', 0, 'Limite real.'],
      ['Cronômetro que volta ao começo quando a página recarrega', 1, 'Urgência falsa.'],
      ['Preço de lançamento até sexta, e depois sobe mesmo', 0, 'O prazo é cumprido.'],
      ['“Últimas unidades” com 300 no estoque', 1, 'É mentira.'],
      ['Garantia por escrito de devolver o dinheiro', 0, 'Reduz o risco de verdade.'],
      ['Letra miúda que anula a garantia', 1, 'Destrói a confiança.'],
      ['Bônus para quem fechar nesta semana, com data clara', 0, 'Benefício real com prazo.'],
    ]),
    quiz('Para que serve um bônus?', ['Aumentar o valor sem baixar o preço', 'Esconder o preço', 'Substituir a entrega'], 0, 'Um bom bônus resolve o próximo problema do cliente.'),
    fill('Desconto ou valor?', 'Em vez de dar ___, junte um ___ que resolva o próximo problema e tire o ___ do cliente com uma garantia.', ['desconto', 'bônus', 'risco'], ['preço', 'logotipo'], 'Quem se acostuma com desconto espera o próximo antes de comprar.'),
    fields('Sua garantia', [['O resultado que você promete', 'ex.: três jantares em 30 dias'], ['O que a pessoa precisa fazer', 'ex.: seguir o roteiro'], ['O que acontece se não der', 'ex.: devolvo tudo']], { template: 'Prometo {0}. Condição: {1}. Se não der: {2}.', min: 1, goal: 2, type: 'negocio' }),
    rewrite('Troque a pressa falsa por valor', [
      ['50% de desconto só hoje!!!', 'Compre o kit e ganhe a aula de montagem ao vivo no sábado.', 'Mesma mensalidade, com avaliação grátis para quem começar nesta semana.'],
      ['Promoção imperdível, corra!', 'São 8 vagas em março. Quem entrar até sexta leva o plano de estudos impresso.', 'Garantia de 14 dias: se não gostar, devolvemos cada centavo.'],
    ], ['Diz o que a pessoa ganha', 'Não inventa urgência', 'Tira algum risco']),
    drawn((rng) => `Bônus para quem quer ${pick(rng, B.WISHES)}`, { ...business, hint: 'O que a pessoa precisa logo depois do primeiro passo?', min: 3, goal: 6, placeholder: 'Um bônus…' }),
    choose('Qual garantia você teria coragem de cumprir?'),
    mission('Escreva uma garantia que você cumpriria e leia em voz alta', 'Liste dois bônus baratos para você e valiosos para o cliente'),
  ]),
  lesson('n2-5', 'A segunda venda', 'retorno', 'negocio', 'Vender de novo para quem já confia é mais fácil do que achar alguém novo.', [
    learn('A venda é só o começo', [
      'Pense em quatro momentos: uma **porta de entrada** fácil de aceitar, um **passo maior** depois do primeiro resultado, uma **opção menor** para quem disse não e algo que **se repete**.',
      'Hormozi trata desse desenho no livro $100M Money Models. O ponto é planejar a **sequência** de ofertas, e não só a primeira.',
    ], 'Num lava-jato: primeira lavagem barata, depois polimento e um plano mensal.'),
    match('As quatro peças de um lava-jato', [
      ['Porta de entrada', 'Primeira lavagem por R$ 19'],
      ['Passo maior', 'Polimento completo'],
      ['Opção menor', 'Só o aspirador, para quem achou caro'],
      ['Algo que se repete', 'Quatro lavagens por mês'],
    ]),
    quiz('O cliente achou o pacote completo caro. Uma boa saída é…', ['Oferecer uma versão menor, com menos itens', 'Entregar o completo pela metade do preço', 'Desistir dele'], 0, 'Preço menor com escopo menor: o valor continua honesto.'),
    order('A jornada de um bom cliente', ['Conhece você por uma oferta simples', 'Recebe um primeiro resultado', 'Aceita o pacote maior', 'Passa a assinar', 'Indica alguém'], 'O resultado vem antes de pedir mais.'),
    flip('Resolvido o primeiro problema, o que aparece depois?', 'Quem aprende a cozinhar passa a precisar de receitas novas.', 'Uma oferta para cada problema novo', { type: 'negocio', placeholder: 'Um problema novo…' }),
    sort('Que peça é essa?', ['Entrada', 'Passo maior', 'Repetição'], [
      ['Aula experimental', 0, 'Fácil de aceitar.'],
      ['Diagnóstico de 15 minutos', 0, 'Baixo risco para começar.'],
      ['Programa de três meses', 1, 'Aprofunda depois da primeira vitória.'],
      ['Reforma completa do jardim', 1, 'É o serviço maior.'],
      ['Assinatura de café', 2, 'Volta todo mês.'],
      ['Manutenção mensal do ar-condicionado', 2, 'Receita que se repete.'],
      ['Kit de degustação', 0, 'Uma prova barata.'],
      ['Clube do livro', 2, 'A pessoa continua pagando.'],
    ]),
    g.xForY,
    choose('Qual será a sua segunda oferta?'),
    mission('Pergunte a quem já comprou de você o que precisa agora', 'Desenhe num papel as três ofertas da sua ideia'),
  ]),
]);

const radar = zone('radar', 'Radar', 'Achar quem compra', '700 a 1.200 m', [
  lesson('n3-1', 'Quatro caminhos', 'caminhos', 'negocio', 'Há quatro jeitos de chegar a um cliente: conhecidos, conteúdo, desconhecidos e anúncios.', [
    learn('O mapa dos contatos', [
      'Em $100M Leads, Hormozi organiza a busca de clientes em quatro ações: **abordar quem você conhece**, **publicar conteúdo grátis**, **abordar desconhecidos** e **pagar anúncios**.',
      'Duas são conversas de **um para um** e duas falam de **um para muitos**. Comece por quem já confia em você.',
    ], 'Uma confeiteira: mensagem para ex-colegas, vídeo de bolo, visita a escritórios e anúncio no bairro.'),
    match('Ligue o caminho ao exemplo', [
      ['Conhecidos', 'Mensagem para uma ex-colega'],
      ['Conteúdo grátis', 'Vídeo ensinando a congelar massa'],
      ['Desconhecidos', 'Ligar para escritórios do bairro'],
      ['Anúncio pago', 'Impulsionar um post na sua região'],
    ]),
    quiz('Quem está começando costuma ganhar mais falando primeiro com…', ['Pessoas que já o conhecem', 'Desconhecidos, por anúncio', 'Uma agência'], 0, 'Conhecidos respondem mais, de graça, e ensinam quais palavras funcionam.'),
    sort('Um para um ou um para muitos?', ['Um para um', 'Um para muitos'], [
      ['Mensagem direta para um amigo', 0, 'Uma conversa.'],
      ['Vídeo público com dicas', 1, 'Vários assistem.'],
      ['Ligação para uma clínica', 0, 'Uma conversa.'],
      ['Anúncio no mapa da cidade', 1, 'Aparece para muita gente.'],
      ['Áudio para um antigo cliente', 0, 'Pessoal.'],
      ['Boletim semanal por e-mail', 1, 'Vai para a lista toda.'],
      ['Visita à loja ao lado', 0, 'Cara a cara.'],
      ['Panfleto no condomínio', 1, 'Vai para todos.'],
    ]),
    drawn(['Pessoas que você conhece e podem querer isso', 'Quem poderia indicar você para alguém', 'Grupos onde os seus conhecidos estão'], { ...business, hint: 'Nomes ou grupos. Antigos colegas contam.', min: 4, goal: 10, placeholder: 'Um nome ou grupo…' }),
    (rng) => flip(`Dúvidas de ${who(rng)} antes de comprar`, 'Cada dúvida é um conteúdo pronto.', 'Responda cada uma em uma frase', { type: 'negocio', placeholder: 'Uma dúvida…' }),
    rewrite('Convite sem cara de panfleto', [
      ['Oi! Estou vendendo bolos, compra comigo!', 'Oi, Ana! Lembrei de você: sua equipe faz festa de aniversário todo mês. Posso levar uma fatia para provarem?', 'Oi, Léo! Comecei a fazer bolo por encomenda. Conhece alguém que sempre esquece o bolo das festas?'],
      ['Promoção de aulas, chama no privado.', 'Oi, Bia! Você comentou que trava nas reuniões em inglês. Montei um treino de 20 minutos: quer testar um?', 'Oi, Rui! Estou começando a dar aulas. Se souber de alguém que viaja a trabalho, pode apresentar?'],
    ], ['Chama pelo nome', 'Mostra por que é para essa pessoa', 'Pede algo pequeno']),
    mission('Mande mensagem a cinco conhecidos oferecendo ajuda, sem pressionar', 'Publique uma dica útil sobre o problema do seu cliente'),
  ]),
  lesson('n3-2', 'A isca honesta', 'isca', 'negocio', 'Dê de graça um pedaço útil da solução. Quem gostar vai querer o resto.', [
    learn('Um presente que atrai a pessoa certa', [
      'Uma **isca** é algo útil e grátis que atrai exatamente quem você quer atender. Em $100M Leads aparecem três jeitos de fazer uma.',
      '**Mostrar um problema** que a pessoa não via, dar uma **amostra** do resultado ou entregar **um passo** de um processo maior.',
    ], 'Um mecânico faz uma checagem de dez minutos que mostra o que está para quebrar.'),
    match('Três tipos de isca', [
      ['Mostrar o problema', 'Diagnóstico grátis do site'],
      ['Dar uma amostra', 'Uma marmita de degustação'],
      ['Entregar um passo', 'Planilha do primeiro mês de contas'],
    ]),
    sort('Isca boa ou furada?', ['Boa', 'Furada'], [
      ['Aula curta que resolve o primeiro problema do cliente', 0, 'Ajuda quem você quer atender.'],
      ['Sorteio de um celular para quem seguir', 1, 'Atrai quem quer celular.'],
      ['Lista de uma página para evitar multa', 0, 'Útil e ligada ao serviço.'],
      ['Apostila genérica de 80 páginas', 1, 'Ninguém lê e não é específica.'],
      ['Avaliação de 15 minutos com diagnóstico claro', 0, 'Mostra o problema e a sua competência.'],
      ['Brinde sem relação com o que você vende', 1, 'Não filtra ninguém.'],
      ['Uma semana de teste do serviço', 0, 'Amostra real do resultado.'],
    ]),
    quiz('A melhor isca resolve…', ['Um problema pequeno e completo, que leva ao seu serviço', 'Todos os problemas de uma vez', 'Um problema que o cliente não tem'], 0, 'Uma vitória pequena cria vontade da próxima.'),
    fields('Desenhe a sua isca', [['Quem você quer atrair', 'ex.: quem não sabe o que cozinhar'], ['O presente', 'ex.: cardápio de cinco dias'], ['O que vem depois', 'ex.: kit de marmitas']], { template: 'Isca para {0}: {1}. Depois: {2}.', min: 1, goal: 2, type: 'negocio' }),
    drawn((rng) => `Iscas grátis para atrair ${who(rng)}`, { ...business, hint: 'Diagnóstico, amostra ou primeiro passo.', min: 3, goal: 7, placeholder: 'Uma isca…' }),
    sketch(['Desenhe a sua isca como um panfleto', 'Desenhe o cliente usando a sua isca'], 'A frase da capa'),
    choose('Qual isca você consegue fazer nesta semana?'),
    mission('Faça hoje a versão mais simples da sua isca, em uma página', 'Entregue a isca a alguém e pergunte o que fez com ela'),
  ]),
  lesson('n3-3', 'Porta fria', 'frio', 'negocio', 'Com desconhecidos: lista certa, primeira frase sobre a pessoa e um valor rápido.', [
    learn('Três muros', [
      'Abordar desconhecidos esbarra em três muros: **não conseguir chegar**, ser **ignorado** e a pessoa **não se interessar**.',
      'Para cada um há uma saída: uma **lista** de quem tem mesmo o problema, uma frase **personalizada** e um **valor rápido** antes de pedir. Quem pedir para não receber contato não recebe mais.',
    ], 'Em vez de ligar para “empresas”, ligue para as 30 clínicas que abrem aos sábados.'),
    order('Antes de discar', ['Escolher um nicho específico', 'Montar uma lista com 30 nomes', 'Descobrir um detalhe de cada um', 'Preparar a primeira frase', 'Ligar e anotar a resposta'], 'Uma boa ligação começa antes de o telefone tocar.'),
    rewrite('A primeira frase', [
      ['Bom dia, tenho uma oferta incrível para a sua empresa!', 'Bom dia, é o Léo. Vi que a clínica abre aos sábados e queria fazer uma pergunta sobre faltas. Tem um minuto?', 'Oi, Dra. Ana, aqui é a Rita, do bairro. Ajudo consultórios a reduzir faltas. Como vocês confirmam consulta hoje?'],
      ['Olá, posso estar apresentando nossos serviços?', 'Oi, é o Davi. Vi que a padaria começou a fazer entregas. Posso perguntar como vocês anotam os pedidos?', 'Boa tarde! Sou o Davi, conserto fornos aqui no bairro. Algum forno de vocês já parou em dia de movimento?'],
      ['Oi, sumida! Já pensou no meu produto?', 'Oi, Carla! Você pediu para eu voltar em março. Ainda faz sentido olhar a agenda da equipe?', 'Oi, Carla! Fiz um exemplo com o nome da sua loja. Posso mandar para você ver?'],
    ], ['Diz quem você é', 'Fala do mundo da pessoa', 'Faz uma pergunta ou pede um minuto']),
    talk('porteiro', 'barbearia'),
    quiz('A pessoa pede para não ligar mais. O certo é…', ['Anotar e não ligar de novo', 'Ligar de outro número', 'Insistir por mensagem'], 0, 'É respeito, e as regras de proteção de dados pedem isso. Anote e cumpra.'),
    fields('Um alvo de cada vez', [['Quem você vai procurar', 'uma pessoa ou empresa'], ['Um detalhe que você notou', 'ex.: abriu outra unidade'], ['Sua primeira frase', 'com o detalhe dentro']], { template: '{0} ({1}). Abertura: {2}', min: 1, goal: 3, type: 'negocio' }),
    drawn((rng) => `Onde encontrar ${who(rng)} para abordar`, { ...business, hint: 'Lugares, grupos, associações, mapas, feiras.', min: 3, goal: 7, placeholder: 'Um lugar…' }),
    mission('Monte uma lista com dez possíveis clientes e um detalhe de cada um', 'Faça uma abordagem de verdade e anote a resposta, seja qual for'),
  ]),
  lesson('n3-4', 'A regra dos 100', 'regra100', 'negocio', 'Antes de trocar de estratégia, faça volume. Depois conserte o maior vazamento.', [
    learn('Volume antes de milagre', [
      'Hormozi propõe a **regra dos 100**: cem ações principais por dia, durante cem dias. Ligações, mensagens, minutos de conteúdo ou reais em anúncio.',
      'Depois faça **mais** do que funciona, **melhor** onde mais gente desiste e só então algo **novo**. Comece com o número que cabe no seu dia e suba.',
    ], 'Exemplo: de 100 mensagens vêm 20 respostas, 4 conversas e 1 venda. O maior vazamento é o primeiro salto.'),
    fill('A ordem que funciona', 'Primeiro faça ___ do que já dá resultado, depois faça ___ onde mais gente desiste, e só então teste algo ___.', ['mais', 'melhor', 'novo'], ['rápido', 'barato'], 'Assim você não abandona uma estratégia antes de ela ter chance.'),
    quiz('Saíram 100 mensagens e voltaram 2 respostas. O que mexer primeiro?', ['A primeira frase e para quem você manda', 'O preço final', 'A cor do logotipo'], 0, 'O vazamento está na resposta: arrume a lista e a abertura.'),
    sort('Conta como ação ou é enrolação?', ['Conta', 'Enrolação'], [
      ['Ligar para um possível cliente', 0, 'Contato direto.'],
      ['Escolher a letra do cartão de visita', 1, 'Não chega a ninguém.'],
      ['Mandar uma mensagem personalizada', 0, 'Chegou em alguém.'],
      ['Reorganizar as pastas do computador', 1, 'Nada acontece lá fora.'],
      ['Publicar um vídeo ensinando algo útil', 0, 'Chega a várias pessoas.'],
      ['Ver três horas de vídeos sobre vendas', 1, 'Estudar ajuda, mas não é contato.'],
      ['Retornar a quem pediu para falar depois', 0, 'É venda em andamento.'],
      ['Refazer o logotipo pela quarta vez', 1, 'Fuga com cara de trabalho.'],
    ]),
    rate('Seu plano para os próximos 30 dias', 'Avalie a ação que você vai repetir.', 'sum', [
      ['Clareza', 'vaga', 'exata', 'Escreva quantas, de que tipo e em que horário.'],
      ['Cabe no dia', 'não cabe', 'cabe fácil', 'Comece com dez por dia e aumente depois.'],
      ['Medição', 'nenhuma', 'anoto todo dia', 'Uma folha basta: enviadas, respostas e vendas.'],
    ]),
    fields('Seu contrato de dez dias', [['A ação', 'ex.: 10 mensagens'], ['O horário', 'ex.: das 9h às 10h'], ['Onde vou anotar', 'ex.: no caderno']], { template: 'Por dez dias: {0}, {1}, anotando {2}.', min: 1, goal: 1, type: 'negocio' }),
    flip('O que pode fazer você parar no quarto dia?', 'Desculpas, medos e imprevistos.', 'Um antídoto para cada um', { type: 'negocio', placeholder: 'Uma desculpa…' }),
    mission('Faça dez contatos hoje e anote quantos responderam', 'Marque um horário fixo no calendário para procurar clientes', 'Descubra em que etapa mais gente desiste'),
  ]),
]);

const linha = zone('linha', 'Linha Direta', 'Ligar e fechar', '1.200 a 1.800 m', [
  lesson('n4-1', 'A primeira ligação', 'ligacao', 'negocio', 'O objetivo não é vender na hora: é descobrir o problema e marcar o próximo passo.', [
    learn('Uma conversa, não um discurso', [
      'Na primeira ligação, o objetivo costuma ser **descobrir** se há um problema e marcar o **próximo passo**. Querer vender tudo de uma vez assusta.',
      'Um roteiro simples: quem é você, por que ligou (um detalhe da pessoa), uma pergunta, **escutar** e propor um passo pequeno com data.',
    ], '“Oi, é a Nina. Vi que vocês abriram a segunda sala. Posso perguntar como confirmam os horários?”'),
    order('Arrume a ligação', ['Dizer quem você é', 'Contar o motivo com um detalhe', 'Pedir um minuto', 'Fazer uma pergunta e ouvir', 'Propor um passo pequeno com data'], 'A pergunta vem antes da oferta, e a data vem antes do tchau.'),
    talk('barbearia', 'clinica'),
    rewrite('Uma abertura que não assusta', [
      ['Bom dia, o senhor tem cinco minutos para conhecer nossas soluções?', 'Bom dia, aqui é o Caio. Vi que vocês atendem sem hora marcada. Posso fazer uma pergunta rápida?', 'Seu João, é o Caio, da rua de baixo. Quando chove, o movimento cai muito aí?'],
      ['Estou ligando para vender um plano de limpeza.', 'Oi, Marta, aqui é a Dora. Vi a obra na sua loja. Quem vai cuidar da limpeza quando terminar?', 'Marta, é a Dora. Faço limpeza pós-obra. Qual foi a parte mais chata da última vez?'],
    ], ['Diz quem fala', 'Tem um detalhe da pessoa', 'Termina em pergunta']),
    quiz('Numa boa ligação de descoberta, quem fala mais?', ['A outra pessoa', 'Quem ligou', 'Tanto faz'], 0, 'As palavras dela viram a sua proposta.'),
    fields('Seu roteiro de 30 segundos', [['Quem é você', 'nome e o que faz'], ['Por que ligou', 'o detalhe que notou'], ['Sua pergunta', 'aberta, sobre o dia a dia']], { template: 'Oi, aqui é {0}. Liguei porque {1}. {2}?', min: 1, goal: 2, type: 'negocio' }),
    drawn((rng) => `Perguntas que abrem conversa com ${who(rng)}`, { ...business, hint: 'Comece com “como”, “quando” ou “o que”.', min: 3, goal: 7, placeholder: 'Como…?' }),
    mission('Grave você lendo o roteiro e escute uma vez', 'Treine a abertura com um amigo no papel de cliente'),
  ]),
  lesson('n4-2', 'Perguntas que vendem', 'perguntas', 'negocio', 'Quem pergunta descobre o problema nas palavras do cliente.', [
    learn('Perguntar antes de oferecer', [
      'Perguntas **abertas** (“como vocês fazem hoje?”) mostram o processo. Perguntas de **impacto** (“o que acontece quando falha?”) mostram o custo.',
      'Depois repita com as palavras da pessoa: “então o problema é…”. Hormozi chama esse momento de **rotular** o problema.',
    ]),
    sort('Pergunta aberta ou fechada?', ['Aberta', 'Fechada'], [
      ['Como vocês marcam os horários hoje?', 0, 'Pede uma explicação.'],
      ['Vocês usam agenda?', 1, 'Sim ou não, e acabou.'],
      ['O que acontece quando um cliente falta?', 0, 'Puxa uma história.'],
      ['Quer conhecer o meu sistema?', 1, 'Convida ao “não”.'],
      ['O que já tentaram para resolver?', 0, 'Mostra o caminho percorrido.'],
      ['O preço é importante?', 1, 'A resposta é óbvia.'],
      ['Como seria uma semana boa para você?', 0, 'Revela o sonho.'],
      ['Posso mandar um catálogo?', 1, 'Encerra a conversa.'],
    ]),
    quiz('A pessoa diz: “perco muitos clientes”. A melhor resposta é…', ['“Quando isso costuma acontecer?”', '“Meu sistema resolve, quer comprar?”', '“Todo mundo perde”'], 0, 'Aprofunde antes de oferecer: a resposta diz o que vender.'),
    talk('marmita', 'clinica'),
    match('Cada pergunta tem um trabalho', [
      ['Situação', 'Como vocês fazem isso hoje?'],
      ['Problema', 'O que mais dá errado nisso?'],
      ['Impacto', 'Quanto isso custa por mês?'],
      ['Desejo', 'Como seria se funcionasse?'],
    ]),
    drawn((rng) => `Perguntas para descobrir a dor de ${who(rng)}`, { ...business, hint: 'Situação, problema, impacto e desejo.', min: 4, goal: 8, placeholder: 'Uma pergunta…' }),
    rewrite('De interrogatório a conversa', [
      ['Você tem problema com vendas?', 'Como têm sido as vendas nestes meses?', 'O que mais trava uma venda aí hoje?'],
      ['Quer economizar dinheiro?', 'Por onde o dinheiro mais escapa no fim do mês?', 'Qual conta você gostaria de nunca mais ver?'],
      ['Você é o responsável?', 'Como vocês decidem esse tipo de coisa?', 'Quem mais sente esse problema na equipe?'],
    ], ['Não se responde com sim ou não', 'Fala do dia a dia da pessoa', 'Não vende nada ainda']),
    choose('Qual pergunta você fará na próxima conversa?'),
    mission('Numa conversa hoje, faça três perguntas antes de dar opinião', 'Anote as palavras exatas que alguém usou para descrever um problema'),
  ]),
  lesson('n4-3', 'Objeção não é briga', 'objecoes', 'negocio', 'Troque argumento por pergunta: reconheça, associe e pergunte.', [
    learn('O caminho do AAA', [
      'Diante de “está caro” ou “vou pensar”, não dispute. Uma técnica que Hormozi ensina é o **AAA**: **reconhecer** o que a pessoa disse, **associar** a algo bom sobre quem pensa assim e **perguntar**.',
      'A pergunta abre a objeção para você ver o que há por trás. Às vezes é o preço. Muitas vezes é a dúvida se vai funcionar.',
    ], '“Faz sentido olhar o preço. Quem cuida do caixa pergunta isso. Caro comparado com o quê?”'),
    match('A objeção e a pergunta que abre', [
      ['“Está caro”', '“Caro comparado com o quê?”'],
      ['“Vou pensar”', '“Claro. O que precisa ficar mais claro?”'],
      ['“Já tenho um”', '“Ótimo. O que faria você trocar?”'],
      ['“Agora não dá”', '“Entendo. O que muda em dois meses?”'],
      ['“Preciso falar com meu sócio”', '“Boa. O que ele costuma perguntar?”'],
    ]),
    order('O AAA na ordem', ['“Entendo, o valor pesa no mês.”', '“Quem olha o caixa assim costuma tocar um bom negócio.”', '“Se o preço não fosse problema, o resto faria sentido?”'], 'Reconhecer, associar e só então perguntar.'),
    talk('porteiro', 'sumido'),
    sort('A resposta abre ou fecha a conversa?', ['Abre', 'Fecha'], [
      ['“O que preocupa você nisso?”', 0, 'Convida a explicar.'],
      ['“Você está errado, é barato.”', 1, 'Vira briga.'],
      ['“Faz sentido. Posso saber por quê?”', 0, 'Reconhece e pergunta.'],
      ['“Se não fechar hoje, perde.”', 1, 'Pressão.'],
      ['“Como vocês resolvem isso agora?”', 0, 'Volta ao problema.'],
      ['“Mas é óbvio que vale a pena.”', 1, 'Desmerece a dúvida.'],
      ['“Que bom que falou. O que falta saber?”', 0, 'Acolhe.'],
    ]),
    rewrite('Responda sem disputar', [
      ['“Que nada, é muito barato!”', 'Entendo. Caro em relação a quê?', 'Faz sentido comparar. O que você já viu por aí?'],
      ['“Se pensar muito, perde a vaga.”', 'Claro. O que ficou em dúvida?', 'Bom pensar. Posso mandar um resumo e ligar na quinta?'],
      ['“O concorrente é muito pior.”', 'Que bom que já usa um. O que você gosta nele?', 'O que mudaria no atual, se pudesse?'],
    ], ['Começa reconhecendo ou acolhendo', 'Termina em pergunta', 'Não fala mal de ninguém']),
    drawn((rng) => `Objeções de ${who(rng)}`, { ...business, hint: 'Escreva do jeito que a pessoa falaria.', min: 3, goal: 7, placeholder: '“…”' }),
    fields('Prepare uma resposta', [['A objeção', 'como a pessoa diz'], ['Reconheço assim', 'Entendo…'], ['E pergunto', 'uma pergunta aberta']], { template: 'Objeção: {0}. Resposta: {1}. {2}?', min: 1, goal: 3, type: 'negocio' }),
    mission('Peça a um amigo para dizer “está caro” e responda com uma pergunta', 'Escreva as três objeções que mais ouve e uma pergunta para cada'),
  ]),
  lesson('n4-4', 'Fechar com CLOSER', 'fechamento', 'negocio', 'Seis passos para chegar ao sim sem empurrar ninguém.', [
    learn('As seis letras', [
      'Hormozi usa a sigla **CLOSER**. **C**: clarear por que a pessoa procurou você. **L**: rotular o problema. **O**: olhar o que ela já tentou.',
      '**S**: vender o destino e não o voo, ou seja, o resultado e não o processo. **E**: esclarecer as dúvidas que sobraram. **R**: reforçar a decisão depois do sim.',
    ]),
    match('Cada letra e a sua frase', [
      ['C', '“O que fez você me procurar agora?”'],
      ['L', '“Então o problema é a agenda furada.”'],
      ['O', '“O que vocês já tentaram?”'],
      ['S', '“Imagine as terças lotadas.”'],
      ['E', '“O que ainda deixa você em dúvida?”'],
      ['R', '“Boa decisão. Começamos segunda.”'],
    ]),
    order('A ordem do CLOSER', ['Clarear o motivo', 'Rotular o problema', 'Ver o que já tentaram', 'Vender o destino', 'Esclarecer as dúvidas', 'Reforçar a decisão'], 'Primeiro entender, depois propor, depois confirmar.'),
    talk('clinica', 'marmita'),
    quiz('“Vender o destino, e não o voo” quer dizer…', ['Falar do resultado que a pessoa quer, e não dos detalhes do processo', 'Trabalhar apenas com viagens', 'Dar desconto em passagens'], 0, 'Ninguém quer doze horas de avião. Quer a praia.'),
    rate('Sua última conversa de venda', 'Pense numa conversa real, ou invente uma.', 'sum', [
      ['Perguntei antes de oferecer', 'nada', 'bastante', 'Leve três perguntas prontas e só ofereça depois da terceira.'],
      ['Falei do resultado', 'só do produto', 'do depois', 'Conte como fica a semana da pessoa com o problema resolvido.'],
      ['Saí com um próximo passo', 'nenhum', 'com data', 'Termine sempre propondo dia e hora.'],
    ]),
    fields('Monte o seu fechamento', [['Rotule o problema', 'Então o problema é…'], ['Mostre o destino', 'Imagine…'], ['Marque o passo', 'Começamos…']], { template: '{0}. {1}. {2}.', min: 1, goal: 2, type: 'negocio' }),
    drawn((rng) => `Como reforçar o “sim” de ${who(rng)} depois da venda`, { ...business, hint: 'Boas-vindas, primeira vitória, um cuidado a mais.', min: 3, goal: 6 }),
    choose('O que você fará nos primeiros sete dias de um cliente novo?'),
    mission('Escreva a mensagem que um cliente novo recebe no primeiro dia', 'Revise uma conversa de venda sua pelas seis letras'),
  ]),
]);

export const negocios = [mapa, estaleiro, radar, linha];
