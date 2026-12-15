// All the raw material for exercises and generators, in Brazilian Portuguese.
import { normalize, wordCount } from '../core/text.js';

const list = (text) => text.split('|').map((s) => s.trim()).filter(Boolean);

export const OBJECTS = [
  { name: 'um chinelo', common: list('calçar|matar barata|matar mosca|matar inseto|raquete|peso de porta|bater') },
  { name: 'um tijolo', common: list('construir|parede|muro|peso de porta|arma|banco|peso de papel|apoio') },
  { name: 'um clipe de papel', common: list('prender papel|abrir cadeado|fechadura|marcador|limpar unha|chave|brinco|palito') },
  { name: 'uma garrafa PET', common: list('vaso|porta lápis|regador|guardar água|funil|brinquedo|foguete') },
  { name: 'um pneu velho', common: list('balanço|vaso|assento|banco|mesa|reciclar|puff') },
  { name: 'uma colher', common: list('comer|mexer|cavar|tambor|catapulta|espelho') },
  { name: 'um jornal', common: list('ler|embrulhar|chapéu|barco|acender fogo|limpar vidro|abanar') },
  { name: 'uma meia sem par', common: list('fantoche|pano de chão|guardar moeda|calçar|limpar|boneco') },
  { name: 'um guarda-chuva', common: list('chuva|sol|bengala|espada|paraquedas|arma') },
  { name: 'uma caixa de papelão', common: list('guardar|casa|cama de gato|forte|mudança|brinquedo') },
  { name: 'um pregador de roupa', common: list('prender roupa|varal|fechar saco|prender cabelo|marcador') },
  { name: 'um balde', common: list('carregar água|banco|tambor|capacete|chapéu|limpar|vaso|balde de gelo') },
  { name: 'uma vassoura', common: list('varrer|espada|microfone|cavalo|bruxa') },
  { name: 'uma escova de dentes velha', common: list('escovar dente|limpar rejunte|limpar tênis|sobrancelha|limpar') },
  { name: 'um CD riscado', common: list('porta copo|enfeite|espelho|espantar passarinho|frisbee') },
  { name: 'uma rolha', common: list('tampar garrafa|tampa|boia|quadro de aviso|artesanato') },
  { name: 'um travesseiro', common: list('dormir|guerra|almofada|barriga|sentar') },
  { name: 'uma escada', common: list('subir|estante|prateleira|alcançar|ponte') },
  { name: 'um rolo de papel higiênico vazio', common: list('porta lápis|binóculo|artesanato|brinquedo|luneta') },
  { name: 'uma panela sem cabo', common: list('cozinhar|vaso|tambor|capacete|fruteira') },
  { name: 'um guardanapo', common: list('limpar|boca|anotar|origami|embrulhar') },
  { name: 'uma bacia', common: list('lavar|água|banho|tambor|chapéu') },
  { name: 'um controle remoto sem pilha', common: list('peso de papel|brinquedo|microfone|telefone|mudar canal') },
  { name: 'uma gravata', common: list('vestir|cinto|faixa|amarrar|venda') },
];

export const LIGHTNING = list(`
Coisas que você não quer ouvir do seu dentista|Nomes péssimos para uma padaria|Desculpas de atraso em que ninguém acredita|
Pensamentos de um gato às 3 da manhã|Coisas que ficam melhores quebradas|Profissões que vão existir em 2080|
Presentes horríveis de casamento|Desculpas de um pirata para não trabalhar|Coisas que cabem dentro de um sapato|
Regras absurdas de um condomínio|Leis que deveriam existir|Sabores de sorvete que dariam errado|
Coisas que uma nuvem diria se falasse|Livros de autoajuda escritos por objetos|Sinais de que você está sonhando|
Segredos que a sua geladeira guarda|O que os pombos fazem quando ninguém vê|Superpoderes completamente inúteis|
Coisas que fazem barulho sem ninguém tocar|Jeitos de pedir desculpa sem falar|Coisas que só existem em fila de banco|
Motivos para um robô pedir demissão|Nomes de bandas formadas por avós|Coisas de que um fantasma tem medo|
Reclamações de uma planta sobre o dono|Itens do currículo de um vilão|Coisas para fazer num elevador parado|
Títulos de filmes sobre boletos|Avisos que deveriam vir nas pessoas|Modalidades olímpicas que só brasileiro ganharia|
Coisas que nunca deveriam ter aplicativo|Frases que estragam um velório|Jeitos de saber que a festa acabou|
Coisas redondas que não rolam|Sons que só quem mora no Brasil reconhece|O que um espelho pensa de manhã|
Jeitos ruins de começar um discurso|Coisas que deveriam ter botão de desfazer|Produtos que um alienígena venderia aqui|
Nomes de cores que não existem|Coisas que um síndico proibiria no céu|Razões para um cachorro virar prefeito|
Cheiros que contam uma história|Coisas que só acontecem de madrugada|Motivos para guardar uma caixa vazia
`);

export const WORDS = list(`
abacaxi|âncora|ampulheta|anzol|balão|bússola|cacto|cadeado|camaleão|carimbo|catraca|chiclete|cogumelo|cometa|crachá|
dentadura|despertador|dinossauro|elevador|escorregador|espelho|espantalho|farol|feijoada|ferradura|foguete|formiga|
fósforo|gaiola|geladeira|gelatina|girafa|guindaste|harpa|holofote|iglu|ímã|jaca|jangada|jujuba|lanterna|
liquidificador|lupa|luneta|mala|mapa|marionete|máscara|megafone|meteoro|microfone|minhoca|moinho|monóculo|morcego|
ninho|novelo|orelhão|paçoca|paraquedas|passaporte|pandeiro|pedágio|peneira|pião|pipa|pipoca|portão|quebra-cabeça|
queijo|rabanete|radar|redemoinho|relógio|rodoviária|sabonete|saca-rolhas|sanfona|semáforo|sereia|serrote|sino|
submarino|tamanco|tambor|tapete|tartaruga|telescópio|tesouro|tomada|torneira|trampolim|trator|trevo|trombone|tucano|
ukulele|urubu|vagalume|ventilador|vulcão|xadrez|xícara|zíper|zepelim|brigadeiro|capivara|chuteira|coxinha|dominó|
enxada|ferro de passar|lixeira|maçaneta|marmita|panetone|picolé|pochete|rede|rodo|boia|capacete|castelo|cebola|
chaveiro|cofre|colmeia|coroa|dado|envelope|estátua|fantasma|fita|flauta|garfo|globo|helicóptero|janela|lousa|luva|
múmia|óculos|ovo|pêndulo|piscina|ponte|porão|poste|prancha|rosquinha|sótão|túnel|vitrola|boleto|chinelo|tijolo
`);

const CHARACTERS = list(`
uma vovó hacker|um vendedor de pamonha que sabe demais|um astronauta com medo de altura|um palhaço aposentado|
um porteiro que escreve romances escondido|uma criança que vende segredos|um detetive alérgico a mistérios|
um fantasma que não tem quem assombrar|uma influenciadora sem celular|um padre que virou youtuber|um cachorro que foi prefeito|
uma cozinheira que não sente gosto|um entregador que nunca erra o endereço|um vilão em home office|um robô que faz terapia|
um cobrador de ônibus filósofo|uma sereia com medo de água|um ladrão que devolve o que rouba|um mágico que perdeu a fé|
uma instrutora de autoescola que não dirige|um síndico imortal|uma noiva que coleciona fugas|um carteiro que lê as cartas|
um dublê de avô|uma astróloga que não acredita em signos|um salva-vidas de piscina vazia|um tradutor de choro de bebê|
um ex-figurante de novela|uma dentista que interpreta sonhos|um motorista de caminhão poeta
`);

const PLACES = list(`
numa rodoviária às 4 da manhã|num elevador parado|numa feira livre em Marte|num velório com pagode|
numa fila de cartório que não anda|num farol abandonado|numa lanchonete que só abre quando chove|
num condomínio onde é proibido rir|num supermercado depois de fechar|num submarino de aplicativo|
numa escola sem professores|num parque de diversões enferrujado|numa cidade sem espelhos|no porão de uma igreja|
num ônibus que não para nunca|numa praia no inverno|num hospital para eletrodomésticos|numa reunião de condomínio eterna|
num hotel onde os hóspedes trocam de vida|numa ilha com sinal de Wi-Fi de um só lado|num museu de coisas perdidas|
num salão de beleza durante o apagão|num cinema que só passa a sua vida|numa fazenda de nuvens|
num aeroporto onde ninguém embarca|numa biblioteca que sussurra de volta|num karaokê no fim do mundo|
numa barraca de pastel na Antártida|no banco de trás de um Fusca|numa festa junina em dezembro
`);

const WANTS = list(`
pedir desculpa antes do sol nascer|vender algo que não existe|desfazer um mal-entendido de 20 anos|
esconder um segredo de um detector de mentiras|recuperar a única foto de alguém|cumprir uma promessa feita aos 7 anos|
perder o emprego sem pedir demissão|fingir que sabe cozinhar por um jantar inteiro|devolver um bebê dragão|
ganhar um concurso de silêncio|encontrar o dono de uma dentadura|provar que já morreu uma vez|
impedir o próprio aniversário|aprender a assobiar até sexta|entregar uma carta para si mesmo|
convencer a cidade de que o relógio está certo|achar o fim da fila|casar a avó|
esquecer uma música grudada na cabeça|levar um sofá até o outro lado da cidade sem dinheiro|
descobrir quem come o lanche da geladeira|voltar para casa sem usar o celular|adotar uma sombra|
salvar a última locadora|fazer um vulcão parar de reclamar|não rir durante 24 horas|
sumir com um presente antes que abram|tirar 10 numa prova que escreveu errada de propósito|
conseguir um atestado para a vida|reunir a banda de garagem de 1998
`);

const TWISTS = list(`
o narrador está mentindo|tudo acontece de trás para frente|a única testemunha é um papagaio|
ninguém pode dizer a palavra não|o prazo acaba em uma hora|o vilão é quem está contando|
cada mentira vira um objeto|ele é o único que envelhece|o chefe é o próprio filho|
todo mundo já sabe, menos o protagonista|chove para dentro das casas|a solução está no problema de outra pessoa|
só dá para falar cantando|o aliado quer exatamente o contrário|o tempo anda quando alguém ri|
a história é uma reclamação no Reclame Aqui|há uma vaca envolvida|o que ele procura está procurando por ele|
tudo está sendo transmitido ao vivo|ninguém acredita porque é verdade demais|cada tentativa apaga uma lembrança|
o mapa muda enquanto ele lê|o inimigo é muito educado|é o último dia do mundo, mas só no bairro|
a mãe aparece sempre na pior hora|o cachorro entende tudo e discorda|não existe dinheiro, só favores|
o celular tem 1% de bateria|quem ajudar vira vítima|o final já foi publicado
`);

export const SEEDS = list(`
as pessoas só pudessem mentir às terças|você recebesse as mensagens que escreveu e apagou|
os sonhos ficassem gravados e alguém pudesse assistir|um dia o pôr do sol não acontecesse|
toda promessa quebrada virasse um objeto|animais de estimação pudessem depor na justiça|
você só pudesse guardar 100 lembranças|a sua sombra tivesse opinião|existisse seguro contra arrependimento|
os mortos pudessem mandar um áudio de 30 segundos|a cidade mudasse de lugar toda madrugada|
as pessoas só envelhecessem quando estivessem tristes|um prédio inteiro esquecesse quem você é|
a internet acabasse e só os carteiros soubessem o que fazer|você achasse o manual de instruções da sua mãe|
cada pessoa nascesse com um número de risadas|dormir fosse pago por hora|
os elevadores levassem para anos em vez de andares|a saudade fosse um imposto|
todo mundo ouvisse o pensamento de quem está na fila|as plantas pudessem pedir demissão|
o silêncio virasse moeda|fosse possível alugar a coragem de outra pessoa|
o último ônibus levasse para onde você precisa ir|os apelidos virassem verdade|
cada foto apagada voltasse para cobrar explicação|o mar começasse a devolver tudo que engoliu|
só crianças conseguissem ver os preços|uma vez por ano todos trocassem de sotaque|
o seu eu de 8 anos fosse seu chefe por um dia
`);

export const SUBJECTS = list(`
o grupo da família no WhatsApp|academia em janeiro|segunda-feira|reunião que podia ser um e-mail|
o Wi-Fi do vizinho|boleto vencendo|churrasco de domingo|dieta|ligação de telemarketing|o GPS|ônibus lotado|
festa infantil|compra em 12 vezes|áudio de 5 minutos|o amigo que sempre atrasa|senha que precisa de maiúscula|
ressaca de festa de firma|assinatura que você esqueceu de cancelar|fila do banco|primeiro encontro|
morar com os pais aos 30|consulta médica marcada há 6 meses|fim de semana de chuva|a pilha do controle remoto|
o preço do café|entrevista de emprego|foto em família|vizinho fazendo obra|promoção de Black Friday|
o carregador que todo mundo pega emprestado|autoatendimento do mercado|amigo secreto
`);

const VIEWPOINTS = list(`
um fiscal da prefeitura|o seu cachorro|um alienígena estagiário|sua mãe|uma criança de 5 anos|um coach|
um narrador de documentário|um vendedor de consórcio|um vilão de novela|o seu celular|uma tia do churrasco|
um motorista de aplicativo|uma planta esquecida|um segurança de banco|um historiador do ano 3000|
a geladeira|um atendente de farmácia|um mímico indignado|um gato|um professor de autoescola|
um astrólogo|o porteiro do prédio|um juiz de futebol|um influenciador falido|um fantasma recém-chegado|
o elevador|um garçom de rodízio|um estagiário no primeiro dia|uma vidente honesta|um boleto
`);

const TECHNIQUES = list(`
quebra de expectativa|regra de três|exagero até o absurdo|ponto de vista trocado|levar a sério uma ideia absurda|
comparação maluca|duplo sentido|retomar um detalhe no final|detalhe específico demais|inversão de papéis
`);

const TONES = list(`
indignado|sussurrado|propaganda de TV|formal demais|fofoca|dramático|documentário de natureza|coach motivacional|
leilão|locutor de rodeio|recém-acordado|telemarketing|sentença de juiz|receita de bolo|previsão do tempo|
carta de amor|assembleia de condomínio|oração|nota de repúdio|legenda de rede social|bula de remédio|
professor cansado|vendedor de feira|quem está disfarçando|aviso de aeroporto|épico|nostálgico
`);

export const AUDIENCES = list(`
pais de primeira viagem|motoristas de aplicativo|donos de pet que viajam|idosos que moram sozinhos|
estudantes de cursinho|feirantes|quem trabalha de madrugada|síndicos|noivos ansiosos|
freelancers que esquecem de cobrar|donos de academia de bairro|moradores de república|quem vende marmita|
igrejas pequenas|times de várzea|recém-chegados numa cidade|cabeleireiros autônomos|
professores particulares|donos de food truck|quem acabou de se separar|aposentados com tempo livre|
pessoas que odeiam cozinhar|adolescentes que querem a primeira renda|donos de loja de bairro|
quem cuida dos pais idosos|músicos de barzinho|artesãos|quem mora em kitnet|diaristas|pequenos agricultores
`);

export const PAINS = list(`
perdem tempo em fila|esquecem de pagar contas|não sabem o que cozinhar|se sentem sozinhos|
não conseguem vender o que fazem|não confiam em quem contratam|têm vergonha de perguntar|
compram e nunca usam|não têm onde guardar as coisas|não sabem quanto cobrar|
perdem clientes por demorar a responder|não conseguem folga|jogam comida fora|
não entendem o próprio dinheiro|dependem de um único cliente|não acham mão de obra|
dormem mal|adiam o médico|não têm com quem deixar o filho|perdem documentos|
pagam caro pelo que usam pouco|não sabem divulgar o trabalho|brigam por divisão de tarefas|
não conseguem manter um hábito|têm medo de golpe|gastam demais com transporte|
não sabem consertar nada|recebem atrasado|se perdem em mensagens|não conseguem dizer não
`);

const FORMATS = list(`
assinatura mensal|serviço pelo WhatsApp|kit enviado pelo correio|aluguel em vez de compra|
clube com encontros presenciais|máquina de autoatendimento|curso de 7 dias por áudio|feira itinerante|
garantia de resultado|pague quanto quiser|experiência em vez de produto|consórcio de vizinhos|
pacote pré-pago|troca sem dinheiro|serviço surpresa|entrega de madrugada|loja que só abre um dia por semana|
indicação paga|leilão reverso|versão pocket de um serviço caro|mensalidade familiar|
cabine ou quiosque|atendimento na casa do cliente|caixa de ferramentas compartilhada|
franquia de uma pessoa só|jogo com prêmio real|plantão sob demanda|
selo de confiança|mutirão organizado|conteúdo grátis que vende o serviço
`);

const BUSINESS_TWISTS = list(`
começa com R$ 100|não pode ter aplicativo|só funciona de madrugada|o cliente ajuda a produzir|
fica melhor quanto mais gente usa|dá para testar no próximo sábado|custa 10 vezes mais caro de propósito|
o usuário nunca paga|funciona sem internet|sem estoque|uma pessoa só toca tudo|tem que caber numa mochila|
o concorrente vira parceiro|o primeiro cliente é um vizinho|o dinheiro entra antes da despesa|
sem anúncio pago|tem fila de espera desde o início|metade do lucro volta para o bairro|
precisa funcionar numa cidade de 5 mil habitantes|resolve em menos de 10 minutos|
o produto é o próprio processo|é divertido até para quem não compra|não usa telas|
o preço muda com o clima|tem um mascote|só atende com hora marcada|
pode ser feito por quem tem mais de 70|reaproveita algo que hoje vai para o lixo|
o cliente recomenda sem perceber|dura só um mês por ano
`);

export const REELS = {
  historia: [
    { label: 'Quem', options: CHARACTERS },
    { label: 'Onde', options: PLACES },
    { label: 'Precisa', options: WANTS },
    { label: 'Porém', options: TWISTS },
  ],
  piada: [
    { label: 'Assunto', options: SUBJECTS },
    { label: 'Na voz de', options: VIEWPOINTS },
    { label: 'Técnica', options: TECHNIQUES },
    { label: 'Tom', options: TONES },
  ],
  negocio: [
    { label: 'Para quem', options: AUDIENCES },
    { label: 'Que', options: PAINS },
    { label: 'Formato', options: FORMATS },
    { label: 'Regra', options: BUSINESS_TWISTS },
  ],
};

export const EXAGGERATIONS = list(`
Meu chefe é tão pão-duro que|O ônibus demorou tanto que|Meu cachorro é tão preguiçoso que|
Minha internet é tão lenta que|O restaurante era tão caro que|Fazia tanto calor que|Sou tão azarado que|
Meu vizinho é tão fofoqueiro que|A fila estava tão grande que|Meu quarto está tão bagunçado que|
Estou tão sem dinheiro que|A reunião foi tão longa que|Meu avô é tão antigo que|
Aquele apartamento era tão pequeno que|Dormi tão pouco que|O time está tão ruim que
`);

export const SETUPS = list(`
Acordei cedo, tomei um café reforçado, vesti minha melhor roupa e|O segredo de um casamento feliz é|
Depois de dez anos de terapia, finalmente entendi que|Minha mãe sempre dizia: meu filho, nunca|
Entrei para a academia e em uma semana já consegui|O médico olhou os exames, respirou fundo e disse:|
Finalmente realizei meu sonho de infância:|Meu plano para ficar rico é simples:|
O currículo dizia: fluente em inglês, proativo e|A vidente viu meu futuro e me aconselhou a|
Liguei para o suporte técnico e eles pediram que eu|No primeiro encontro, para impressionar, eu|
Meu pai me ensinou a lição mais importante da vida:|Ontem salvei uma vida. Foi quando
`);

export const THREES = list(`
Três coisas que levo na mochila|Três motivos pelos quais faltei|Três coisas que aprendi na faculdade|
Minha lista de mercado desta semana|Três qualidades que procuro num amor|Três regras da minha casa|
Três coisas que faço antes de dormir|Três presentes que pedi de aniversário|Três sintomas de que estou velho|
Três itens do meu kit de sobrevivência|Três promessas de ano novo|Três coisas que um bom anfitrião oferece
`);

export const VOICES = list(`
O que a sua geladeira pensa de você|O diário secreto do seu travesseiro|Um dia na vida do seu boleto|
Reclamações do controle remoto|O que o elevador comenta sobre os moradores|O desabafo de um guarda-chuva esquecido|
O que o seu cachorro conta na terapia|Um pombo avalia a sua praça|O que a fila do banco sabe sobre a humanidade|
O relatório anual da sua escova de dentes|O que o GPS realmente queria dizer|A visão do sofá sobre o domingo
`);

export const PREMISES = list(`
Todo mundo agora paga aluguel pelo próprio nome|A prefeitura proibiu o pão de queijo|
Os sapatos passaram a ter direito a férias|Seu chefe é oficialmente um ganso|
Para atravessar a rua é preciso contar uma piada|O Brasil trocou o dinheiro por figurinhas|
Toda selfie agora precisa de alvará|Os gatos assumiram o controle do trânsito|
Bocejar virou contagioso por vídeo, áudio e texto|Só é permitido reclamar entre 14h e 15h|
Cada mentira faz crescer um bigode|O sono pode ser transferido por Pix|
As mães agora recebem notificação quando você passa frio
`);

export const CLICHES = list(`
o escolhido que vai salvar o mundo|amor à primeira vista|o vilão que explica o plano antes de agir|
o mocinho que nunca erra um tiro|a corrida até o aeroporto|o mentor sábio que morre na metade|
a menina certinha e o bad boy|a herança com uma condição estranha|o cientista que ninguém ouve|
tudo não passava de um sonho|o cachorro que sempre sente o perigo|a volta à cidade natal no Natal|
o último golpe antes da aposentadoria|a aposta que vira amor de verdade|o zumbi que aparece quando a luz apaga
`);

export const SIX_WORD_THEMES = list(`
um fim|um começo|uma traição|um objeto perdido|a infância|um segredo de família|o primeiro emprego|
uma mudança de casa|um reencontro|um arrependimento|uma vitória pequena|o último dia de férias
`);

export const WORST_TARGETS = list(`
uma padaria|um primeiro encontro|um aplicativo de banco|um hotel|uma festa de casamento|uma escola|
um consultório|uma viagem de ônibus|um serviço de entrega|uma academia|um salão de beleza|um show|
um curso online|um pet shop|uma entrevista de emprego
`);

export const PRODUCTS = list(`
um guarda-chuva|uma marmita|um ônibus|um caderno|uma barbearia|uma sala de aula|um velório|uma mochila|
uma fila de banco|um chinelo|uma festa de aniversário|um cardápio|um cartão de visita|um despertador|
uma feira de rua|um lava-jato|um consultório de dentista|uma lan house
`);

export const BRANDS = list(`
Uber|Netflix|Tinder|iFood|Airbnb|Spotify|Duolingo|Waze|um clube de assinatura|um consórcio|um food truck|
uma biblioteca|um plano de saúde|um self-service por quilo
`);

export const CONTEXTS = list(`
um restaurante|uma escola|uma academia|um cinema|um táxi|um hotel|um salão de beleza|um casamento|
um supermercado|uma biblioteca|um hospital|uma loja de roupas
`);

export const DILEMMAS = list(`
Abrir um café onde é proibido usar celular|Passar um mês sem internet|Ônibus de graça aos domingos na sua cidade|
Um stand-up só com histórias da própria família|Vender comida apenas por assinatura|
Trocar um emprego estável por um carrinho de lanches|Uma escola sem nota|Semana de trabalho de quatro dias|
Adotar um porco como animal de estimação|Um reality de aposentados abrindo empresas|
Morar em um barco|Publicar um livro escrito com os vizinhos|Uma loja que só aceita troca|
Proibir buzina no bairro inteiro|Um restaurante onde o cliente cozinha|Guardar segredo de um amigo que está errado|
Uma academia que paga você para ir|Festa surpresa para quem odeia surpresa
`);

export const SCAMPER = [
  { verb: 'Substituir', ask: 'O que dá para trocar? Material, pessoa, lugar, ordem?' },
  { verb: 'Combinar', ask: 'Junte com o quê? Que duas coisas viram uma só?' },
  { verb: 'Adaptar', ask: 'O que de outro ramo, época ou bicho serve aqui?' },
  { verb: 'Modificar', ask: 'Fique com 10 vezes maior, menor, mais lento ou mais barulhento.' },
  { verb: 'Propor outro uso', ask: 'Quem mais usaria, e para quê?' },
  { verb: 'Eliminar', ask: 'Tire a parte mais importante. O que sobra?' },
  { verb: 'Reorganizar', ask: 'Inverta a ordem, os papéis ou o momento do pagamento.' },
];

export const PROVOCATIONS = list(`
as lojas pagam para você experimentar e não levar|o restaurante não tem cardápio|
os carros não têm volante e ninguém sabe para onde vão|a escola é à noite e o recreio dura quatro horas|
toda piada tem o final no começo|o herói torce para perder|o cliente não pode escolher nada|
o dinheiro estraga em sete dias|o hotel não tem camas|o filme é diferente para cada poltrona|
a academia proíbe exercício|o médico só atende quem está saudável|as casas não têm porta|
o produto some depois de usado uma vez|o vendedor é proibido de falar|o ônibus passa dentro das casas|
o livro se apaga enquanto é lido|o chefe é sorteado toda manhã|a comida chega antes do pedido|
o salão corta o cabelo sem olhar|a loja só vende um item por dia|o celular só funciona quando você anda|
os aniversários acontecem de dois em dois dias|o banco guarda tempo em vez de dinheiro|
o supermercado é escuro|a festa começa pelo parabéns|o professor aprende e o aluno cobra|
o guarda-chuva chama a chuva|o aplicativo se apaga se você usar demais|a fila anda para trás|
o entregador mora no seu prédio por um mês|o anúncio pede para não comprar|
o museu deixa levar as obras para casa|o despertador negocia com você|o preço é segredo até o fim|
o show não tem artista|a pizza é quadrada por lei e a caixa é redonda|o elevador só sobe se alguém contar uma história|
o táxi é de graça, mas a conversa é paga|o concorrente cuida do seu caixa|a consulta é feita pelo paciente|
as vacas entregam o leite em casa
`);

export const PERSONAS = [
  { name: 'Criança de 6 anos', face: '🧒', questions: ['Por quê?', 'E se fosse gigante?', 'Dá para brincar com isso?', 'Por que não é de graça?', 'Qual é a parte legal?', 'E se um dinossauro quisesse usar?', 'Por que demora tanto?'] },
  { name: 'Vó Dalva', face: '👵', questions: ['E quem limpa depois?', 'No meu tempo, como a gente resolvia isso?', 'A vizinha ia entender?', 'Isso presta quando faltar luz?', 'Você comeu? E o seu cliente, comeu?', 'Precisa mesmo gastar com isso?', 'Quem vai ficar triste com essa história?'] },
  { name: 'Investidor pão-duro', face: '🧐', questions: ['Como isso ganha dinheiro no primeiro dia?', 'O que dá para cortar pela metade?', 'Quem já paga por algo parecido?', 'Por que alguém copiaria você?', 'Qual é o teste que custa menos de R$ 50?', 'O que acontece se o primeiro mês for zero?', 'Quem é o cliente que pagaria o dobro?'] },
  { name: 'Alienígena estagiário', face: '👽', questions: ['Qual é a função desse ritual?', 'Por que os humanos fariam isso duas vezes?', 'O que acontece se ninguém fizer?', 'Essa criatura consentiu?', 'Explique sem usar palavras da Terra: o que é?', 'Qual parte é alimento?', 'Por que não usam os tentáculos?'] },
  { name: 'Humorista de boteco', face: '🎤', questions: ['Onde está o ridículo disso?', 'Qual é a versão que daria vergonha?', 'Quem se dá mal nessa história?', 'Qual é o detalhe que ninguém tem coragem de falar?', 'Se fosse seu parente fazendo, o que você diria?', 'Qual palavra mais estranha cabe aí?', 'Como isso termina num churrasco?'] },
  { name: 'Detetive', face: '🕵️', questions: ['Que detalhe ninguém percebeu?', 'Quem ganha se isso der errado?', 'O que estão escondendo?', 'Quando foi a última vez que isso mudou?', 'Qual é a pista mais óbvia e por que ela engana?', 'Quem sumiu dessa história?', 'O que seria prova de que funciona?'] },
  { name: 'Vilã de novela', face: '💅', questions: ['Como eu sabotaria isso?', 'Qual é o segredo vergonhoso por trás?', 'Quem eu teria que enganar?', 'Onde isso é mais frágil?', 'O que faria as pessoas brigarem por isso?', 'Qual seria o escândalo?', 'Como transformar isso em exclusividade?'] },
  { name: 'Astronauta', face: '🧑‍🚀', questions: ['Como isso parece visto de muito longe?', 'O que muda sem gravidade, sem relógio e sem dinheiro?', 'O que ainda importa daqui a 100 anos?', 'Se só coubesse uma parte na nave, qual seria?', 'Como funcionaria com 8 bilhões de pessoas?', 'E com apenas duas?', 'O que é desperdício aí?'] },
  { name: 'Locutor de carro de som', face: '📣', questions: ['Qual frase faria alguém parar na rua?', 'O que é grátis, meu povo?', 'Por que tem que ser hoje?', 'Como explicar em sete palavras?', 'Qual é o bordão?', 'Quem da cidade ia amar isso?', 'Cadê o brinde?'] },
  { name: 'Jardineira paciente', face: '🌱', questions: ['Qual é a menor versão disso que já pode brotar?', 'O que precisa de tempo para funcionar?', 'O que você está regando demais?', 'O que deveria ser podado?', 'Em que solo isso cresce melhor?', 'O que isso alimenta ao redor?', 'O que você faria se não tivesse pressa?'] },
];

export const HATS = [
  { id: 'branco', name: 'Branco', focus: 'Fatos', color: '#FFFFFF', ink: '#10163A', about: 'Só o que se sabe e o que falta saber. Sem opinião.', questions: ['O que eu sei de verdade sobre isso?', 'O que eu não sei e precisaria descobrir?', 'Que números existem?', 'Quem são as pessoas envolvidas?', 'O que já foi tentado?'] },
  { id: 'vermelho', name: 'Vermelho', focus: 'Sentimentos', color: '#E5484D', ink: '#FFFFFF', about: 'O que o estômago diz. Não precisa justificar.', questions: ['O que eu sinto sobre isso, sem explicar?', 'O que outra pessoa sentiria?', 'Qual é o meu palpite?', 'O que me anima e o que me dá preguiça?'] },
  { id: 'preto', name: 'Preto', focus: 'Riscos', color: '#22222A', ink: '#FFFFFF', about: 'O advogado do diabo: onde quebra e por quê.', questions: ['O que pode dar errado?', 'Por que alguém diria não?', 'Qual é o ponto mais fraco?', 'O que custa mais caro do que parece?'] },
  { id: 'amarelo', name: 'Amarelo', focus: 'Vantagens', color: '#FFC93C', ink: '#10163A', about: 'Otimismo com motivo: o que há de bom e para quem.', questions: ['Qual é o melhor cenário?', 'Quem ganha com isso?', 'O que já é bom nessa ideia?', 'O que fica mais fácil se der certo?'] },
  { id: 'verde', name: 'Verde', focus: 'Criação', color: '#2FBF71', ink: '#10163A', about: 'Alternativas, desvios e versões malucas. Nada é vetado.', questions: ['De que outras formas dá para fazer?', 'E se fosse o contrário?', 'Qual é a versão maluca?', 'O que misturar aqui?', 'Como resolveria uma criança?'] },
  { id: 'azul', name: 'Azul', focus: 'Rumo', color: '#3B82F6', ink: '#FFFFFF', about: 'O capitão: o que aprendemos e qual é o próximo passo.', questions: ['Qual é o próximo passo concreto?', 'O que os outros chapéus ensinaram?', 'O que decido agora?', 'Qual teste faço esta semana?'] },
];

const hasNumber = /\d|\b(dois|duas|tres|quatro|cinco|seis|sete|oito|nove|dez|cem|mil)\b/;

export const CHAOS = [
  { id: 'curta', text: 'Daqui em diante: no máximo 3 palavras.', check: (t) => wordCount(t) <= 3 },
  { id: 'longa', text: 'Daqui em diante: pelo menos 7 palavras.', check: (t) => wordCount(t) >= 7 },
  { id: 'sem-a', text: 'Daqui em diante: sem a letra A.', check: (t) => !normalize(t).includes('a') },
  { id: 'e-se', text: 'Daqui em diante: comece com “E se”.', check: (t) => normalize(t).startsWith('e se ') },
  { id: 'numero', text: 'Daqui em diante: toda ideia tem um número.', check: (t) => hasNumber.test(normalize(t)) },
  { id: 'animal', text: 'Daqui em diante: coloque um bicho na ideia.' },
  { id: 'avo', text: 'Daqui em diante: sua avó precisa participar.' },
  { id: 'agua', text: 'Daqui em diante: tem que funcionar embaixo d’água.' },
  { id: 'gratis', text: 'Daqui em diante: não pode custar nada.' },
  { id: 'gigante', text: 'Daqui em diante: grande demais para caber numa casa.' },
  { id: 'antigo', text: 'Daqui em diante: acontece no ano 1500.' },
  { id: 'barulho', text: 'Daqui em diante: tem que fazer barulho.' },
  { id: 'proibido', text: 'Daqui em diante: só ideias que seriam proibidas.' },
  { id: 'crianca', text: 'Daqui em diante: uma criança precisa conseguir fazer.' },
];

export const HINTS = list(`
Pense em alguém muito pequeno.|E se acontecesse de madrugada?|Que versão uma criança faria?|
Troque o lugar: fundo do mar, espaço, roça.|Exagere o tamanho até ficar ridículo.|E se fosse proibido?|
Pense no contrário exato da sua última ideia.|Junte com a primeira coisa que você vê agora.|
E se um animal usasse?|Que ideia daria vergonha de falar em voz alta? Escreva.|
Pense em quem odiaria isso.|E se precisasse fazer barulho?|Como seria em 1920?|
Tire a parte principal. O que sobra?|Pense em um velório, um casamento e uma feira.
`);

// ---- comedy practice ----

export const SITUATIONS = list(`
Primeiro dia num emprego novo|Consulta no dentista|Jantar na casa dos sogros|Fila do banco|Reunião de condomínio|
Entrevista de emprego|Aniversário surpresa|Academia em janeiro|Doze horas de ônibus|Aula de autoescola|
Casamento de quem terminou com você|Primeiro encontro|Mudança de apartamento|Churrasco de domingo|Ligação de telemarketing|
Amigo secreto da firma|Provador de loja|Elevador lotado|Vizinho fazendo obra|Grupo da família às 6 da manhã
`);

export const PUNS = list('banco|manga|pena|vela|rede|letra|canal|planta|chave|ponto|cabo|bateria|carta|gato|macaco|mola|pilha|coroa|folha|nota');

export const VAGUE = list(`
um carro velho|uma festa ruim|um chefe chato|um apartamento pequeno|um dia quente|um cachorro feio|uma comida estranha|
um vizinho barulhento|um celular antigo|uma viagem longa|um presente ruim|uma roupa esquisita|um hotel barato|um amigo pão-duro
`);

export const TAG_BASES = list(`
Meu celular é tão velho que só manda mensagem por pombo.|Fiz academia por um dia. Ainda estou me recuperando.|
Meu chefe pediu para eu pensar fora da caixa. Agora trabalho na calçada.|
O Wi-Fi lá de casa é tão lento que a novela chega no mês seguinte.|
Minha dieta durou até o primeiro aniversário da família.|Comecei a guardar dinheiro. Já achei onde guardar.
`);

export const MOMENTS = list(`
esperando o ônibus|na fila do mercado|numa reunião por vídeo|no elevador com um estranho|fingindo que entendeu|
saindo de uma festa|procurando vaga para estacionar|mostrando fotos no celular|recebendo um presente|pedindo comida
`);

// ---- creative theft practice ----

export const ART_WORLDS = list(`
uma novela mexicana|um filme de faroeste|um manual de instruções|um programa de culinária|uma fábula|
um podcast de crimes|um jogo de videogame|um documentário sobre bichos|uma propaganda dos anos 90|um diário de bordo|
uma música de forró|um boletim do tempo
`);

/** Original texts for blackout poetry. */
export const PASSAGES = [
  'Prefeitura informa: a praça central passará por reforma durante três semanas. Os bancos serão pintados, as árvores podadas e o coreto voltará a tocar música aos domingos. Moradores pedem paciência, sombra e um lugar para sentar.',
  'Previsão do tempo: a semana começa nublada e termina com um sol tímido. Há chance de chuva à tarde, principalmente para quem lavar roupa. Ventos fracos carregam papéis, cheiro de café e uma saudade que ninguém pediu.',
  'Classificados: vende-se bicicleta azul, pouco usada, com cesta e campainha. Subiu ladeiras, levou pão, esperou na porta da escola. A dona aceita troca por um violão ou por uma tarde inteira sem nenhum compromisso.',
  'Esportes: o time da rua de baixo perdeu por um gol no último minuto. A torcida, formada por duas avós e um cachorro, saiu do campo prometendo voltar. O técnico culpou o vento e o goleiro culpou o almoço.',
  'Ciência: pesquisadores observam que os gatos dormem quase o dia inteiro e mesmo assim parecem cansados. Especialistas suspeitam que sonhar com caixas vazias consome muita energia, sobretudo nas manhãs frias de domingo.',
  'Cultura: a biblioteca do bairro abre um novo salão de leitura no sábado. Haverá poltronas macias, silêncio de verdade e uma estante com livros que ninguém devolveu. A entrada é livre e o café é por conta da casa.',
];

/** Bloated sentences to trim down. */
export const BLOATED = [
  'Então, olha só, eu queria muito contar que ontem, mais ou menos por volta das oito horas da noite, eu basicamente entrei numa academia pela primeira vez na minha vida inteira e, sinceramente falando, saí de lá pela última vez também.',
  'O meu avô, que é um senhor já bastante idoso e muito querido por absolutamente todos, comprou um celular novo, super moderno, e agora, acredite se quiser, ele usa o aparelho única e exclusivamente para segurar a porta da cozinha.',
  'Então assim, a minha vizinha tem um papagaio que fala muito, mas muito mesmo, e outro dia, do nada, ele começou a repetir em voz bem alta, para o prédio inteiro ouvir, a senha do banco dela, que por acaso é o nome do ex.',
  'Basicamente, o que aconteceu de verdade foi que eu resolvi fazer uma dieta muito rigorosa na segunda-feira de manhã bem cedinho, e na própria segunda, antes mesmo do almoço chegar, eu já estava negociando com um pastel.',
];

/** Wishes a customer might have, to list what stands in the way. */
export const WISHES = list(`
voltar a se exercitar|abrir uma loja pequena|aprender a cozinhar|organizar as contas da casa|
vender o primeiro quadro|adestrar um cachorro|falar inglês numa entrevista|arrumar o guarda-roupa|
dormir a noite toda|começar um canal de vídeos|guardar dinheiro para viajar|aprender a tocar violão
`);

/** Stage personas for comedy practice. */
export const TRAITS = list(`
azar crônico|mão de vaca|faz planilha para tudo|drama em tudo|sinceridade demais|
competição até no bingo|otimismo sem base|desconfiança de tudo|preguiça profissional|educação exagerada
`);

/** Ads stuffed with filler, to be cut down. */
export const ADS = [
  'Nós somos uma empresa inovadora, moderna e totalmente comprometida com a excelência, oferecendo soluções completas e diferenciadas de limpeza para o seu lar, com qualidade, agilidade, preço justo e muito amor em tudo que fazemos todos os dias.',
  'Venha conhecer agora mesmo o nosso incrível e maravilhoso curso de culinária, desenvolvido especialmente para você que sempre sonhou em aprender a cozinhar pratos deliciosos de um jeito muito fácil, prático, rápido e extremamente divertido.',
  'Atenção pessoal do bairro: a sua barbearia favorita e de total confiança agora está com uma super novidade imperdível e exclusiva, que é a marcação de horários pelo celular para você nunca mais precisar ficar esperando na fila.',
  'Somos especialistas altamente qualificados e experientes em manutenção de computadores de todas as marcas e modelos, e resolvemos qualquer tipo de problema com rapidez, segurança, garantia total e o melhor atendimento da região inteira.',
];
