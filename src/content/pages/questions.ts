import type { GrammarPage } from "../types";

export const pages: GrammarPage[] = [
  {
    id: "questions-yesno",
    slug: "yes-no",
    category: "questions",
    titleUk: "Загальні питання",
    titlePt: "Perguntas totais",
    titleEn: "Yes/no questions",
    summary: "Інтонація, питальні слова та порядок слів; окремі відмінності PT-PT.",
    aliases: ["загальні питання", "sim não"],
    related: ["question-word-order", "questions-br-pt", "inversion", "biased-polar-questions", "question-tags"],
    intro:
      "Питання так/ні в португальській часто має той самий порядок, що й розповідь, плюс питальна інтонація і `?` на письмі: `Você vem?` / `Vens?`\n\nІнверсія на кшталт `Vem o João?` засвідчена в PT-PT та в певних письмових/стилістичних контекстах; розподіл залежить від типу конструкції й різновиду. Окремий еквівалент українського «чи» для звичайного питання так/ні не є обов'язковим; конструкція `é que` широко вживається в питальних моделях і може організовувати фокус: `Onde é que tu estás?`",
    formulas: [
      { pattern: "S + V ?", br: "Você vem?", ptEu: "Vens? / Vem o João?" },
    ],
    examples: [
      { pt: "Estás bem?", uk: "Ти в порядку?", variety: "PT" },
      { pt: "Você está bem?", uk: "Ти в порядку?", variety: "BR" },
      { pt: "Chegou o correio?", uk: "Пошта вже прийшла?" },
      { pt: "Não queres café?", uk: "Не хочеш кави?" },
    ],
    uses: [
      {
        title: "Полярне питання з очікуваною відповіддю",
        body: "Полярне питання може бути орієнтоване на позитивну або негативну відповідь: мовець сигналізує очікування, здивування чи сумнів. У PT-BR негативне питання на кшталт Você não vem amanhã? може бути biased polar question. Проте сама частка não не доводить, що мовець має фіксоване очікування: важливі контекст, просодія та попередній дискурс.",
        examples: [
          { pt: "Você não vem amanhã?", uk: "Ти завтра не прийдеш?", variety: "BR", note: "Може бути орієнтованим на очікувану відповідь; інтерпретація залежить від контексту." },
          { pt: "Ainda não acabaste?", uk: "Ти ще не закінчив/закінчила?", variety: "PT", note: "Може передавати очікування, що дія вже мала завершитися; це не окрема граматична форма питання." },
          { pt: "Já acabaste?", uk: "Ти вже закінчив/закінчила?", note: "Нейтральна перевірка факту можлива без виразного очікування щодо відповіді." }
        ]
      },
      {
        title: "Не плутайте з питальним хвостиком",
        body: "Biased polar question не обов'язково має окремий хвостик. У конструкціях на кшталт não é? або pois não? є додатковий маркер підтвердження; звичайне негативне полярне питання може виражати очікування без нього."
      }
    ],
    mistakes: [
      {
        wrong: "Estás bem? Чи ти добре?",
        right: "Estás bem?",
        why: "Не калькуйте українське «чи» окремим словом у кожне загальне питання.",
      },
    ],
    sources: [
      { label: "Mary A. Kato, Ana Maria Martins & Jairo Nunes — The Syntax of Portuguese, Chapter 7: Affirmation, Negation, and yes/no Questions and Answers", url: "https://www.cambridge.org/core/books/abs/syntax-of-portuguese/affirmation-negation-and-yesno-questions-and-answers/61259157C530EA23AD2B4869C1A8A044" }
    ],

  },
  {

  {
    id: "biased-polar-questions",
    slug: "biased-polar-questions",
    category: "syntax",
    titleUk: "Полярні питання з очікуваною відповіддю",
    titlePt: "Perguntas polares orientadas",
    titleEn: "Biased polar questions",
    summary: "Як контекст, заперечення та просодія сигналізують очікування мовця щодо відповіді так/ні.",
    aliases: ["питання з очікуваною відповіддю", "biased polar questions", "perguntas polares orientadas"],
    related: ["questions-yesno", "question-negation", "question-tags", "emphatic-affirmation", "minimal-answers"],
    status: "draft",
    origin: "handwritten",
    depth: "high",
    ukrainianContrast: "high",
    intro: "Полярне питання може бути нейтральним запитом про істинність пропозиції або сигналізувати, що мовець очікує певну відповідь, дивується чи перевіряє попереднє припущення. Таке очікування називають bias; воно не є окремою морфологічною формою питання і не виводиться механічно лише з наявності não. Важливі контекст, інтонація, попередній дискурс і тип мовленнєвої дії.",
    definition: "Biased polar question — полярне питання, інтерпретація якого орієнтована на один із можливих полюсів відповіді через контекст, просодію або граматичне оформлення, зокрема заперечення.",
    uses: [
      {
        title: "Негативне питання з очікуванням",
        body: "Негативна полярна форма може орієнтувати питання на очікувану відповідь, але конкретний полюс та сила очікування залежать від контексту. Не тлумачте кожне питання з não як недовіру або як вимогу відповісти «ні».",
        examples: [
          { pt: "Você não vem amanhã?", uk: "Ти завтра не прийдеш?", variety: "BR", note: "Негативна полярна форма може бути орієнтованою на очікувану відповідь." },
          { pt: "Ainda não acabaste?", uk: "Ти ще не закінчив/закінчила?", variety: "PT", note: "Контекст може підказувати очікування, що дія вже мала завершитися." }
        ]
      },
      {
        title: "Нейтральне питання проти орієнтованого",
        body: "Порівнюйте питання з урахуванням попереднього дискурсу. Одна й та сама граматична форма може бути нейтральною перевіркою факту в одному контексті й виражати здивування або очікування в іншому.",
        examples: [
          { pt: "Você vem amanhã?", uk: "Ти завтра прийдеш?", variety: "BR", note: "Може бути нейтральним запитом." },
          { pt: "Você não vem amanhã?", uk: "Ти завтра не прийдеш?", variety: "BR", note: "Може сигналізувати попереднє очікування; контекст визначає його напрям." }
        ]
      },
      {
        title: "Не плутайте з питальними хвостиками",
        body: "Хвостики на кшталт não é? або pois não? додають окремий компонент підтвердження. Biased polar question може не мати хвостика: очікування виражається загальною конструкцією та контекстом."
      }
    ],
    examples: [
      { pt: "Você não vem amanhã?", uk: "Ти завтра не прийдеш?", variety: "BR" },
      { pt: "Ainda não acabaste?", uk: "Ти ще не закінчив/закінчила?", variety: "PT" },
      { pt: "Você vem amanhã?", uk: "Ти завтра прийдеш?", variety: "BR" }
    ],
    mistakes: [
      { wrong: "вважати кожне негативне питання biased polar question з фіксованою очікуваною відповіддю", right: "перевіряти контекст, просодію та попередню репліку", why: "Наявність não сама по собі не визначає прагматичний bias." },
      { wrong: "ототожнювати biased polar question із question tag", right: "відрізняти орієнтоване полярне питання від доданого хвостика підтвердження", why: "Питальне очікування може бути закодоване без окремого тегового компонента." },
      { wrong: "вважати bias окремою формою дієслова чи питання", right: "аналізувати його як прагматичну інтерпретацію конструкції", why: "Той самий синтаксичний шаблон допускає різні інтерпретації залежно від дискурсу." }
    ],
    ukrainian: "Українське «Ти ж завтра не прийдеш?» часто саме по собі сигналізує очікування або припущення. Португальською цю функцію не можна перекладати механічним додаванням частки: потрібно враховувати полярність, інтонацію та ситуацію.",
    regional: "Приклади PT-BR і PT-PT ілюструють спільну можливість орієнтованих полярних питань, а не жорстку відмінність між різновидами. Частотність і природність конкретних форм залежать від регіону, регістру та мовленнєвої дії.",
    brPt: "Негативні полярні питання з орієнтацією на відповідь описані для PT-BR; зіставлення з PT-PT потребує врахування просодії й конкретної конструкції. Не перетворюйте приклад Você não vem amanhã? на універсальне правило для всіх ситуацій.",
    sources: [
      { label: "Mary A. Kato, Ana Maria Martins & Jairo Nunes — The Syntax of Portuguese, Chapter 7: Affirmation, Negation, and yes/no Questions and Answers", url: "https://www.cambridge.org/core/books/abs/syntax-of-portuguese/affirmation-negation-and-yesno-questions-and-answers/61259157C530EA23AD2B4869C1A8A044" }
    ]
  },
    id: "wh-questions",
    slug: "wh",
    category: "questions",
    titleUk: "Спеціальні питання",
    titlePt: "Perguntas parciais",
    titleEn: "Wh-questions",
    summary: "o que, quem, onde, quando, como, por que.",
    aliases: ["спеціальні питання", "o que", "quem"],
    related: ["interrogative-pronouns", "porque-forms", "question-word-order"],
    intro:
      "Питальне слово часто стоїть на початку: `O que queres?`, `Onde moras?`, `Quando chegas?`, `Como está?`, `Quanto custa?`. Але порядок слів може залежати від структури питання, різновиду мови та інформаційного фокусу, тому початкову позицію не слід перетворювати на абсолютне правило.\n\n`Que` вживається, зокрема, як визначник перед іменником: `Que horas são?`; `o que` — поширена займенникова модель, коли запитується про річ/ситуацію без названого іменника. `Quem` — про особу. Після прийменника: `Com quem falas?`, `De que se trata?`",
    examples: [
      { pt: "O que aconteceu?", uk: "Що сталося?" },
      { pt: "Quem é aquela pessoa?", uk: "Хто та людина?" },
      { pt: "A que horas começa?", uk: "О котрій починається?" },
      { pt: "Por que você não veio?", uk: "Чому ти не прийшов/прийшла?", variety: "BR" },
      { pt: "Porque é que não vieste?", uk: "Чому ти не прийшов/прийшла?", variety: "PT" },
    ],
    mistakes: [
      {
        wrong: "Que tu queres?",
        right: "O que tu queres? / Que queres? / Que queres tu?", 
        why: "Для самостійного «що?» нейтральною моделлю є `o que`; `que` також можливе в інших синтаксичних позиціях, зокрема в `Que queres?`. Не переносіть одну модель на всі різновиди та конструкції.",
      },
    ],

  },
  {
    id: "question-word-order",
    slug: "word-order",
    category: "questions",
    titleUk: "Порядок слів у питанні",
    titlePt: "Ordem na interrogação",
    titleEn: "Question word order",
    summary: "З інверсією і без.",
    aliases: ["порядок слів питання"],
    related: ["questions-yesno", "questions-br-pt", "clefts"],
    intro:
      "Порядок слів у спеціальних питаннях залежить від структури питання, різновиду, регіону й регістру. `Onde você mora?` і `Onde moras?` — звичайні моделі; постпозиція підмета (`Onde mora o João?`) теж можлива, особливо коли підмет є новою інформацією. Не зводьте це до механічного правила «PT-PT інвертує, PT-BR не інвертує».\n\nДовгий підмет часто лишається перед дієсловом, якщо постпозиція зробила б речення важчим; інформаційна структура важливіша за просту формулу інверсії.",
    examples: [
      { pt: "Onde é que tu moras?", uk: "Де ти живеш?", note: "`é que` — поширена питальна конструкція в обох різновидах; її дистрибуція залежить від типу питання, регістру й регіону." },
      { pt: "O que o teu irmão disse?", uk: "Що сказав твій брат?" },
    ],
    mistakes: [
      {
        wrong: "обов'язкова інверсія як в англійській",
        right: "інтонація + питальне слово вже роблять питання",
        why: "Do/does-інверсія не переноситься. Португальська не потребує допоміжного дієслова для формування питання, хоча порядок слів може змінюватися з інших синтаксичних та інформаційних причин.",
      },
    ],

  },
  {
    id: "questions-br-pt",
    slug: "br-pt",
    category: "questions",
    titleUk: "Питання: PT-BR vs PT-PT",
    titlePt: "Interrogação BR/PT",
    titleEn: "Questions BR vs PT",
    summary: "Você vai? vs Vai o João?",
    aliases: ["питання бразилія португалія"],
    related: ["questions-yesno", "pt-br-pt-pt", "prep-em", "prep-a"],
    intro:
      "У розмовному PT-BR питання так/ні дуже часто зберігає розповідний порядок: `Você vai no cinema?` У PT-PT частіша інверсія або голе дієслово 2-ї особи: `Vais ao cinema?`\n\nКаркас `é que` (`Onde é que tu estás?`) поширений в обох різновидах; його не слід подавати як обов'язковий нейтральний шаблон для всіх питань.",
    examples: [
      { pt: "Você já comeu?", uk: "Ти вже їв/їла?", variety: "BR" },
      { pt: "Já comeste?", uk: "Ти вже їв/їла?", variety: "PT" },
    ],
    brPt: "Препозиція `a` vs `em` у напрямку (ao cinema / no cinema) часто йде в пакеті з цими питальними схемами. Див. прийменники.",

  },
  {
    id: "porque-forms",
    slug: "porque",
    category: "questions",
    titleUk: "porque / por que / porquê / por quê",
    titlePt: "porque e variantes",
    titleEn: "porque forms",
    summary: "Чотири написання причини й питання.",
    aliases: ["porque", "por que", "porquê"],
    related: ["wh-questions", "prep-por", "causal-clauses"],
    intro:
      "У PT-BR нормативний орфографічний опис розрізняє чотири написання. У PT-PT у звичайних питальних реченнях уживається `porque` як питальний прислівник: `Porque vieste?`, `Porque é que vieste?`. `Por que` теж можливе, коли `por` є прийменником перед `que` у моделях на кшталт `por que motivo`, `por que razão`. `Porquê` може бути іменником «причина» (`o porquê`) або питальним прислівником у відповідних позиціях; у PT-PT форма `porquê` може стояти й у кінці питання (`Porquê?`). У PT-BR для питального «чому?» типове окреме написання `por que`, а в кінці `por quê`.\n\nПрактично:\n- причина: `porque`\n- питання «чому?»: PT-BR `por que` (у середині) / `por quê` (в кінці); PT-PT `porque` / `porque é que`; окреме `por que` зберігається в моделях `por que motivo`, `por que razão`\n- іменник: `o porquê`",
    tables: [
      {
        headers: ["Функція", "PT-BR (шкільна норма)", "PT-PT (типово)"],
        rows: [
          ["Причина «бо»", "porque", "porque"],
          ["Питання «чому»", "por que ... ?", "porque / porque é que"],
          ["Питання в кінці", "por quê?", "porquê? / por que motivo?"],
          ["Іменник", "o porquê", "o porquê"],
        ],
      },
    ],
    examples: [
      { pt: "Fiquei em casa porque chovia.", uk: "Я лишився/лишилася вдома, бо йшов дощ." },
      { pt: "Por que você ficou em casa?", uk: "Чому ти лишився/лишилася вдома?", variety: "BR" },
      { pt: "Porque é que ficaste em casa?", uk: "Чому ти лишився/лишилася вдома?", variety: "PT" },
      { pt: "Não entendi o porquê.", uk: "Я не зрозумів/зрозуміла причини." },
    ],
    mistakes: [
      {
        wrong: "писати porquê замість porque в причині",
        right: "Fiquei porque chovia.",
        why: "`Porquê` з циркумфлексом — іменник або ізольоване питання, не сполучник причини.",
      },
    ],

  },
];
