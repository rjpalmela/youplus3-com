export const site = {
  lang: 'Língua',
  title: 'You+3: jogos grátis no browser para jogar com amigos',
  desc: 'Jogos multijogador grátis e sem publicidade que abrem no browser: karts, estratégia, tabuleiro e cartas. Envia um link a até três amigos, e a IA ocupa os lugares vazios.',
  h2: 'Jogos grátis no browser para ti e até três amigos',
  intro: 'Escolhe um jogo, envia o link aos teus amigos e joguem. Não há nada para instalar, não há publicidade e não é preciso criar conta. Se faltar alguém, a IA ocupa o lugar vazio, por isso dois ou três também fazem um jogo completo.',
  more: 'Como se joga',
  play: 'Jogar',
  back: 'Todos os jogos',
  how: 'Como funciona',
  faq: 'Perguntas',
  others: 'Mais jogos para quatro',
  q: [
    ['Como jogo com os meus amigos?', 'Abre um jogo, escolhe jogar com amigos e envia-lhes o link que aparece. Cada um abre-o no seu browser, e podem jogar até quatro pessoas.'],
    ['Posso jogar sozinho?', 'Sim. A IA ocupa todos os outros lugares.'],
    ['É preciso criar conta ou instalar alguma coisa?', 'Não. Os jogos abrem no browser. No Bairro Kart podes entrar com o teu email, se quiseres editar as tuas pistas em vários dispositivos.'],
    ['Pago alguma coisa, ou há publicidade?', 'Não. Todos os jogos são grátis e não têm publicidade.'],
    ['Pedem dados pessoais?', 'Não. Podes jogar sem nos dizeres quem és, e os jogos não usam cookies. A língua, o nickname e o som ficam no teu browser, onde todos os jogos os partilham. Há uma exceção opcional: no Bairro Kart podes entrar com o teu email, só para editares as tuas pistas em vários dispositivos. O Bairro Kart também conta visitas e corridas em totais diários anónimos, que podes desligar nas Definições. Os detalhes de todos os jogos estão em Termos e privacidade, no fundo desta página.'],
  ],
};

export const games = {
  kart: {
    genre: 'Corridas',
    title: 'Bairro Kart: jogo de karts grátis em ruas reais, com as tuas pistas',
    desc: 'Desenha uma pista no mapa do teu bairro e corre de kart nas tuas ruas com até três amigos. Grátis e sem publicidade, no browser.',
    h1: 'Corridas de karts nas ruas que conheces',
    short: 'Desenha uma pista no mapa do teu bairro e corre nela com amigos.',
    lead: 'O Bairro Kart transforma ruas reais em pistas de karts. Começa no Rossio, em Lisboa, e depois procura a tua rua no mapa e cria uma pista à volta dela.',
    parts: [
      ['Cria uma pista na tua rua', 'Procura uma rua e vai tocando ao longo das estradas até fechares a volta, entre 400 m e 5 km. Marca os locais importantes, como o teu café ou o parque. O jogo constrói a pista, com os edifícios, em poucos minutos.'],
      ['Deixa-a parecida com a realidade', 'Circula na pista e toca em qualquer edifício para mudares as cores, os pisos, as janelas, as varandas ou a placa.'],
      ['Corre', 'São quatro karts por corrida. Derrapa nas curvas para ganhares impulso e apanha pastéis de nata para acelerares. O teu piloto é uma sardinha, um galo, um pombo ou um manjerico.'],
      ['Traz amigos', 'Abre uma sala e envia o link a até três amigos. A IA conduz os karts vazios.'],
    ],
    q: [
      ['Posso correr em qualquer cidade?', 'As pistas são feitas a partir do OpenStreetMap, por isso podes procurar a tua rua em qualquer ponto do mapa. O detalhe dos edifícios depende do que lá estiver registado.'],
      ['Quem vê a minha pista?', 'Só tu, até partilhares o link ou a pores na lista pública.'],
      ['Funciona no telemóvel?', 'Sim. Deita o telemóvel para correr. No computador joga-se com o teclado.'],
    ],
  },
  nullfront: {
    genre: 'Estratégia em tempo real',
    title: 'Nullfront: jogo de estratégia em tempo real (RTS) grátis no browser',
    desc: 'Um RTS clássico de construir bases que corre no browser. Quatro exércitos de máquinas, para um a quatro jogadores, contra a IA ou amigos. Grátis, sem publicidade e sem instalar.',
    h1: 'Um jogo de estratégia em tempo real que corre no browser',
    short: 'Constrói uma base, recolhe Nullite e comanda um exército de máquinas.',
    lead: 'Estamos em 2030. Um material novo, o Nullite, tornou as ogivas nucleares inúteis, e a guerra voltou, travada por máquinas. Constrói uma base num porto gelado, recolhe Nullite e destrói todos os Núcleos de Comando inimigos.',
    parts: [
      ['Quatro exércitos diferentes', 'O Meridian Accord tem poucas máquinas, mas espertas, que se reparam umas às outras. O Boreal Directorate traz blindagem pesada e foguetes. A Atlantic Federation é cara e tem o maior alcance. O Yangtze Concord é barato, rápido e mais forte em grupo.'],
      ['O sinal decide batalhas', 'Fora do teu sinal, as unidades disparam mais devagar e as ordens chegam tarde. Empurra a linha para a frente com torres e drones, ou bloqueia o sinal do inimigo.'],
      ['Sozinho ou com amigos', 'Lutam entre dois e quatro exércitos, todos contra todos. Joga contra a IA em três níveis ou envia um link a até três amigos.'],
    ],
    q: [
      ['Há um tutorial?', 'Sim. O jogo acompanha-te na primeira batalha, e Como se joga explica o resto.'],
      ['O que preciso para jogar?', 'Um computador com rato e um browser recente. Não está otimizado para telemóvel.'],
      ['E se alguém perder a ligação?', 'Pode voltar à batalha no ecrã inicial ou com o mesmo link. Uma batalha contra a IA também espera por ti se fechares a página.'],
    ],
  },
  blockrush: {
    genre: 'Jogo de tabuleiro',
    title: 'Blockrush: jogo de tabuleiro online grátis em que todos jogam ao mesmo tempo',
    desc: 'Compra ruas, constrói casas e negoceia com amigos num jogo de tabuleiro online sem esperar pela vez. Para um a quatro jogadores, grátis e sem publicidade, no browser.',
    h1: 'O jogo de tabuleiro de propriedades em que ninguém espera pela vez',
    short: 'Compra, constrói e negoceia num tabuleiro 3D. Todos lançam os dados ao mesmo tempo.',
    lead: 'No Blockrush, todos lançam os dados, andam e pagam ao mesmo tempo. Compras ruas, constróis casas, recebes rendas e fazes negócios, sem esperar que três pessoas joguem antes de ti.',
    parts: [
      ['Todos ao mesmo tempo', 'Em cada ronda, os quatro jogadores lançam e acertam contas em conjunto. Se dois quiserem a mesma rua, decide-se em leilão cego. Preferem jogar à vez? Escolham o modo Clássico.'],
      ['Negócios contra o relógio', 'Entre lançamentos há tempo para trocar ruas e dinheiro, construir e hipotecar. A uma proposta pode responder-se com uma contraproposta.'],
      ['As tuas ruas e a tua moeda', 'Amigos em países diferentes partilham o mesmo tabuleiro, mas cada um vê as ruas, a moeda e a língua do seu. O jogo fala seis línguas.'],
      ['Uma mesa para quatro', 'Abre uma mesa e envia o convite a até três amigos. A IA ocupa as cadeiras vazias.'],
    ],
    q: [
      ['É parecido com o Monopólio?', 'Em parte. Também se compram ruas, constroem casas e recebem rendas, mas aqui todos lançam os dados e jogam ao mesmo tempo. O Blockrush é um jogo independente. Monopólio (Monopoly) é uma marca da Hasbro, que não tem ligação ao Blockrush.'],
      ['Quanto tempo dura um jogo?', 'Escolhes o número de rondas antes de começar, ou jogas até só restar um.'],
      ['Funciona no telemóvel?', 'Sim. Deita-o quando o jogo começar.'],
      ['E se alguém tiver de sair?', 'Podes sair a qualquer momento. A IA joga por ti, e podes voltar.'],
    ],
  },
  speedyeights: {
    genre: 'Jogo de cartas',
    title: 'Speedy Eights: jogo de cartas online grátis em que todos jogam ao mesmo tempo',
    desc: 'Um jogo de cartas da família do Crazy Eights sem esperar pela vez: os quatro jogadores escolhem a carta ao mesmo tempo. Grátis e sem publicidade, no browser.',
    h1: 'O jogo de cartas em que os quatro jogam ao mesmo tempo',
    short: 'Acerta na cor ou no símbolo e fica sem cartas. Todos escolhem a carta ao mesmo tempo.',
    lead: 'O Speedy Eights é da família do Crazy Eights, mas ninguém espera pela vez. Os quatro jogadores escolhem uma carta, as cartas viram-se em conjunto e uma delas passa a ser a carta a acompanhar na ronda seguinte.',
    parts: [
      ['Escolham em conjunto', 'Tens 15 segundos para escolher uma carta com a cor ou o símbolo da que está na mesa. Se não tiveres nenhuma, vais buscar uma, que é logo jogada se servir.'],
      ['Segue a bandeira', 'Uma bandeira mostra de quem é a carta que fica no topo para a ronda seguinte. Saltar e Inverter mudam-lhe o caminho, e com um 8 ou um +4 escolhes a cor.'],
      ['Cuidado com os +2 e os +4', 'Somam-se e caem no jogador seguinte que não tenha jogado nenhum. Quando ficares só com uma carta, diz “Última carta!” a tempo, ou vais buscar duas.'],
      ['Uma mesa para quatro', 'Abre uma mesa e envia o convite a até três amigos. A IA ocupa os lugares vazios.'],
    ],
    q: [
      ['É parecido com o UNO?', 'Sim, são ambos da família do Crazy Eights (oitos malucos): acerta-se na cor ou no símbolo, e há cartas de Saltar, Inverter, +2 e +4. A diferença é que todos escolhem a carta ao mesmo tempo. O Speedy Eights é um jogo independente. UNO é uma marca da Mattel, que não tem ligação a este jogo.'],
      ['Também se pode jogar por turnos?', 'Sim. Escolhe o modo Clássico na mesa e joga um de cada vez.'],
      ['Quanto tempo dura um jogo?', 'Escolhes 1, 3, 5 ou 10 mãos antes de começar. Se o primeiro lugar ficar empatado, joga-se mais uma.'],
      ['Funciona no telemóvel?', 'Sim. Deita-o quando o jogo começar.'],
      ['E se alguém perder a ligação?', 'O jogo continua com esse lugar em piloto automático, e a pessoa pode voltar a ocupá-lo.'],
    ],
  },
  cards: {
    genre: 'Jogo de cartas',
    title: 'Last Trick: joga à Sueca, Copas e King online, grátis, até 4 jogadores',
    desc: 'Joga à Sueca, à Copas e ao King online com até três amigos, com as regras de sempre. A IA ocupa os lugares vazios. Grátis e sem publicidade, no browser.',
    h1: 'Sueca, Copas e King à mesma mesa',
    short: 'Os três clássicos de cartas para quatro, com as regras de sempre.',
    lead: 'No Last Trick, sentas-te uma vez e jogas à Sueca, à Copas ou ao King. São três jogos de vazas para quatro, com as regras que se jogam em casa, e podem mudar de jogo sem ninguém sair da mesa.',
    parts: [
      ['Sueca', 'Dois contra dois, com 40 cartas e trunfo. Ganha a mão a equipa que fizer mais de 60 dos 120 pontos, e a partida a primeira a chegar aos 4 jogos.'],
      ['Copas', 'Foge das copas e, acima de tudo, da dama de espadas, que vale 13. Ou fica com todas e dá 26 pontos a cada um dos outros. Escolhem 1, 4 ou 10 séries.'],
      ['King', 'Dez mãos, à portuguesa: seis em que perdes pontos por casas, copas, homens, damas, rei de copas e duas últimas, e depois quatro leilões, para positivos ou negativos.'],
      ['Uma mesa para quatro', 'Abre uma mesa e envia o convite a até três amigos. Dois amigos ficam frente a frente, por isso na Sueca são parceiros. A IA ocupa os lugares vazios.'],
    ],
    q: [
      ['Preciso de saber as regras?', 'Não. Cada jogo tem uma página Como se joga, e a mesa só te deixa jogar cartas permitidas. Na Sueca não há renúncias.'],
      ['Posso jogar à Sueca sozinho?', 'Sim. A IA faz de teu parceiro e de adversários.'],
      ['Funciona no telemóvel?', 'Sim. Deita-o quando o jogo começar.'],
      ['E se alguém perder a ligação?', 'O jogo continua com esse lugar em piloto automático, e a pessoa pode voltar a ocupá-lo.'],
    ],
  },
};

export const terms = {
  title: 'Termos e privacidade · You+3',
  h1: 'Termos e privacidade',
  desc: 'Os termos de utilização e a política de privacidade do youplus3.com e de todos os seus jogos, numa só página.',
  date: 'Última atualização: 31 de dezembro de 2026',
  lead: 'Uma só página para o youplus3.com e todos os seus jogos. O que é diferente num jogo está na parte com o nome dele.',
  who: 'Quem gere o site e os jogos',
  none: 'Os contactos serão acrescentados aqui em breve.',
  contact: 'Contacto',
  parts: [
    ['terms', 'Termos de utilização', `<h3>O que é isto</h3><p>O You+3 é um conjunto de jogos gratuitos: Bairro Kart, Nullfront, Blockrush, Speedy Eights e Last Trick (Sueca, Copas e King). É um projeto pessoal, não o produto de uma empresa, e não tem ligação aos fabricantes de nenhum outro jogo de tabuleiro ou de cartas. Ao jogares, aceitas estes termos. Se não concordares, não uses os jogos.</p>
<h3>O dinheiro e os pontos são a fingir</h3><p>O que ganhas, compras ou vendes existe só nos jogos. Não tem valor, não se troca por nada e ninguém te vai pedir que pagues.</p>
<h3>Pedimos-te que não</h3><ul><li>uses um nickname que insulte, ameace ou identifique alguém, nem te faças passar por outra pessoa;</li><li>tentes estragar um jogo, entrar nos jogos de outros ou sobrecarregar os servidores;</li><li>alteres um jogo para ganhares vantagem sobre quem não concordou com isso;</li><li>uses os links dos jogos para incomodar alguém.</li></ul>
<h3>O que podemos fazer</h3><p>Podemos fechar jogos e mesas que não respeitem estas regras, limitar quantos estão abertos, bloquear usos que prejudiquem, e mudar ou encerrar qualquer dos jogos.</p>
<h3>Sem garantias</h3><p>Os jogos são oferecidos tal como estão. Não podemos prometer que funcionem sempre. Um jogo a decorrer pode perder-se se o servidor reiniciar, por exemplo quando sai uma versão nova. Nada disto te retira direitos que a lei te dá.</p>
<h3>Lei</h3><p>Aplica-se a lei portuguesa. Se vives noutro país da União Europeia, manténs também a proteção do consumidor desse país.</p>`],
    ['privacy', 'Privacidade', `<h3>Em resumo</h3><p>Sem anúncios, sem cookies, sem venda de dados. Podes jogar a todos os jogos sem conta e sem nos dizeres quem és. Só o Bairro Kart tem uma entrada opcional por email, e só o Bairro Kart conta quanto é utilizado, em totais que não identificam ninguém.</p>
<h3>O que fica guardado em todos os jogos</h3><ul><li><b>No teu dispositivo, em comum para todos os jogos:</b> a língua, o nickname, se escolheres um, e o volume da música e dos efeitos. O teu browser guarda-os para o youplus3.com e para cada jogo que abres, para só escolheres uma vez. Não nos são enviados, exceto o nickname quando jogas com outras pessoas.</li><li><b>No teu dispositivo, em cada jogo:</b> as definições próprias desse jogo e chaves aleatórias que te devolvem o teu lugar ou as tuas pistas. Salvo o que cada jogo diga mais abaixo, tudo isto fica até limpares os dados do browser.</li></ul>
<h3>Serviço de que todos os jogos dependem</h3><p>A <b>Railway</b> aloja os servidores, nos Países Baixos. Guarda registos técnicos das visitas, que incluem endereços de internet (IP). A Railway tem sede nos Estados Unidos, por isso alguns dados também podem ser tratados lá, nos termos que oferece para dados da União Europeia. O Bairro Kart e o Nullfront usam ainda outros serviços, indicados mais abaixo.</p>
<h3>Porque podemos usar estes dados</h3><p>Para te darmos o que pedes: um jogo, sozinho ou com outras pessoas. E porque temos um interesse legítimo em manter os jogos seguros, a funcionar e sem abusos e, no Bairro Kart, em saber quanto é utilizado.</p>
<h3>Os teus direitos</h3><ul><li><b>Para apagar o que está no teu dispositivo:</b> limpa os dados do youplus3.com e do site do jogo no teu browser.</li><li>Podes pedir-nos uma cópia dos teus dados, pedir que os corrijamos ou apaguemos, opor-te ao seu uso ou fazer qualquer pergunta. Fora do Bairro Kart não há contas, por isso normalmente não temos nada que possamos ligar a ti.</li><li>Se não ficares satisfeito com a resposta, podes apresentar queixa à <a href="https://www.cnpd.pt" rel="noopener">CNPD</a>, a autoridade portuguesa de proteção de dados, ou à do teu país.</li></ul>
<h3>Crianças</h3><p>Se tens menos de 13 anos, pede autorização à tua mãe, ao teu pai ou a quem cuida de ti antes de jogares com outras pessoas, de entrares com um email ou de criares pistas, e não uses o teu nome verdadeiro.</p>
<h3>Alterações</h3><p>Se mudar alguma coisa importante, atualizamos esta página e a data.</p>`],
    ['kart', 'Bairro Kart', `<h3>As tuas pistas</h3><p>O que crias continua a ser teu. Autorizas-nos a guardá-lo, a construir a pista 3D a partir dele e a mostrá-lo às pessoas com quem o partilhares, ou a toda a gente se o puseres na lista pública. Essa autorização acaba quando apagares a pista.</p><p>Pedimos-te que não uses nomes ou placas que insultem, ameacem ou identifiquem uma pessoa, ou que revelem onde mora outra pessoa. Não envies fotos que não tens direito de usar, ou que mostrem pessoas de perto.</p><p>Podemos esconder ou apagar pistas que não respeitem estas regras, e limitar quanto cada jogador pode criar. Uma pista pública ou partilhada fica escondida quando várias pessoas a denunciam. Não podemos prometer que as tuas pistas nunca se percam.</p>
<h3>Ruas reais, ruas desenhadas</h3><p>As ruas e os edifícios vêm de um mapa público e do que os jogadores acrescentam. Podem estar errados ou desatualizados. Nunca uses o jogo para te orientares ou para decidires como conduzir. Os nomes de lojas e locais servem só para reconheceres a rua: não significam que essas empresas apoiem o jogo.</p>
<h3>O que fica guardado, e durante quanto tempo</h3><ul><li><b>No teu dispositivo:</b> uma chave aleatória que diz ao jogo quais são as tuas pistas, e as tuas definições, melhores tempos, rascunhos por acabar e a corrida que deixaste a meio.</li><li><b>As tuas pistas:</b> o percurso, os locais que marcas, os seus nomes e aspeto. Guardamo-los até apagares a pista.</li><li><b>Se entrares com o teu email:</b> uma versão cifrada do email para te reconhecer, uma pista como r•••@mail.com, o teu nickname e os dispositivos onde entraste. Um dispositivo perde a sessão ao fim de um ano sem uso. Não guardamos o endereço completo.</li><li><b>Códigos de entrada:</b> são válidos durante 10 minutos. Para evitar abusos, guardamos uma versão cifrada do email e do endereço IP durante cerca de um dia.</li><li><b>Fotos de edifícios:</b> são reduzidas no teu dispositivo, o que também retira a localização guardada no ficheiro. Apagamo-las quando a pista fica construída, normalmente no espaço de um dia.</li><li><b>Limites contra abusos:</b> quando constróis uma pista, uma versão cifrada do teu endereço IP durante cerca de um dia. Quando denuncias uma pista, até essa pista ser apagada.</li><li><b>Corridas com amigos:</b> o teu nickname e a posição do kart passam pelo servidor e não ficam guardados. Se a ligação cair, o servidor guarda o teu lugar durante 90 segundos, e uma chave aleatória no teu browser devolve-to.</li><li><b>Totais de utilização:</b> quantas pessoas jogaram em cada dia, quantas corridas começaram e acabaram, em que pistas públicas e em que tipo de dispositivo. O teu browser lembra-se de quando jogaste pela última vez e de quantos dias e corridas tiveste este mês, e só nos diz “mais um”. Essa mensagem não leva nome, email nem chave de jogador, e guardamos apenas os totais de cada dia, durante dois anos. Podes desligar isto em Definições, Contar as minhas visitas. Já vem desligado se o teu browser pedir para não ser seguido.</li></ul>
<h3>Quem pode ver as tuas pistas</h3><p>Só quem tiver o link, a não ser que ponhas a pista na lista pública. Essas pessoas veem o percurso e os nomes que dás aos locais. Os locais marcados como Casa aparecem aos outros só como uma estrela, mas o próprio percurso pode dar a entender onde moras: não o comeces à tua porta se isso te preocupa.</p>
<h3>Outros serviços</h3><ul><li><b>Resend</b> envia o email com o código de entrada e, por isso, recebe o teu endereço.</li><li><b>OpenStreetMap</b> fornece o mapa. No editor de pistas, o teu browser carrega as imagens do mapa diretamente dos servidores deles, que assim veem o teu endereço IP. As pesquisas que escreves passam pelo nosso servidor, sem o teu endereço.</li><li><b>Google Gemini</b> lê fotos de edifícios, neste momento só para a pessoa que gere o jogo. Antes disso, o nosso servidor tapa a cinzento pessoas e veículos. As fotos de todos os outros são lidas no nosso próprio servidor, só para obter as cores.</li></ul><p>A Resend e a Google também têm sede nos Estados Unidos, por isso alguns dados podem ser tratados lá, nos termos que oferecem para dados da União Europeia.</p>
<h3>Para ver, corrigir ou apagar</h3><ul><li>Podes ver e corrigir os teus dados no próprio jogo.</li><li><b>Uma pista:</b> Pistas, Gerir, Apagar pista.</li><li><b>A tua conta:</b> Definições, A minha conta, Apagar o meu email. As tuas pistas ficam então só nesse dispositivo: apaga-as antes se não as quiseres manter.</li></ul>`],
    ['nullfront', 'Nullfront', `<h3>Uma guerra inventada</h3><p>O jogo passa-se num 2030 inventado. Os exércitos, as máquinas e os acontecimentos são ficção. Alguns exércitos inspiram-se vagamente em zonas reais do mundo, mas não representam nenhum país, governo ou povo, e o jogo não toma partido em nenhum conflito real. Só há máquinas a combater.</p>
<h3>Jogar com amigos mostra o teu endereço IP</h3><p>O teu browser liga-se diretamente aos dos teus amigos, por isso quem está numa batalha pode descobrir o endereço IP dos outros. Esse endereço mostra mais ou menos onde estás e qual é o teu fornecedor de internet. Joga só com pessoas a quem confies essa informação.</p><p>Quando a ligação direta não é possível, as ordens passam pelo nosso servidor, que não as guarda. Não há chat. Os outros veem o teu nickname, se tiveres escolhido um.</p>
<h3>O que fica guardado, e durante quanto tempo</h3><ul><li><b>No teu browser:</b> as tuas definições, como os gráficos e o último exército que escolheste, e as ordens de uma batalha contra a IA que não acabaste, para poderes voltar a ela.</li><li><b>No teu browser, quando jogas com amigos:</b> uma chave aleatória que te deixa voltar ao teu lugar na batalha. O jogo apaga-a quando sais da batalha.</li><li><b>No servidor, quando jogas com amigos:</b> o código da batalha e essas chaves aleatórias, só em memória. O teu nickname segue para os outros jogadores e não fica guardado. O código e as chaves são apagados cerca de dez minutos depois de todos saírem.</li><li><b>As batalhas contra a IA</b> correm inteiramente no teu browser. Não nos é enviado nada sobre elas.</li></ul>
<h3>Outros serviços</h3><p><b>Google e Cloudflare</b> ajudam os browsers a encontrarem-se quando jogas com amigos. Para isso, os servidores deles veem o teu endereço IP. Não são contactados quando jogas contra a IA. Ambas têm sede nos Estados Unidos, por isso alguns dados também podem ser tratados lá.</p>`],
    ['tables', 'Blockrush, Speedy Eights e Last Trick', `<h3>O que fica guardado, e durante quanto tempo</h3><ul><li><b>No teu dispositivo:</b> as dicas que já viste, e uma chave aleatória por cada mesa onde te sentaste, para recuperares o lugar se a ligação cair. No Blockrush, também o teu país. O nickname não tem de ser o teu nome verdadeiro.</li><li><b>Durante o jogo:</b> o teu nickname, jogadas e mensagens rápidas e, no Blockrush, o teu país passam pelo servidor, que os guarda só em memória. A mesa é apagada cerca de 45 minutos depois de sair a última pessoa, ou quando o servidor reinicia. Não guardamos histórico de jogos.</li></ul>
<h3>Quem pode ver</h3><p>As pessoas da tua mesa veem tudo isso. Quem tiver o link da mesa pode sentar-se até o jogo começar, por isso partilha-o só com quem queres jogar.</p>
<h3>O teu país e as ruas reais, no Blockrush</h3><p>O jogo deduz o teu país do fuso horário do dispositivo. Não usamos GPS nem procuramos o teu endereço de internet, e podes mudá-lo. As ruas e as estações servem para reconheceres o teu país. Os preços e os câmbios são inventados, e os nomes não significam que alguma cidade, empresa ou pessoa apoie o jogo.</p>`],
  ],
};
