// Jornadas do mapa. O versículo de cada parada vem do texto do site (ref "livro/cap/vers").
// `trecho`: parte do versículo a mostrar; a página não compila se ela não estiver no texto.
// `via`: pontos [lon, lat] por onde a linha passa entre a parada anterior e esta.
// `incerto`: local discutido entre os estudiosos. `solta`: não há viagem ligando à parada anterior.
export interface Parada { lugar: string; em: [number, number]; quando?: string; texto: string; ref: string; trecho?: string; via?: [number, number][]; incerto?: string; solta?: boolean }
export interface Jornada { id: string; nome: string; quando: string; t: "AT" | "NT"; resumo: string; nota?: string; paradas: Parada[] }

export const JORNADAS: Jornada[] = [
  {
    id: "abraao", nome: "Abraão", quando: "c. 2000 a.C.", t: "AT",
    resumo: "Um homem deixa a sua terra por causa de uma promessa.",
    paradas: [
      { lugar: "Ur dos caldeus", em: [46.103, 30.963], ref: "genesis/11/31", texto: "Uma das grandes cidades da Mesopotâmia. Dali a família de Terá parte rumo a Canaã.", incerto: "A maioria identifica Ur com as ruínas no sul do Iraque. Alguns pensam em uma cidade mais ao norte." },
      { lugar: "Harã", em: [39.03, 36.86], via: [[44.4, 32.5], [42.0, 34.4], [40.2, 35.4]], ref: "genesis/12/1", texto: "A família para no meio do caminho. Depois da morte do pai, Abrão segue, sem saber como é o lugar para onde vai." },
      { lugar: "Siquém", em: [35.28, 32.21], via: [[37.15, 36.2], [36.7, 34.8], [36.3, 33.5]], ref: "genesis/12/7", texto: "A primeira parada em Canaã. Deus promete a terra, e Abrão levanta ali um altar." },
      { lugar: "Egito", em: [31.25, 29.95], via: [[35.22, 31.93], [34.8, 31.24], [33.5, 30.9]], ref: "genesis/12/10", texto: "A fome chega logo depois da promessa. No Egito, Abrão tem medo e mente sobre Sarai. Deus protege os dois mesmo assim." },
      { lugar: "Hebrom", em: [35.1, 31.53], via: [[33.5, 30.9], [34.8, 31.24], [35.22, 31.93]], ref: "genesis/13/18", texto: "De volta, Abrão deixa Ló escolher primeiro e vai morar perto de Hebrom, nos carvalhos de Manre." },
      { lugar: "Moriá", em: [35.235, 31.778], via: [[34.8, 31.24]], ref: "genesis/22/14", texto: "Deus prova Abraão e dá um cordeiro no lugar de Isaque.", incerto: "2 Crônicas 3.1 liga o monte Moriá ao lugar do Templo, em Jerusalém. A posição exata é uma tradição." },
      { lugar: "Hebrom, a caverna", em: [35.1, 31.53], via: [[34.8, 31.24]], ref: "genesis/23/19", texto: "Sara morre, e Abraão compra um campo para sepultá-la. É o primeiro pedaço da terra prometida que passa a ser dele." },
    ],
  },
  {
    id: "exodo", nome: "O Êxodo", quando: "c. 1446 ou 1260 a.C.", t: "AT",
    resumo: "Da escravidão no Egito até a entrada na terra prometida.",
    nota: "O caminho exato do Êxodo é discutido. O mapa mostra a rota tradicional, pelo sul do Sinai.",
    paradas: [
      { lugar: "Ramessés", em: [31.82, 30.8], ref: "exodo/12/37", texto: "Depois da Páscoa, o povo sai do Egito a pé, com crianças e rebanhos." },
      { lugar: "A travessia do mar", em: [32.56, 30.05], via: [[32.1, 30.55]], ref: "exodo/14/21", texto: "Presos entre o mar e o exército do Faraó, eles veem Deus abrir o caminho.", incerto: "Há propostas desde os lagos ao norte de Suez até o golfo de Ácaba." },
      { lugar: "Mara", em: [32.95, 29.35], ref: "exodo/15/23", texto: "Três dias sem água, e a que encontram é amarga. Deus a torna doce.", incerto: "Lugar da tradição, na costa oeste do Sinai." },
      { lugar: "Refidim", em: [33.65, 28.72], via: [[33.15, 29.0]], ref: "exodo/17/6", texto: "Água sai da rocha, e Israel vence Amaleque enquanto Moisés mantém as mãos erguidas.", incerto: "Lugar aproximado." },
      { lugar: "Monte Sinai", em: [33.975, 28.539], ref: "exodo/20/2", texto: "Deus faz aliança com o povo e dá os Dez Mandamentos. A liberdade vem primeiro, a Lei depois.", incerto: "Jebel Musa é o lugar da tradição. Existem outras propostas." },
      { lugar: "Cades-Barneia", em: [34.42, 30.65], via: [[34.45, 29.1], [34.9, 29.6]], ref: "numeros/14/34", texto: "Dez espias têm medo, e o povo se recusa a entrar. São quarenta anos no deserto." },
      { lugar: "Monte Nebo", em: [35.725, 31.768], via: [[34.95, 29.6], [35.9, 30.4], [36.0, 31.2]], ref: "deuteronomio/34/4", texto: "Moisés vê a terra de longe e morre ali. Deus mesmo o sepulta." },
      { lugar: "Jericó", em: [35.444, 31.871], ref: "josue/6/20", trecho: "quando o povo ouviu o som da trombeta, deu o povo grito com grande barulho, e o muro caiu", texto: "Com Josué, o povo atravessa o Jordão, e os muros caem." },
    ],
  },
  {
    id: "davi", nome: "Davi", quando: "c. 1025 a 970 a.C.", t: "AT",
    resumo: "De pastor de ovelhas a rei, passando por anos de fuga.",
    paradas: [
      { lugar: "Belém", em: [35.205, 31.704], ref: "1-samuel/16/13", texto: "Samuel unge o filho mais novo de Jessé. Deus olha o coração, não a aparência." },
      { lugar: "Vale de Elá", em: [34.96, 31.69], ref: "1-samuel/17/45", texto: "O rapaz enfrenta Golias com uma funda e com o nome do SENHOR." },
      { lugar: "En-Gedi", em: [35.39, 31.46], ref: "1-samuel/24/12", texto: "Em uma caverna, Davi pode matar Saul, que o persegue. Ele se recusa." },
      { lugar: "Ziclague", em: [34.87, 31.38], ref: "1-samuel/30/6", trecho: "mas Davi se esforçou no SENHOR seu Deus.", texto: "A cidade é queimada, e os próprios amigos falam em apedrejá-lo. Davi busca força em Deus.", incerto: "Há mais de um sítio proposto para Ziclague." },
      { lugar: "Hebrom", em: [35.1, 31.53], ref: "2-samuel/2/4", trecho: "E vieram os homens de Judá, e ungiram ali a Davi por rei sobre a casa de Judá.", texto: "Depois da morte de Saul, Davi se torna rei de Judá, e mais tarde de todo o Israel." },
      { lugar: "Jerusalém", em: [35.235, 31.778], ref: "2-samuel/7/16", texto: "Davi toma a cidade e quer construir uma casa para Deus. Deus promete a ele uma casa que não acaba." },
    ],
  },
  {
    id: "exilio", nome: "O exílio e a volta", quando: "722 a 445 a.C.", t: "AT",
    resumo: "O povo perde a terra, mas não perde o seu Deus.",
    nota: "Aqui a linha junta a história de muita gente ao longo de quase três séculos, não a viagem de uma só pessoa.",
    paradas: [
      { lugar: "Samaria", em: [35.19, 32.28], quando: "722 a.C.", ref: "2-reis/17/6", trecho: "No ano nove de Oseias tomou o rei da Assíria a Samaria, e transportou a Israel a Assíria", texto: "A Assíria conquista o reino do Norte e leva o povo embora." },
      { lugar: "Nínive, na Assíria", em: [43.15, 36.36], quando: "722 a.C.", via: [[36.3, 33.5], [37.15, 36.2], [39.03, 36.86], [41.2, 37.0]], ref: "jonas/4/11", texto: "A capital do império que levou Israel. Anos antes, Deus tinha mandado Jonas pregar ali, porque também se importava com ela." },
      { lugar: "Jerusalém destruída", em: [35.235, 31.778], quando: "586 a.C.", solta: true, ref: "2-reis/25/9", texto: "A Babilônia queima o Templo e derruba os muros. Parece o fim da promessa." },
      { lugar: "Babilônia", em: [44.42, 32.54], quando: "605 a 539 a.C.", via: [[36.3, 33.5], [37.15, 36.2], [40.2, 35.4], [42.0, 34.4]], ref: "salmos/137/1", texto: "Longe de casa, o povo aprende a orar sem Templo. Daniel e Ezequiel vivem aqui." },
      { lugar: "Jerusalém, o novo Templo", em: [35.235, 31.778], quando: "538 a 516 a.C.", via: [[42.0, 34.4], [40.2, 35.4], [37.15, 36.2], [36.3, 33.5]], ref: "esdras/3/11", trecho: "E todo o povo gritava com grande júbilo, louvando ao SENHOR, por causa da fundação da casa do SENHOR.", texto: "Ciro, da Pérsia, permite a volta. Quando lançam o alicerce, uns gritam de alegria e outros choram." },
      { lugar: "Susã, na Pérsia", em: [48.25, 32.19], quando: "c. 480 a 445 a.C.", solta: true, ref: "ester/4/14", texto: "Nem todos voltaram. No palácio de Susã, Ester arrisca a vida pelo seu povo. Anos depois, Neemias serve ao rei na mesma cidade." },
      { lugar: "Jerusalém, os muros", em: [35.235, 31.778], quando: "445 a.C.", via: [[44.42, 32.54], [42.0, 34.4], [40.2, 35.4], [37.15, 36.2], [36.3, 33.5]], ref: "neemias/6/15", texto: "Neemias viaja de Susã e lidera a reconstrução dos muros." },
    ],
  },
  {
    id: "jesus", nome: "Jesus", quando: "c. 5 a.C. a 30 ou 33 d.C.", t: "NT",
    resumo: "Da manjedoura ao túmulo vazio, em uma terra que se cruza a pé.",
    nota: "É uma seleção de momentos dos quatro Evangelhos, em ordem aproximada. Jesus percorreu estes caminhos muitas vezes.",
    paradas: [
      { lugar: "Belém", em: [35.205, 31.704], ref: "lucas/2/7", texto: "Na cidade de Davi nasce o Rei prometido, sem lugar na hospedaria." },
      { lugar: "Egito", em: [31.3, 30.1], via: [[34.45, 31.5], [32.9, 31.0]], ref: "mateus/2/14", texto: "Herodes quer matar o menino, e a família foge. Jesus começa a vida como refugiado.", incerto: "O texto não diz em que parte do Egito." },
      { lugar: "Nazaré", em: [35.3, 32.7], via: [[32.9, 31.0], [34.45, 31.5], [34.95, 32.3]], ref: "mateus/2/23", texto: "Uma aldeia pequena da Galileia. Jesus cresce e trabalha ali por cerca de trinta anos." },
      { lugar: "Rio Jordão", em: [35.55, 31.84], via: [[35.55, 32.4]], ref: "marcos/1/9", texto: "João batiza Jesus, e a voz do Pai o chama de Filho amado." },
      { lugar: "Caná", em: [35.34, 32.75], via: [[35.55, 32.4]], ref: "joao/2/11", texto: "Em um casamento, o primeiro sinal: água transformada em vinho.", incerto: "Há dois lugares propostos, ambos perto de Nazaré." },
      { lugar: "Sicar, em Samaria", em: [35.29, 32.213], ref: "joao/4/14", texto: "Junto ao poço de Jacó, Jesus oferece água viva a uma samaritana." },
      { lugar: "Cafarnaum", em: [35.575, 32.881], via: [[35.4, 32.7]], ref: "marcos/2/5", texto: "A base do ministério na Galileia. Quatro amigos abrem o telhado para levar um paralítico até Jesus." },
      { lugar: "Mar da Galileia", em: [35.59, 32.81], ref: "marcos/4/39", texto: "No meio da tempestade, Jesus fala, e o mar obedece." },
      { lugar: "Cesareia de Filipe", em: [35.694, 33.246], via: [[35.575, 32.881]], ref: "mateus/16/16", texto: "No extremo norte, a pergunta decisiva: quem vocês dizem que eu sou? Pedro responde." },
      { lugar: "Jericó", em: [35.444, 31.871], via: [[35.6, 32.7], [35.55, 32.4]], ref: "lucas/19/10", texto: "A caminho de Jerusalém, Jesus se hospeda na casa de Zaqueu." },
      { lugar: "Jerusalém", em: [35.235, 31.778], ref: "joao/19/30", texto: "Jesus entra aclamado, é preso, julgado e crucificado fora dos muros." },
      { lugar: "Emaús", em: [34.99, 31.84], ref: "lucas/24/31", texto: "No domingo, dois discípulos tristes caminham com um desconhecido. É Jesus, vivo.", incerto: "Há vários lugares propostos para Emaús." },
      { lugar: "Monte das Oliveiras", em: [35.246, 31.779], ref: "atos/1/9", texto: "Quarenta dias depois, Jesus sobe ao céu e deixa uma missão aos discípulos." },
    ],
  },
  {
    id: "igreja", nome: "A primeira igreja", quando: "c. 30 a 47 d.C.", t: "NT",
    resumo: "De Jerusalém para as nações, muitas vezes empurrada pela perseguição.",
    nota: "A linha segue o avanço da mensagem em Atos 2 a 11. As pessoas mudam de uma parada para outra.",
    paradas: [
      { lugar: "Jerusalém", em: [35.235, 31.778], ref: "atos/2/41", texto: "No Pentecostes, o Espírito Santo vem sobre os discípulos, e nasce a igreja." },
      { lugar: "Samaria", em: [35.19, 32.28], ref: "atos/8/8", texto: "A perseguição espalha os cristãos. Filipe prega aos samaritanos, inimigos antigos dos judeus." },
      { lugar: "Estrada de Gaza", em: [34.72, 31.58], ref: "atos/8/30", texto: "Um funcionário da Etiópia lê Isaías sem entender, e Filipe explica.", incerto: "O ponto do encontro não é conhecido." },
      { lugar: "Damasco", em: [36.306, 33.511], solta: true, ref: "atos/9/4", trecho: "Saulo, Saulo, por que me persegues?", texto: "Perto da cidade, Saulo, o perseguidor, é encontrado por Jesus." },
      { lugar: "Jope", em: [34.752, 32.054], solta: true, ref: "atos/10/15", trecho: "O que Deus purificou, não faças tu como se fosse ordinário.", texto: "Em um terraço, Pedro tem a visão que abre a porta aos gentios." },
      { lugar: "Cesareia", em: [34.892, 32.5], ref: "atos/10/34", texto: "Pedro entra na casa de Cornélio, um centurião romano, e o Espírito vem sobre todos." },
      { lugar: "Antioquia da Síria", em: [36.16, 36.2], via: [[35.2, 33.27], [35.5, 33.9], [35.8, 35.3]], ref: "atos/11/26", texto: "Judeus e gentios na mesma igreja. Aqui os discípulos são chamados de cristãos pela primeira vez." },
    ],
  },
  {
    id: "paulo-1", nome: "Paulo: 1ª viagem", quando: "c. 46 a 48 d.C.", t: "NT",
    resumo: "Paulo e Barnabé levam o evangelho a Chipre e ao interior da atual Turquia.",
    paradas: [
      { lugar: "Antioquia da Síria", em: [36.16, 36.2], ref: "atos/13/2", trecho: "Separai-me a Barnabé e a Saulo, para a obra para a qual eu os tenho chamado.", texto: "Durante a adoração, o Espírito separa Barnabé e Saulo, e a igreja os envia." },
      { lugar: "Salamina, em Chipre", em: [33.9, 35.18], via: [[35.93, 36.12], [35.2, 35.7]], ref: "atos/13/5", texto: "Começam pela terra de Barnabé, nas sinagogas. João Marcos ajuda." },
      { lugar: "Pafos", em: [32.41, 34.76], via: [[33.0, 34.72]], ref: "atos/13/12", texto: "O governador romano Sérgio Paulo quer ouvir a mensagem, e crê." },
      { lugar: "Perge", em: [30.854, 36.961], via: [[32.2, 34.9], [30.9, 36.5]], ref: "atos/13/13", texto: "João Marcos volta para casa. Mais tarde isso separará Paulo e Barnabé por um tempo." },
      { lugar: "Antioquia da Pisídia", em: [31.189, 38.306], ref: "atos/13/47", texto: "Um grande sermão na sinagoga. Rejeitados por muitos, eles se voltam para os gentios." },
      { lugar: "Icônio", em: [32.485, 37.871], ref: "atos/14/1", texto: "Muitos creem, mas a cidade se divide, e eles precisam fugir." },
      { lugar: "Listra", em: [32.453, 37.578], ref: "atos/14/15", trecho: "Também nós somos homens como vós", texto: "O povo quer adorá-los como deuses. Pouco depois, apedreja Paulo.", },
      { lugar: "Derbe", em: [33.36, 37.35], ref: "atos/14/21", texto: "Muitos discípulos. Em vez de voltar pelo caminho curto, eles retornam às cidades onde sofreram." },
      { lugar: "De volta a Antioquia", em: [36.16, 36.2], via: [[32.453, 37.578], [32.485, 37.871], [31.189, 38.306], [30.854, 36.961], [30.7, 36.885], [31.5, 36.0], [34.5, 35.9], [35.93, 36.12]], ref: "atos/14/27", texto: "Eles contam à igreja o que Deus fez." },
    ],
  },
  {
    id: "paulo-2", nome: "Paulo: 2ª viagem", quando: "c. 49 a 52 d.C.", t: "NT",
    resumo: "Uma visão no meio da noite leva o evangelho à Europa.",
    paradas: [
      { lugar: "Antioquia da Síria", em: [36.16, 36.2], ref: "atos/15/40", texto: "Depois da discórdia com Barnabé, Paulo parte com Silas." },
      { lugar: "Listra", em: [32.453, 37.578], via: [[36.1, 36.9], [34.89, 36.92], [34.5, 37.5], [33.36, 37.35]], ref: "atos/16/1", texto: "Na cidade onde foi apedrejado, Paulo encontra Timóteo." },
      { lugar: "Trôade", em: [26.16, 39.75], via: [[31.189, 38.306], [30.2, 39.6], [27.9, 39.7]], ref: "atos/16/9", trecho: "Passa à Macedônia, e ajuda-nos!", texto: "Portas fechadas de um lado e de outro, até a visão de um homem da Macedônia." },
      { lugar: "Filipos", em: [24.287, 41.013], via: [[25.6, 40.45], [24.4, 40.93]], ref: "atos/16/31", texto: "Lídia crê, uma moça é liberta, e um carcereiro é salvo no meio da noite." },
      { lugar: "Tessalônica", em: [22.94, 40.64], ref: "atos/17/3", trecho: "era necessário que o Cristo morresse, e ressuscitasse dos mortos", texto: "Três sábados explicando as Escrituras. Um tumulto obriga Paulo a sair de noite." },
      { lugar: "Bereia", em: [22.2, 40.52], ref: "atos/17/11", trecho: "receberam a palavra com toda boa vontade, examinando a cada dia as escrituras, para ver se estas coisas eram assim.", texto: "Os ouvintes conferem tudo nas Escrituras." },
      { lugar: "Atenas", em: [23.72, 37.97], via: [[22.65, 40.3], [23.55, 39.25], [24.85, 38.2], [24.1, 37.55]], ref: "atos/17/23", trecho: "AO DEUS DESCONHECIDO. Este a quem vós prestais devoção sem conhecer, este é o que eu vos anuncio", texto: "Diante dos filósofos, Paulo fala do Deus que eles não conheciam." },
      { lugar: "Corinto", em: [22.88, 37.906], ref: "atos/18/9", texto: "Um ano e meio de trabalho, fazendo tendas com Áquila e Priscila." },
      { lugar: "Éfeso", em: [27.34, 37.94], via: [[23.1, 37.85], [25.2, 37.75]], ref: "atos/18/21", trecho: "Outra vez, se Deus quiser, voltarei a vós.", texto: "Uma parada curta, com a promessa de voltar." },
      { lugar: "De volta a Antioquia", em: [36.16, 36.2], via: [[26.9, 37.5], [27.8, 36.2], [31.0, 35.0], [34.892, 32.5], [35.235, 31.778], [35.2, 33.27], [35.5, 33.9], [35.8, 35.3]], ref: "atos/18/22", texto: "Paulo passa por Cesareia, cumprimenta a igreja e volta à sua base." },
    ],
  },
  {
    id: "paulo-3", nome: "Paulo: 3ª viagem", quando: "c. 53 a 57 d.C.", t: "NT",
    resumo: "Quase três anos em Éfeso e uma longa despedida.",
    paradas: [
      { lugar: "Antioquia da Síria", em: [36.16, 36.2], ref: "atos/18/23", texto: "Paulo parte de novo, agora para firmar as igrejas que já existem." },
      { lugar: "Éfeso", em: [27.34, 37.94], via: [[36.1, 36.9], [34.89, 36.92], [34.5, 37.5], [32.485, 37.871], [31.189, 38.306], [29.3, 38.2]], ref: "atos/19/20", texto: "Ensino diário, livros de magia queimados e um tumulto por causa da deusa Diana." },
      { lugar: "Filipos, na Macedônia", em: [24.287, 41.013], via: [[26.9, 38.6], [26.16, 39.75], [25.6, 40.45], [24.4, 40.93]], ref: "atos/20/1", texto: "Paulo visita as igrejas da Macedônia, animando os irmãos." },
      { lugar: "Corinto, na Grécia", em: [22.88, 37.906], via: [[22.94, 40.64], [22.2, 40.52], [22.65, 39.4], [23.2, 38.3]], ref: "atos/20/3", texto: "Três meses. Provavelmente aqui ele escreve a carta aos Romanos.", incerto: "Atos diz apenas Grécia. Corinto é a opinião mais comum." },
      { lugar: "Trôade", em: [26.16, 39.75], via: [[23.2, 38.3], [22.65, 39.4], [22.2, 40.52], [22.94, 40.64], [24.287, 41.013], [24.4, 40.93], [25.6, 40.45]], ref: "atos/20/7", trecho: "E no primeiro dia da semana, tendo os discípulos se reunido para partir o pão, Paulo discutia com eles", texto: "Uma reunião até de madrugada, e o jovem Êutico cai da janela." },
      { lugar: "Mileto", em: [27.28, 37.53], via: [[26.0, 39.4], [26.2, 38.7], [26.3, 38.3], [26.7, 37.8]], ref: "atos/20/24", trecho: "para que com alegria eu cumpra minha carreira, e o trabalho que recebi do Senhor Jesus, para dar testemunho do Evangelho da graça de Deus.", texto: "Paulo se despede dos líderes de Éfeso, na praia, com lágrimas." },
      { lugar: "Tiro", em: [35.2, 33.27], via: [[27.0, 37.1], [28.2, 36.5], [29.3, 36.1], [32.0, 34.4]], ref: "atos/21/5", texto: "Famílias inteiras oram de joelhos com ele na praia." },
      { lugar: "Cesareia", em: [34.892, 32.5], ref: "atos/21/13", trecho: "eu estou pronto, não somente para ser atado, mas até mesmo para morrer em Jerusalém, pelo nome do Senhor Jesus.", texto: "Avisado de que será preso, Paulo segue em frente." },
      { lugar: "Jerusalém", em: [35.235, 31.778], ref: "atos/21/17", texto: "Os irmãos o recebem com alegria. Poucos dias depois, ele é preso no Templo." },
    ],
  },
  {
    id: "roma", nome: "Paulo rumo a Roma", quando: "c. 57 a 62 d.C.", t: "NT",
    resumo: "Preso, na tempestade e náufrago. E a mensagem chega à capital do Império.",
    paradas: [
      { lugar: "Jerusalém", em: [35.235, 31.778], ref: "atos/23/11", trecho: "Tem bom ânimo, Paulo!", texto: "Na prisão, o Senhor diz a Paulo que ele também dará testemunho em Roma." },
      { lugar: "Cesareia", em: [34.892, 32.5], ref: "atos/25/11", trecho: "Eu apelo a César.", texto: "Dois anos preso sem culpa provada. Paulo apela ao imperador." },
      { lugar: "Sidom", em: [35.37, 33.56], via: [[34.9, 33.0]], ref: "atos/27/3", trecho: "Júlio, tratando bem a Paulo", texto: "Primeira escala. O centurião deixa Paulo visitar os amigos." },
      { lugar: "Mira", em: [29.985, 36.26], via: [[34.8, 35.0], [34.3, 35.85], [32.0, 35.9]], ref: "atos/27/6", texto: "Troca de navio. Eles embarcam em um que vinha de Alexandria." },
      { lugar: "Bons Portos, em Creta", em: [24.8, 34.93], via: [[28.0, 36.4], [26.5, 35.4], [26.2, 34.9]], ref: "atos/27/10", texto: "O inverno se aproxima. Paulo avisa do perigo, mas não é ouvido." },
      { lugar: "A tempestade", em: [19.5, 35.3], via: [[24.1, 34.75]], ref: "atos/27/25", texto: "Catorze dias à deriva. No meio do medo, Paulo anima a todos.", incerto: "Ponto ilustrativo: o navio estava à deriva." },
      { lugar: "Malta", em: [14.4, 35.95], ref: "atos/28/2", trecho: "E os nativos demonstraram para conosco uma benevolência incomum", texto: "O navio se parte, e todos chegam vivos à praia. O povo da ilha os acolhe." },
      { lugar: "Putéoli", em: [14.12, 40.82], via: [[15.29, 37.06], [15.62, 38.1], [15.3, 38.8]], ref: "atos/28/14", texto: "Depois de Siracusa e Régio, o desembarque na Itália. Irmãos os hospedam por uma semana." },
      { lugar: "Roma", em: [12.48, 41.89], ref: "atos/28/31", texto: "Em prisão domiciliar, Paulo recebe a todos e anuncia Jesus com liberdade." },
    ],
  },
];

/** capítulo ("atos/16") → primeira parada do mapa que passa por ele */
export const NO_MAPA: Record<string, { href: string; lugar: string }> = {};
for (const j of JORNADAS) j.paradas.forEach((p, i) => {
  NO_MAPA[p.ref.split("/").slice(0, 2).join("/")] ??= { href: `/mapa#${j.id}/${i + 1}`, lugar: p.lugar };
});
