import type { GrammarPage } from "../types";
import { ex } from "../helpers";

export const pages: GrammarPage[] = [
  {
    id: "agreement-sv",
    slug: "subject-verb",
    category: "agreement",
    titleUk: "Узгодження підмета з дієсловом",
    titlePt: "Concordância verbal",
    titleEn: "Subject-verb agreement",
    summary: "Кілька підметів, колективи, a gente, haver.",
    aliases: ["узгодження дієслова", "concordância verbal"],
    related: ["se-agreement", "nos-a-gente", "haver", "existential"],
    intro:
      "Дієслово узгоджується з підметом у особі й числі: `os miúdos chegaram`. Кілька однорідних підметів зазвичай дають множину: `O João e a Ana chegaram`.\n\nВинятки, які ламають інтуїцію: екзистенційне `haver` не узгоджується (`havia muitas pessoas`); `a gente` бере 3-тю особу однини; з `se` пасивним дієслово часто узгоджується з іменною групою.",
    examples: [
      { pt: "Tu e eu sabemos disso.", uk: "Ти й я це знаємо." },
      { pt: "A gente vai sair.", uk: "Ми вийдемо.", note: "a gente + 3sg, не vamos." },
      { pt: "Havia três cadeiras.", uk: "Було три стільці." },
      { pt: "Vendem-se casas.", uk: "Продаються будинки.", note: "Пасивне se: множина." },
    ],
    mistakes: [
      {
        wrong: "A gente vamos.",
        right: "A gente vai. / Nós vamos.",
        why: "`A gente` граматично 3sg, навіть коли означає «ми».",
      },
      {
        wrong: "Haviam problemas.",
        right: "Havia problemas.",
        why: "Екзистенційне haver безособове.",
      },
    ],
    ukrainian: "Українське узгодження з «ми з тобою» ближче до множини. Не переносьте це на `a gente`.",

  },
  {
    id: "agreement-na",
    slug: "noun-adjective",
    category: "agreement",
    titleUk: "Узгодження іменника з прикметником",
    titlePt: "Concordância nominal",
    titleEn: "Nominal agreement",
    summary: "Кілька іменників, predicative, particípio.",
    aliases: ["узгодження прикметника"],
    related: ["adjective-agreement", "participle", "noun-gender", "gender-vs-ukrainian", "determiners-agreement", "noun-number", "agreement-sv"],
    intro:
      "Прикметник, артикль, вказівний і присвійний узгоджуються з іменником у роді й числі: `estas casas antigas`.\n\nПри кількох іменниках різного роду узгодження множинного прикметника в багатьох стандартних конструкціях реалізується чоловічим родом: `O rapaz e a rapariga estão cansados.` Для атрибутивних конструкцій можливі додаткові моделі узгодження залежно від позиції прикметника та структури групи.",
    definition:
      "Номінальне узгодження — це відповідність граматичних ознак усередині іменної групи. Відокремлюйте три рівні: рід і число самого іменника; форми детермінативів і прикметників, які узгоджуються з ним; та дієслівне узгодження з цілою іменною групою. Рід переважно є лексичною властивістю іменника, а число має граматичне протиставлення однини й множини.",
    uses: [
      {
        title: "Узгодження всередині іменної групи",
        body: "Артикль, вказівний або присвійний детермінатив і прикметник співвідносяться з родом та числом іменника. Зміна числа іменника зазвичай змінює відповідні залежні форми.",
        examples: [
          ex("o livro novo / a casa nova", "нова книжка / новий будинок"),
          ex("os livros novos / as casas novas", "нові книжки / нові будинки"),
          ex("este livro / estas casas", "ця книжка / ці будинки"),
          ex("meu irmão / minhas irmãs", "мій брат / мої сестри")
        ]
      },
      {
        title: "Детермінативи та прикметники — різні залежні елементи",
        body: "Не зводьте узгодження до прикметника: артиклі, вказівні, присвійні та частина кванторів теж мають форми, які залежать від іменника. Детальні моделі кожного класу залишаються в окремих сторінках.",
        examples: [
          ex("os alunos / as alunas", "студенти / студентки"),
          ex("estes alunos / estas alunas", "ці студенти / ці студентки"),
          ex("muitos alunos / muitas alunas", "багато студентів / багато студенток")
        ]
      },
      {
        title: "Кілька іменників і спільне узгодження",
        body: "Коли одна прикметникова форма стосується кількох іменників, важливі граматичний рід, число, позиція прикметника та синтаксична структура. Чоловічий рід множини часто є стандартним узагальненим варіантом для змішаного роду, але не кожна конструкція допускає механічне правило.",
        examples: [
          ex("O rapaz e a rapariga estão cansados.", "Хлопець і дівчина втомлені."),
          ex("O livro e a revista são novos.", "Книжка й журнал нові.")
        ]
      },
      {
        title: "Займенник відсилає до іменної групи, але не входить до неї",
        body: "Особовий займенник може відновлювати рід і число свого антецедента. Це референційне узгодження поза самою іменною групою, а не ще один детермінатив перед іменником.",
        examples: [
          ex("As casas são antigas. Elas precisam de obras.", "Будинки старі. Вони потребують ремонту."),
          ex("O livro é novo. Ele está na mesa.", "Книжка нова. Вона лежить на столі.")
        ]
      },
      {
        title: "Межа з дієслівним узгодженням",
        body: "У реченні залежні елементи всередині іменної групи узгоджуються з іменником, а особове дієслово — з підметом. Це пов'язані, але різні відношення; винятки на кшталт a gente та екзистенційного haver описані окремо.",
        examples: [
          ex("As casas antigas ficam longe.", "Старі будинки розташовані далеко."),
          ex("A casa antiga fica longe.", "Старий будинок розташований далеко.")
        ]
      }
    ],
    examples: [
      { pt: "Uma questão difícil.", uk: "Складне питання." },
      { pt: "Os livros e as revistas são novos.", uk: "Книжки й журнали нові.", note: "Спільне узгодження в чоловічому роді множини." },
      { pt: "Os livros e as revistas são novas.", uk: "Книжки й журнали нові.", note: "В окремих конструкціях можливе узгодження за ближчим іменником; це не слід подавати як універсальне правило." },
    ],
    mistakes: [
      {
        wrong: "uma problema séria",
        right: "um problema sério",
        why: "`Problema` — чоловічий рід, попри -a. Прикметник іде за родом іменника, не за українським «проблема».",
      },
    ],

  },
  {
    id: "agreement-special",
    slug: "special",
    category: "agreement",
    titleUk: "Особливі випадки узгодження",
    titlePt: "Casos especiais",
    titleEn: "Special agreement",
    summary: "todo, é / são, збірні іменники, смислове узгодження та silepse.",
    aliases: ["особливе узгодження", "são", "é", "silepse", "сілепсис"],
    related: ["agreement-sv", "existential", "dates-time", "indefinites", "syntactic-rhetorical-figures"],
    intro: "É vs são з числівниками: São duas horas (множина), але É uma hora. Колективні іменники на кшталт a maioria, um grupo можуть поєднуватися з одниною за формальним узгодженням, а в певних контекстах — із множиною за смисловим узгодженням; вибір залежить від конструкції та різновиду.\n\nTudo — середній/нейтральний квантор: Tudo bem. Todos узгоджується: Todos os dias.\n\nСилепсис (silepse, смислове узгодження) — це узгодження з інтерпретацією або семантичним центром, а не просто випадкова невідповідність форм. У деяких контекстах воно може бути виразним стилістичним прийомом; не слід переносити його на будь-який іменник чи вважати автоматично нормативним у кожному регістрі.",
    examples: [
      { pt: "São três da tarde.", uk: "Третя година дня." },
      { pt: "A maioria dos alunos chegou tarde.", uk: "Більшість учнів прийшла пізно.", note: "Формальне узгодження з ядром a maioria." },
      { pt: "Gotas de água pesadas e frias.", uk: "Важкі й холодні краплі води.", note: "Звичайне узгодження з ядром gotas." },
      { pt: "Gotas de água pesada e fria.", uk: "Краплі важкої й холодної води.", note: "Силепсис із ближчим вкладеним іменником água; Ciberdúvidas пояснює, що зміщується фокус інтерпретації." },
      { pt: "Fui eu.", uk: "Це був/була я.", note: "Узгодження з 1sg, не з «це»." },
    ],
    mistakes: [
      { wrong: "É duas horas.", right: "São duas horas.", why: "Години в множині вимагають são — окрім uma hora." }
    ],
    sources: [
      { label: "Ciberdúvidas — Sobre concordâncias", url: "https://ciberduvidas.iscte-iul.pt/consultorio/perguntas/sobre-concordancias/30256" },
      { label: "Ciberdúvidas — Uma concordância de silepse", url: "https://ciberduvidas.iscte-iul.pt/consultorio/perguntas/ex-casal-nicole-kidman-e-tom-cruise-contracenam-juntos-ou-contracena-junto/11060" }
    ]

  },
];
