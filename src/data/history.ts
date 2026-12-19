// Datas aproximadas e, em alguns casos, debatidas; seguem a cronologia conservadora mais comum.
export type Era = { when: string; title: string; text: string; books: string[]; t: "AT" | "NT" };
export const TIMELINE: Era[] = [
  { when: "No princípio", title: "Criação e queda", text: "Deus cria tudo bom; a humanidade se rebela e o pecado entra no mundo. Já ali surge a promessa de redenção.", books: ["genesis"], t: "AT" },
  { when: "c. 2000 a.C.", title: "Os patriarcas", text: "Deus chama Abraão e promete abençoar todas as nações por meio de sua descendência: Isaque, Jacó e José.", books: ["genesis", "jo"], t: "AT" },
  { when: "c. 1446 a.C.", title: "Êxodo e Sinai", text: "Israel é libertado do Egito, recebe a Lei no Sinai e peregrina quarenta anos no deserto.", books: ["exodo", "levitico", "numeros", "deuteronomio"], t: "AT" },
  { when: "c. 1406–1050 a.C.", title: "Conquista e juízes", text: "Josué conduz o povo a Canaã. Segue-se um período de ciclos de infidelidade e livramento.", books: ["josue", "juizes", "rute"], t: "AT" },
  { when: "c. 1050–931 a.C.", title: "Reino unido", text: "Saul, Davi e Salomão. Deus promete a Davi um trono eterno; o templo é construído em Jerusalém.", books: ["1-samuel", "2-samuel", "1-cronicas", "salmos", "proverbios", "eclesiastes", "cantares"], t: "AT" },
  { when: "931–586 a.C.", title: "Reino dividido e profetas", text: "O reino se divide em Israel e Judá. Profetas chamam ao arrependimento; Israel cai em 722 a.C.", books: ["1-reis", "2-reis", "2-cronicas", "isaias", "oseias", "amos", "jonas", "miqueias", "joel"], t: "AT" },
  { when: "586–538 a.C.", title: "Exílio na Babilônia", text: "Jerusalém e o templo são destruídos. No exílio, Deus promete uma nova aliança e um coração novo.", books: ["jeremias", "lamentacoes", "ezequiel", "daniel", "obadias", "habacuque", "sofonias", "naum"], t: "AT" },
  { when: "538–430 a.C.", title: "Retorno e reconstrução", text: "Sob a Pérsia, os judeus voltam, reconstroem o templo e os muros e renovam a aliança.", books: ["esdras", "neemias", "ester", "ageu", "zacarias", "malaquias"], t: "AT" },
  { when: "c. 430–5 a.C.", title: "Período intertestamentário", text: "Cerca de quatrocentos anos sem novos profetas, sob persas, gregos e romanos. O povo aguarda o Messias.", books: [], t: "AT" },
  { when: "c. 5 a.C.–30 d.C.", title: "Vida de Jesus", text: "O Verbo se faz carne: nascimento, ministério, morte na cruz e ressurreição ao terceiro dia.", books: ["mateus", "marcos", "lucas", "joao"], t: "NT" },
  { when: "c. 30–62 d.C.", title: "A igreja se espalha", text: "O Espírito é derramado no Pentecostes; o evangelho vai de Jerusalém até Roma.", books: ["atos", "tiago", "galatas", "1-tessalonicenses", "2-tessalonicenses", "1-corintios", "2-corintios", "romanos"], t: "NT" },
  { when: "c. 60–70 d.C.", title: "Cartas da prisão e finais", text: "Paulo escreve da prisão; Pedro e Paulo são martirizados. Em 70 d.C. o templo é destruído.", books: ["efesios", "filipenses", "colossenses", "filemom", "1-timoteo", "tito", "2-timoteo", "1-pedro", "2-pedro", "hebreus", "judas"], t: "NT" },
  { when: "c. 85–95 d.C.", title: "Escritos de João", text: "O apóstolo João escreve seu evangelho, suas cartas e, exilado em Patmos, o Apocalipse.", books: ["1-joao", "2-joao", "3-joao", "apocalipse"], t: "NT" },
];

export const STORY = [
  { n: "1", title: "Criação", ref: "Gn 1–2", text: "Deus cria um mundo bom e coloca o ser humano, feito à sua imagem, para viver em comunhão com Ele." },
  { n: "2", title: "Queda", ref: "Gn 3", text: "A humanidade desconfia de Deus e se rebela. O pecado traz morte, culpa e separação — mas já vem a promessa de um vencedor." },
  { n: "3", title: "Promessa", ref: "Gn 12", text: "Deus escolhe Abraão e promete abençoar todas as famílias da terra por meio de sua descendência." },
  { n: "4", title: "Redenção e Lei", ref: "Êx 12–20", text: "Deus liberta Israel do Egito pelo sangue do cordeiro e, no Sinai, dá a Lei e a sua presença." },
  { n: "5", title: "Reino", ref: "2Sm 7", text: "Deus promete a Davi um descendente cujo trono durará para sempre." },
  { n: "6", title: "Exílio e esperança", ref: "Jr 31; Ez 36", text: "A infidelidade leva ao exílio, mas os profetas anunciam uma nova aliança, um coração novo e o Messias." },
  { n: "7", title: "Cristo", ref: "Evangelhos", text: "Jesus cumpre as promessas: vive sem pecado, morre em nosso lugar e ressuscita, vencendo a morte." },
  { n: "8", title: "Igreja", ref: "Atos–Judas", text: "Pelo Espírito, a igreja leva o evangelho a todas as nações, vivendo como povo da nova aliança." },
  { n: "9", title: "Consumação", ref: "Ap 21–22", text: "Cristo voltará; Deus fará novos céus e nova terra e habitará com o seu povo para sempre." },
];
