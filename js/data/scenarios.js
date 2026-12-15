// Practice phone calls. Every person and business here is invented.
// Each node is what the other side says; each option is something you could answer, scored 0 to 2.

export const SCENARIOS = [
  {
    id: 'barbearia',
    title: 'A barbearia do Seu Nivaldo',
    scene: 'Você oferece um sistema de lembrete por mensagem para acabar com os furos na agenda. Seu Nivaldo corta cabelo há 22 anos e atende o telefone entre um cliente e outro.',
    persona: { name: 'Seu Nivaldo', face: '💈' },
    start: 'alo',
    nodes: {
      alo: {
        them: 'Barbearia do Nivaldo, pois não?',
        options: [
          { text: 'Seu Nivaldo, aqui é a Bia. O senhor não me conhece, é uma ligação fria. Posso tomar trinta segundos e o senhor decide se continua?', next: 'abre', score: 2, feedback: 'Honesto, curto, e a decisão fica com ele. Quem pede licença costuma ganhar os trinta segundos.' },
          { text: 'Boa tarde! Tudo bem com o senhor? Tudo ótimo? Como está o movimento hoje?', next: 'quem', score: 1, feedback: 'Simpático, mas ele ainda não sabe quem é você e já está desconfiado.' },
          { text: 'Temos a solução número um do mercado em gestão para barbearias, com inteligência artificial!', next: 'quem', score: 0, feedback: 'Começou pelo produto e em tom de anúncio. Isso se desliga por reflexo.' },
        ],
      },
      quem: {
        them: 'Olha, estou com cliente na cadeira. É sobre o quê?',
        options: [
          { text: 'Sobre cliente que marca e não aparece. Isso acontece aí ou não é problema?', next: 'dor', score: 2, feedback: 'Uma frase sobre o problema dele e uma pergunta que ele responde em um segundo.' },
          { text: 'Então deixa eu explicar tudo desde o começo, a nossa empresa nasceu há três anos…', next: 'tchau', score: 0, feedback: 'Ele acabou de dizer que está ocupado. História da empresa fica para quem pediu.' },
          { text: 'É rapidinho, juro, só um minutinho do seu tempo.', next: 'dor', score: 1, feedback: 'Implorar tempo não dá motivo para ficar. Diga o assunto.' },
        ],
      },
      abre: {
        them: 'Trinta segundos, hein. Manda.',
        options: [
          { text: 'Barbearias me contam que perdem horário com cliente que marca e não vem. Acontece aí também?', next: 'dor', score: 2, feedback: 'Você descreveu a dor com as palavras dele e perguntou em vez de afirmar.' },
          { text: 'Eu vendo um aplicativo de agendamento. O senhor quer conhecer?', next: 'nao', score: 0, feedback: 'Pergunta de sim ou não sobre o produto: o "não" sai de graça.' },
          { text: 'O senhor está satisfeito com a sua agenda?', next: 'dor', score: 1, feedback: 'Vaga demais. Pergunte por um fato: furos, horários vazios, remarcações.' },
        ],
      },
      nao: {
        them: 'Não quero, não. Já uso o meu caderninho.',
        options: [
          { text: 'Faz sentido, caderno não trava. Só por curiosidade: quantos faltaram sem avisar na semana passada?', next: 'dor', score: 2, feedback: 'Concordou antes de perguntar, e trocou a discussão sobre o caderno por um número dele.' },
          { text: 'Mas caderninho é coisa do passado, Seu Nivaldo.', next: 'tchau', score: 0, feedback: 'Criticar o jeito dele é criticar ele. Fim de conversa.' },
          { text: 'Entendo. Posso mandar um material?', next: 'tchau', score: 1, feedback: 'Educado, mas o material vai para o fundo do celular. Sem pergunta, não há conversa.' },
        ],
      },
      dor: {
        them: 'Acontece, sim. Sábado mesmo foram três.',
        options: [
          { text: 'Três num sábado… Se fosse todo sábado, quanto isso tira do senhor no mês?', next: 'conta', score: 2, feedback: 'Ele calcula o tamanho do problema. O número dele convence mais do que o seu.' },
          { text: 'Pois o meu sistema resolve isso! Ele tem lembrete, relatório, cadastro, fidelidade…', next: 'preco', score: 0, feedback: 'Pulou para a lista de funções antes de ele sentir o custo.' },
          { text: 'Nossa, que chato. E o senhor faz o quê quando isso acontece?', next: 'conta', score: 1, feedback: 'Boa curiosidade. Faltou chegar ao custo, que é o que justifica pagar.' },
        ],
      },
      conta: {
        them: 'Ah… três cortes de quarenta, quatro sábados… quase quinhentos reais. Nunca tinha feito essa conta.',
        options: [
          { text: 'Posso mandar lembrete automático para os clientes de sábado. Quer testar quatro sábados e comparar os furos? Se não cair, não paga.', next: 'fecha', score: 2, feedback: 'Teste pequeno, medida clara e o risco do seu lado. É fácil dizer sim.' },
          { text: 'Então o senhor está perdendo seis mil por ano, precisa assinar hoje!', next: 'preco', score: 0, feedback: 'Pressa inventada em cima do número dele soa como armadilha.' },
          { text: 'Posso passar aí um dia para mostrar o sistema com calma?', next: 'fecha', score: 1, feedback: 'Próximo passo válido, mas sem dia marcado ele se perde na semana.' },
        ],
      },
      preco: {
        them: 'Tá, mas quanto custa esse negócio?',
        options: [
          { text: 'Sessenta por mês, menos que dois cortes. E os quatro primeiros sábados são teste: se os furos não caírem, não paga.', next: 'fecha', score: 2, feedback: 'Preço dito sem rodeio, comparado ao que ele ganha, com o risco revertido.' },
          { text: 'Depende do plano. Só consigo dizer numa apresentação de uma hora.', next: 'tchau', score: 0, feedback: 'Esconder preço de quem perguntou parece que é caro demais para falar.' },
          { text: 'Sessenta, mas para o senhor eu faço por trinta!', next: 'fecha', score: 1, feedback: 'Desconto antes de qualquer objeção ensina que o preço era de mentira.' },
        ],
      },
      fecha: {
        them: 'Testar eu testo. Como faz?',
        end: true,
      },
      tchau: {
        them: 'Vou ter que desligar, tá? Boa sorte aí.',
        end: true,
      },
    },
  },
  {
    id: 'marmita',
    title: 'Almoço no escritório',
    scene: 'Você vende marmitas por assinatura para pequenas empresas. A Priscila cuida do administrativo de um escritório de contabilidade com 14 pessoas, e é época de fechamento.',
    persona: { name: 'Priscila', face: '🗂️' },
    start: 'alo',
    nodes: {
      alo: {
        them: 'Contabilidade, Priscila falando.',
        options: [
          { text: 'Priscila, meu nome é Caio, faço almoço para escritórios aqui do bairro. Peguei você no meio de alguma coisa?', next: 'ocupada', score: 2, feedback: 'Nome, o que faz e uma pergunta que respeita o momento. Ela já entende se interessa.' },
          { text: 'Oi! Você almoça bem, Priscila?', next: 'estranho', score: 0, feedback: 'Pergunta íntima de um desconhecido. Parece trote ou pegadinha de vendedor.' },
          { text: 'Bom dia, gostaria de falar com o responsável pelas compras.', next: 'ocupada', score: 1, feedback: 'Correto, mas frio: pode ser ela mesma, e você soa como telemarketing.' },
        ],
      },
      estranho: {
        them: 'Como assim? Quem está falando?',
        options: [
          { text: 'Desculpa, comecei torto. Sou o Caio, faço marmita para escritórios da região. Em fechamento, como a equipe almoça aí?', next: 'rotina', score: 2, feedback: 'Assumir o tropeço desarma. Logo depois, uma pergunta sobre um momento real dela.' },
          { text: 'É uma pesquisa rápida sobre alimentação.', next: 'tchau', score: 0, feedback: 'Disfarçar venda de pesquisa queima a confiança quando a verdade aparece.' },
          { text: 'Sou de uma empresa de refeições, posso mandar o cardápio?', next: 'cardapio', score: 1, feedback: 'Claro, mas cardápio enviado sem conversa costuma morrer sem resposta.' },
        ],
      },
      ocupada: {
        them: 'Estou em fechamento, bem corrido. Fala rápido.',
        options: [
          { text: 'Justamente. No fechamento, como o pessoal almoça: saem, pedem cada um o seu?', next: 'rotina', score: 2, feedback: 'Usou o que ela disse como ponte e fez uma pergunta sobre um fato.' },
          { text: 'Ligo outra hora, então. Obrigado!', next: 'tchau', score: 0, feedback: 'Desistiu sem marcar quando. A próxima ligação vai ser fria de novo.' },
          { text: 'Temos doze opções, sucos, sobremesa, plano semanal e mensal…', next: 'cardapio', score: 1, feedback: 'Ela pediu rapidez e ganhou um catálogo.' },
        ],
      },
      rotina: {
        them: 'Cada um pede o seu. Chega em hora diferente, um vai buscar na portaria… uma bagunça.',
        options: [
          { text: 'E essa bagunça pesa para quem? Sobra para você organizar?', next: 'peso', score: 2, feedback: 'Aprofundou até o problema ter dono, e o dono está na linha.' },
          { text: 'Com a gente chega tudo junto às 12h! Fechado?', next: 'cardapio', score: 1, feedback: 'O benefício é bom, mas pedir o fechamento agora é cedo.' },
          { text: 'Que desorganização, hein!', next: 'tchau', score: 0, feedback: 'Julgou o escritório dela. Ninguém compra de quem critica.' },
        ],
      },
      peso: {
        them: 'Sobra tudo para mim. Recolho dinheiro, confiro pedido… perco quase uma hora.',
        options: [
          { text: 'E se segunda que vem chegasse tudo junto, pago num boleto só? Faço uma semana de teste: se atrasar um dia, a semana é por minha conta.', next: 'fecha', score: 2, feedback: 'Data, teste, garantia e a solução da hora que ela perde.' },
          { text: 'Posso mandar o cardápio e os preços por mensagem?', next: 'cardapio', score: 1, feedback: 'Perdeu o embalo. Ela tinha acabado de dizer onde dói.' },
          { text: 'Então compra o plano anual, sai bem mais barato.', next: 'tchau', score: 0, feedback: 'Compromisso enorme com quem nunca provou sua comida.' },
        ],
      },
      cardapio: {
        them: 'Manda aí que depois eu vejo.',
        options: [
          { text: 'Mando agora. Para não virar mais uma mensagem perdida: quinta às 10h eu ligo por cinco minutos, ou prefere sexta?', next: 'fecha', score: 2, feedback: '"Manda que eu vejo" vira compromisso com dia e hora.' },
          { text: 'Combinado, fico no aguardo!', next: 'tchau', score: 0, feedback: 'O aguardo pode durar para sempre. Marque o próximo passo.' },
          { text: 'Mando sim. Qualquer coisa me chama.', next: 'tchau', score: 1, feedback: 'Simpático, mas a iniciativa ficou toda com ela.' },
        ],
      },
      fecha: { them: 'Pode ser. Me manda o que precisa por mensagem que eu aprovo aqui.', end: true },
      tchau: { them: 'Tá bom, preciso voltar pro balancete. Tchau.', end: true },
    },
  },
  {
    id: 'clinica',
    title: 'O ar-condicionado da clínica',
    scene: 'Você faz manutenção preventiva de ar-condicionado. A doutora Helena é dona de uma clínica de fisioterapia e já teve sala parada no verão.',
    persona: { name: 'Dra. Helena', face: '🩺' },
    start: 'alo',
    nodes: {
      alo: {
        them: 'Helena, pode falar.',
        options: [
          { text: 'Doutora Helena, sou o Rui, cuido de ar-condicionado de clínicas. A senhora já precisou remarcar paciente por causa de sala quente?', next: 'sim', score: 2, feedback: 'Vai direto a uma dor específica do ramo dela, em forma de pergunta.' },
          { text: 'Boa tarde, a senhora tem interesse em manutenção de ar?', next: 'naointeressa', score: 1, feedback: 'Claro e honesto, mas "interesse" é fácil de negar.' },
          { text: 'Doutora, é urgente, é sobre o seu ar-condicionado!', next: 'tchau', score: 0, feedback: 'Inventar urgência é mentira. Ela descobre em segundos.' },
        ],
      },
      naointeressa: {
        them: 'Já tenho quem faça, obrigada.',
        options: [
          { text: 'Ótimo que a senhora cuida disso. Ele vem em data marcada ou só quando quebra?', next: 'quebra', score: 2, feedback: 'Elogiou antes e perguntou pela diferença que importa, sem falar mal de ninguém.' },
          { text: 'Mas eu faço mais barato que ele.', next: 'preco', score: 0, feedback: 'Entrou pela briga de preço, onde sempre há alguém mais barato.' },
          { text: 'Sem problema. Posso ser seu plano B, caso ele falhe?', next: 'quebra', score: 1, feedback: 'Porta deixada aberta, ainda que sem motivo para ela atravessar.' },
        ],
      },
      sim: {
        them: 'Já. No último janeiro fiquei dois dias com uma sala parada.',
        options: [
          { text: 'Dois dias: quantos pacientes a senhora precisou remarcar?', next: 'custo', score: 2, feedback: 'Transforma o susto em um número que ela mesma informa.' },
          { text: 'Então nosso plano premium é perfeito, são três visitas e desconto em peças.', next: 'preco', score: 1, feedback: 'A oferta até serve, mas chegou antes de ela medir o prejuízo.' },
          { text: 'Também, com esse calor, né?', next: 'tchau', score: 0, feedback: 'Conversa de elevador. A dor apareceu e você mudou de assunto.' },
        ],
      },
      quebra: {
        them: 'Só quando quebra, na verdade. E em janeiro ele demora.',
        options: [
          { text: 'O que aconteceu da última vez que demorou?', next: 'custo', score: 2, feedback: 'Pergunta aberta sobre um episódio real: ela conta a história que justifica a compra.' },
          { text: 'Comigo não demora nunca.', next: 'preco', score: 1, feedback: 'Promessa absoluta sem prova soa vazia.' },
          { text: 'Esse seu técnico é fraco, hein.', next: 'tchau', score: 0, feedback: 'Atacar quem ela escolheu é atacar a escolha dela.' },
        ],
      },
      custo: {
        them: 'Remarquei onze pacientes e um nem voltou. Foi bem ruim.',
        options: [
          { text: 'Posso passar terça, olhar os aparelhos sem custo e entregar um laudo. Se não houver nada a fazer, eu falo. Terça às 8h serve?', next: 'fecha', score: 2, feedback: 'Passo pequeno, sem risco, honesto e com horário.' },
          { text: 'Imagina perder onze todo mês! Feche o contrato anual agora.', next: 'preco', score: 0, feedback: 'Exagerou o que ela disse e empurrou o maior compromisso.' },
          { text: 'Posso mandar uma proposta completa por e-mail?', next: 'fecha', score: 1, feedback: 'Serve, mas sem ver os aparelhos a proposta é chute.' },
        ],
      },
      preco: {
        them: 'E quanto fica isso?',
        options: [
          { text: 'Depende dos aparelhos. A visita é sem custo e saio de lá com o valor fechado. Quantos aparelhos são e que dia a senhora prefere?', next: 'fecha', score: 2, feedback: 'Não chutou preço, disse quando ele vem e já marcou a visita.' },
          { text: 'É baratinho, pode confiar.', next: 'tchau', score: 0, feedback: '"Pode confiar" costuma ter o efeito contrário.' },
          { text: 'Em média, cento e cinquenta por aparelho a cada visita.', next: 'fecha', score: 1, feedback: 'Transparente, mas solto do prejuízo que ele evita parece só mais um gasto.' },
        ],
      },
      fecha: { them: 'Terça de manhã dá. Venha antes dos primeiros pacientes.', end: true },
      tchau: { them: 'Tenho paciente agora. Passar bem.', end: true },
    },
  },
  {
    id: 'porteiro',
    title: 'Passando pela recepção',
    scene: 'Você quer falar com o Dr. Otávio, dentista, sobre um serviço que confirma consultas. Quem atende é a Jéssica, da recepção, treinada para filtrar ligações.',
    persona: { name: 'Jéssica', face: '☎️' },
    start: 'alo',
    nodes: {
      alo: {
        them: 'Clínica Sorriso, Jéssica, boa tarde.',
        options: [
          { text: 'Boa tarde, Jéssica. Aqui é a Lara, ligo sobre faltas em consultas. Você que acompanha a agenda?', next: 'agenda', score: 2, feedback: 'Tratou a recepção como quem entende do assunto, porque entende. Nada de truque.' },
          { text: 'Me passa para o doutor Otávio, ele está esperando minha ligação.', next: 'mentira', score: 0, feedback: 'Mentira. Quando descobrirem, o nome da sua empresa fica marcado ali.' },
          { text: 'Oi, o doutor está?', next: 'assunto', score: 1, feedback: 'Sem contexto, a recepção só pode filtrar.' },
        ],
      },
      mentira: {
        them: 'Não tem nada anotado aqui. Qual é o seu nome completo e de onde é?',
        options: [
          { text: 'Desculpa, me expressei mal: ele não me espera. Sou a Lara, trabalho com confirmação de consultas. Posso fazer uma pergunta a você?', next: 'agenda', score: 2, feedback: 'Voltar à verdade rápido é o único conserto.' },
          { text: 'Ele sabe, pode passar.', next: 'tchau', score: 0, feedback: 'Dobrar a mentira fecha a porta de vez.' },
          { text: 'Deixa, ligo depois.', next: 'tchau', score: 1, feedback: 'Pelo menos não piorou, mas saiu sem nada.' },
        ],
      },
      assunto: {
        them: 'Ele está atendendo. Qual é o assunto?',
        options: [
          { text: 'Pacientes que faltam sem avisar. Isso costuma cair no seu colo?', next: 'agenda', score: 2, feedback: 'Assunto em uma frase e uma pergunta para quem está na linha.' },
          { text: 'É particular.', next: 'tchau', score: 0, feedback: 'É a resposta que a recepção aprendeu a barrar.' },
          { text: 'É uma proposta comercial imperdível.', next: 'recado', score: 1, feedback: 'Honesto quanto a ser venda, mas "imperdível" não diz nada.' },
        ],
      },
      agenda: {
        them: 'Cai tudo em mim. Passo a manhã ligando para confirmar um por um.',
        options: [
          { text: 'A manhã inteira! Quantas ligações, mais ou menos? E o que você faria com esse tempo?', next: 'aliada', score: 2, feedback: 'Ela ganha alguma coisa com a sua solução. Agora tem motivo para ajudar.' },
          { text: 'Então chama o doutor que eu resolvo isso.', next: 'recado', score: 0, feedback: 'Usou a informação dela e a dispensou na mesma frase.' },
          { text: 'Entendi. E o doutor reclama das faltas?', next: 'aliada', score: 1, feedback: 'Informação útil, mas o problema que ela contou era dela.' },
        ],
      },
      aliada: {
        them: 'Umas quarenta. Se isso fosse automático, eu agradecia.',
        options: [
          { text: 'Então me ajuda: qual o melhor horário para quinze minutos com o doutor, com você junto, já que é você quem usa?', next: 'fecha', score: 2, feedback: 'Pediu a ajuda dela para marcar e a incluiu na decisão.' },
          { text: 'Posso mandar um e-mail para ele?', next: 'recado', score: 1, feedback: 'Funciona às vezes. Ela podia marcar o horário agora.' },
          { text: 'Então diz para ele que ele está perdendo dinheiro.', next: 'recado', score: 0, feedback: 'Ninguém quer levar bronca de recado para o chefe.' },
        ],
      },
      recado: {
        them: 'Posso anotar um recado, mas não garanto.',
        options: [
          { text: 'Anota, por favor: "Lara, faltas sem aviso". E qual dia ele costuma estar mais livre, para eu ligar em vez de esperar?', next: 'fecha', score: 2, feedback: 'Recado curto e você mantém a iniciativa, com o dia certo para voltar.' },
          { text: 'Fala só para ele me ligar, é importante.', next: 'tchau', score: 0, feedback: 'Sem assunto, ninguém retorna.' },
          { text: 'Anota meu número, obrigada.', next: 'tchau', score: 1, feedback: 'Educado, mas agora é esperar sentado.' },
        ],
      },
      fecha: { them: 'Quinta, uma e meia, antes do primeiro paciente. Eu aviso ele.', end: true },
      tchau: { them: 'Certo, obrigada. Boa tarde.', end: true },
    },
  },
  {
    id: 'sumido',
    title: 'O orçamento que sumiu',
    scene: 'Há dez dias você mandou um orçamento de fotos para a loja da Débora. Ela visualizou e nunca respondeu. Hoje você liga.',
    persona: { name: 'Débora', face: '👗' },
    start: 'alo',
    nodes: {
      alo: {
        them: 'Alô?',
        options: [
          { text: 'Débora, é o Ian, das fotos. Imagino que a semana atropelou. Ficou alguma dúvida no orçamento ou ele não fez sentido?', next: 'verdade', score: 2, feedback: 'Sem cobrança, e dá permissão para ela dizer que não gostou.' },
          { text: 'Vi que você visualizou e não respondeu…', next: 'defensiva', score: 0, feedback: 'Soa como bronca. Ela se defende em vez de conversar.' },
          { text: 'Oi! Só passando para saber se está tudo bem!', next: 'defensiva', score: 1, feedback: 'Leve, mas sem assunto. Ela não sabe o que responder.' },
        ],
      },
      defensiva: {
        them: 'Ah… é que estou vendo ainda, sabe.',
        options: [
          { text: 'Claro. O que falta para decidir: preço, prazo ou saber se vai dar resultado?', next: 'verdade', score: 2, feedback: 'Três opções tornam fácil dizer o que trava de verdade.' },
          { text: 'É que a minha agenda está lotando, precisa decidir hoje.', next: 'tchau', score: 0, feedback: 'Pressa que não existe é pressão, e ela sente.' },
          { text: 'Sem problema, te espero.', next: 'tchau', score: 1, feedback: 'Gentil, mas nada mudou em relação a dez dias atrás.' },
        ],
      },
      verdade: {
        them: 'Sinceramente? Achei caro. Nem sei se foto nova vende mais.',
        options: [
          { text: 'Obrigado por dizer. Caro comparado a quê? E o que você espera que as fotos mudem na loja?', next: 'alvo', score: 2, feedback: 'Agradece, entende a comparação e volta ao resultado que ela quer.' },
          { text: 'Meu preço é o justo, tem gente cobrando o dobro.', next: 'tchau', score: 0, feedback: 'Discutiu a opinião dela. Mesmo ganhando o argumento, perde a venda.' },
          { text: 'Faço por 30% menos.', next: 'duvida', score: 1, feedback: 'O desconto não responde à dúvida de se as fotos vendem.' },
        ],
      },
      alvo: {
        them: 'Queria vender mais vestido pela internet. As fotos no cabide não ajudam.',
        options: [
          { text: 'Vamos testar em pequeno: cinco vestidos, fotografados no corpo. Você publica e compara as mensagens com os mesmos cinco no cabide.', next: 'fecha', score: 2, feedback: 'Reduz o risco e cria a prova que ela não tinha.' },
          { text: 'Com as minhas fotos você vai vender o triplo, garanto.', next: 'duvida', score: 0, feedback: 'Promessa que você não controla. Prometa o teste, não o milagre.' },
          { text: 'Posso mandar fotos de outros clientes para você ver.', next: 'duvida', score: 1, feedback: 'Prova ajuda, mas falta um próximo passo.' },
        ],
      },
      duvida: {
        them: 'Hum. E se eu pagar e não mudar nada?',
        options: [
          { text: 'Começamos com cinco peças por um valor menor. Se não vierem mais mensagens em duas semanas, você não paga o restante.', next: 'fecha', score: 2, feedback: 'Pacote menor e garantia ligada a algo que dá para contar.' },
          { text: 'Aí é o algoritmo, não é culpa minha.', next: 'tchau', score: 0, feedback: 'Deixou todo o risco com ela.' },
          { text: 'Nunca aconteceu comigo.', next: 'tchau', score: 1, feedback: 'Pode ser verdade, mas não a protege de ser a primeira.' },
        ],
      },
      fecha: { them: 'Cinco peças eu topo. Quando você pode vir?', end: true },
      tchau: { them: 'Vou pensar e qualquer coisa eu chamo, tá?', end: true },
    },
  },
];
