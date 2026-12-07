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
    id: "alternative-questions",
    slug: "alternative-questions",
    category: "questions",
    titleUk: "Альтернативні питання: вибір між варіантами",
    titlePt: "Interrogativas alternativas",
    titleEn: "Alternative questions",
    summary: "Питання, у якому мовець пропонує дві або більше названих альтернатив і просить вибрати одну з них.",
    aliases: ["альтернативні питання", "interrogativas alternativas", "perguntas alternativas", "disjunctive questions"],
    related: ["questions-yesno", "wh-questions", "question-tags", "coordinating", "question-word-order"],
    status: "draft",
    origin: "handwritten",
    depth: "high",
    ukrainianContrast: "high",
    intro: "Interrogativas alternativas — це альтернативні питання з розділовою координацією (coordenação disjuntiva), у яких слухачеві пропонують дві або більше явно названі альтернативи. Типовий сполучник — `ou`. У звичайному випадку відповідь обирає один із запропонованих варіантів: `Queres queijo ou preferes fruta?`; `A aula é às 10h ou às 11h?`\n\nНе кожне речення з `ou` є питанням: розділова координація трапляється і в розповідних реченнях. Визначайте тип за комунікативною функцією, синтаксисом і контекстом, а не лише за наявністю сполучника.",
    definition: "Альтернативне питання (interrogativa alternativa) — питальна конструкція, у якій розділова координація подає дві або більше можливих відповідей, серед яких адресат має зробити вибір (escolha). Модель `A ou não?` є окремим полярним випадком: друга частина заперечує першу, тому адресат підтверджує або заперечує всю пропозицію (`sim` / `não`), а не обирає між двома предметними чи подієвими варіантами; відповідь має полярний формат `sim ou não`.",
    formation: "Базова схема: [альтернатива A] `ou` [альтернатива B]? Альтернативами можуть бути іменні групи, інші фрази або цілі пропозиції. Сполучник `ou` може з'являтися один раз або повторюватися в корелятивній моделі `ou...ou`; повторення не є обов'язковим. У непрямому альтернативному питанні `se` вводить підрядну питальну частину, а `ou` поєднує варіанти: `Não sei se queres café ou chá.`",
    uses: [
      {
        title: "Вибір між двома чи кількома варіантами",
        body: "Мовець називає набір варіантів і просить слухача вибрати. Альтернативами можуть бути предмети, час, місце, дія або цілі пропозиції; у відповіді називають бажаний варіант.",
        examples: [
          { pt: "Queres queijo ou preferes fruta?", uk: "Хочеш сир чи віддаєш перевагу фруктам?" },
          { pt: "A aula é às 10h ou às 11h?", uk: "Заняття о 10-й чи об 11-й?" },
          { pt: "Preferem viajar de comboio, de autocarro ou de avião?", uk: "Ви волієте подорожувати потягом, автобусом чи літаком?" },
        ],
      },
      {
        title: "Полярна модель «так чи ні»", 
        body: "У конструкції `A ou não?` друга частина заперечує першу. Це не типовий вибір між двома названими альтернативами, а полярне питання з явним варіантом заперечення; очікувана відповідь — `sim` або `não`.",
        examples: [
          { pt: "Prometes-me isso ou não?", uk: "Ти мені це обіцяєш чи ні?" },
          { pt: "Vens connosco ou não?", uk: "Ти йдеш із нами чи ні?" },
        ],
      },
      {
        title: "Непряме альтернативне питання",
        body: "У непрямому питанні (pergunta indireta / interrogativa indireta) se вводить вбудоване питання, а ou з'єднує можливі відповіді. Таке речення не оформлюється як пряме питання лише через те, що містить альтернативи.",
        examples: [
          { pt: "Não sei se queres café ou chá.", uk: "Я не знаю, хочеш ти кави чи чаю." },
          { pt: "Perguntaram-me se a reunião seria hoje ou amanhã.", uk: "Мене запитали, чи нарада буде сьогодні, чи завтра." },
        ],
      },
      {
        title: "Повторене ou...ou",
        body: "Корелятивне `ou...ou` може виразно позначати кожен член вибору. Воно споріднене з розділовою координацією в розповідних реченнях; сам повтор не перетворює будь-яку конструкцію на питання.",
        examples: [
          { pt: "Ou apanhamos o comboio das oito ou esperamos pelo das nove.", uk: "Або сідаємо на потяг о восьмій, або чекаємо на потяг о дев'ятій." },
          { pt: "Ou ficas em casa ou vens connosco.", uk: "Або залишаєшся вдома, або йдеш із нами.", note: "Корелятивне повторення ou...ou в розповідній диз'юнкції." },
        ],
      },
      {
        title: "Не плутати з іншими типами питання",
        body: "Полярне питання (pergunta polar) без названих альтернатив просить підтвердити істинність пропозиції; спеціальне питання запитує про відкриту змінну; питальний хвостик (question tag) шукає підтвердження або реакцію на вже висловлене твердження. Альтернативне питання, навпаки, подає самі варіанти відповіді.",
        examples: [
          { pt: "Vens amanhã?", uk: "Ти прийдеш завтра?", note: "Полярне питання: відповідь sim/não." },
          { pt: "Quando vens?", uk: "Коли ти прийдеш?", note: "Wh-question: відкрита часова інформація." },
          { pt: "Vens amanhã, não vens?", uk: "Ти прийдеш завтра, так?", note: "Питальний хвостик просить підтвердження." },
        ],
      },
      {
        title: "Відмінність від розповідної диз'юнкції",
        body: "Розповідне речення також може містити `ou`, але не обов'язково просить адресата вибрати. Не ототожнюйте синтаксичну диз'юнкцію з ілокутивною силою питання.",
        examples: [
          { pt: "Podes vir de comboio ou de autocarro.", uk: "Ти можеш приїхати потягом або автобусом.", note: "Розповідне повідомлення про можливості, не обов'язково питання." },
          { pt: "Queres vir de comboio ou de autocarro?", uk: "Ти хочеш приїхати потягом чи автобусом?", note: "Альтернативне питання з вибором." },
        ],
      },
    ],
    examples: [
      { pt: "Queres queijo ou preferes fruta?", uk: "Хочеш сир чи віддаєш перевагу фруктам?" },
      { pt: "A aula é às 10h ou às 11h?", uk: "Заняття о 10-й чи об 11-й?" },
      { pt: "Prometes-me isso ou não?", uk: "Ти мені це обіцяєш чи ні?" },
      { pt: "Não sei se queres café ou chá.", uk: "Я не знаю, хочеш ти кави чи чаю." },
    ],
    mistakes: [
      { wrong: "вважати кожне речення з ou альтернативним питанням", right: "перевіряти, чи мовець справді просить вибрати відповідь", why: "Диз'юнкція можлива і в розповідних реченнях." },
      { wrong: "відповідати лише sim/não на Queres queijo ou preferes fruta?", right: "назвати вибраний варіант", why: "Це вибір між явно запропонованими альтернативами, а не нейтральне полярне питання." },
      { wrong: "плутати `Prometes-me isso ou não?` з вибором між двома предметами", right: "розпізнавати полярну модель `A ou não?`", why: "Друга частина заперечує першу, тому відповідь має тип `sim` / `não`." },
    ],
    ukrainian: "Українські «каву чи чай?», «сьогодні чи завтра?» та «підеш чи ні?» передають близькі функції. Проте розрізняйте вибір серед названих варіантів і полярну відповідь так/ні; це впливає на те, якої відповіді очікує мовець.",
    brPt: "Наведені приклади і базова структура не подаються як виняткова риса одного національного різновиду. Не переносіть опис просодії з одного джерела на всі PT-BR та PT-PT контексти.",
    regional: "Основні структурні приклади в джерелах охоплюють передусім європейську португальську. Для точних відмінностей інтонації, частотності та розмовних шаблонів PT-BR, PT-PT і PALOP потрібні окремі корпусні або акустичні дані; тут таких узагальнень не робимо.",
    sources: [
      { label: "Ana Cristina Macário Lopes — Pragmática: uma introdução, section on alternative questions, p. 180", url: "https://ap1.sib.uc.pt/bitstream/10316.2/77373/1/pragmatica.pdf#page=180" },
      { label: "Associação Portuguesa de Linguística — Análise de interrogativas em diferentes domínios", url: "https://apl.pt/wp-content/uploads/2017/09/27_Moniz_Batista_Trancoso_Mata.pdf#page=2" },
      { label: "Ciberdúvidas — «Ou… ou»: conjunções coordenativas correlativas disjuntivas", url: "https://ciberduvidas.iscte-iul.pt/consultorio/perguntas/ou-ou-conjuncoes-coordenativas-correlativas-disjuntivas/38923" },
    ],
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
