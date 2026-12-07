import type { GrammarPage } from "../types";
import { ex, mistake } from "../helpers";

export const pages: GrammarPage[] = [
  {
    id: "pluricentric",
    slug: "pluricentric",
    category: "regional",
    titleUk: "Португальська як плурицентрична мова",
    titlePt: "Língua pluricêntrica",
    titleEn: "Pluricentric Portuguese",
    summary: "Кілька норм, жодна не «єдина правильна».",
    aliases: ["плурицентрична", "лузофонія"],
    related: ["pt-br-pt-pt", "angola", "mozambique", "other-lusophone", "tu-voce-regional"],
    sources: [{ label: "Augusto Soares da Silva (2024) — Que estandardização para o português: pluricêntrica ou panlusófona?", url: "https://energeia-online.org/article/download/8749/7255" }],
    intro:
      "Португальська має кілька національних і регіональних центрів уживання. PT-BR і PT-PT мають усталені стандартні норми; в африканських країнах португаломовного простору також розвиваються власні різновиди та нормативні практики. Формулювання «плурицентрична» тут позначає наявність кількох центрів норми й уживання, а не просту систему «одна країна — одна граматика». Для цього довідника PT-BR і PT-PT є головними порівнюваними стандартами; Анголу, Мозамбік та інші різновиди подаємо окремо, коли маємо достатню описову основу.\n\nПлурицентричність означає: різниця — це не помилка іншого. `Estou trabalhando` і `Estou a trabalhar` — обидві нормативні в своїх просторах.\n\nДовідник описує спільне ядро, а відмінності маркує, коли вони граматичні, частотні або реєстрові.",
    examples: [
      { pt: "Você está bem?", uk: "Ти / ви в порядку?", variety: "BR" },
      { pt: "Estás bem?", uk: "Ти в порядку?", variety: "PT" },
      { pt: "Há muita gente na praia.", uk: "На пляжі багато людей.", note: "Спільна екзистенційна норма." },
    ],
    mistakes: [
      {
        wrong: "У Бразилії це неправильно, бо в Португалії кажуть інакше.",
        right: "Це норма PT-BR; у PT-PT частіша інша конструкція.",
        why: "Варіантність не ієрархічна. Оцінюйте відповідність варіанту й регістру, а не «столиці мови».",
      },
    ],
    ukrainian:
      "Зручна аналогія — не «одна українська vs суржик», а наявність кількох стандартів (як британська/американська англійська), плюс африканські стандарти на спільній писемній базі.",
    regional:
      "Кабо-Верде, Гвінея-Бісау, Сан-Томе і Тимор-Лешті мають контактні ситуації (креольські мови, тетум). Писемні стандарти й освітні практики в цих країнах історично мають сильний зв'язок із європейською португальською, але сучасне вживання не зводиться до простої копії PT-PT; конкретні риси слід прив'язувати до країни та джерела. Не узагальнюйте «африканську португальську» в одну граматику.",

  },
  {
    id: "pt-br-pt-pt",
    slug: "pt-br-pt-pt",
    category: "regional",
    titleUk: "Бразильська vs європейська",
    titlePt: "PT-BR vs PT-PT",
    titleEn: "Brazilian vs European Portuguese",
    summary: "Граматична карта відмінностей, не словник.",
    aliases: ["бразильська", "європейська", "PT-BR", "PT-PT"],
    related: ["clitics-br-pt", "progressive-br-pt", "tu-voce", "articles-regional", "imperative-regional", "existential", "pluricentric"],
    sources: [
      { label: "Schwenter, Miranda, Pérez & Cataloni (2024) — Reanalyzing Variable Agreement with tu Using an Online Megacorpus of Brazilian Portuguese", url: "https://www.mdpi.com/2226-471X/9/6/197" },
      { label: "Ronan Pereira (2022) — Contrastando o português paulista e o português gaúcho", url: "https://doi.org/10.26334/2183-9077/rapln9ano2022a14" }
    ],
    intro:
      "Відмінності PT-BR і PT-PT охоплюють вимову, лексику, граматику й частотність конструкцій. Серед помітних граматичних зон — звертання (`tu` / `você`), клитики, прогресив (`estar + gerúndio` vs `estar a + inf`), екзистенційні конструкції, артикль із власними іменами й присвійними, імператив.\n\nОбидва варіанти взаємно зрозумілі в більшості граматичних альтернатив. «Неправильно» — це коли форма не відповідає обраному варіанту й регістру, а не коли вона існує в іншому центрі.",
    tables: [
      {
        caption: "Систематичні контрасти",
        headers: ["Явище", "PT-BR (типово)", "PT-PT (типово)"],
        rows: [
          ["Прогресив", "estou falando", "estou a falar"],
          ["Клитик у головному реченні", "me vê (розмовне)", "vê-me"],
          ["2-га особа", "você + 3sg; tu + 3sg або 2sg залежно від регіону", "tu + 2sg (неформально; você теж уживається в окремих контекстах)"],
          ["Екзистенційне", "tem muita gente (усне)", "há muita gente"],
          ["Присвійні", "meu livro (часто без артикля)", "o meu livro"],
          ["Імена", "Maria chegou", "A Maria chegou (часто)"],
        ],
        note: "Це тенденції, не абсолюти. У формальному PT-BR енкліза жива; у Португалії você теж існує.",
      },
    ],
    examples: [
      { pt: "Te ligo depois.", uk: "Пізніше зателефоную.", variety: "BR", register: "colloquial" },
      { pt: "Ligo-te depois.", uk: "Пізніше зателефоную.", variety: "PT" },
      { pt: "Estou trabalhando.", uk: "Я працюю (зараз).", variety: "BR" },
      { pt: "Estou a trabalhar.", uk: "Я працюю (зараз).", variety: "PT" },
    ],
    mistakes: [
      {
        wrong: "мішати te vê й vê-te в одному формальному тексті без системи",
        right: "обрати варіант і тримати клитики, прогресив і звертання узгодженими",
        why: "Змішування можливе в житті, але в довіднику й у писемному тексті краще тримати одну норму.",
      },
    ],
    ukrainian:
      "Не вчіть «бразильську як єдину португальську» лише тому, що її більше в інтернеті, і навпаки. Якщо плануєте жити в одному регіоні — орієнтуйте рецепцію на нього, але читайте обидві норми.",

  },
  {
    id: "angola",
    slug: "angola",
    category: "regional",
    titleUk: "Португальська Анголи",
    titlePt: "Português de Angola",
    titleEn: "Angolan Portuguese",
    summary: "Релевантні граматичні риси.",
    aliases: ["ангола", "AO"],
    related: ["mozambique", "pluricentric", "tu-voce", "pt-br-pt-pt", "tu-voce-regional"],
    sources: [
      { label: "Liliana Inverno (2018) — Angolan Portuguese: Its historical development and current sociolinguistic setting", url: "https://doi.org/10.1075/ihll.20.06inv" },
      { label: "Márcio Undolo (2015) — Caracterização da norma do português em Angola", url: "http://hdl.handle.net/10174/20820" }
    ],
    intro:
      "Писемна ангольська португальська історично сильно орієнтувалася на європейську писемну норму. Це не означає, що кожна конкретна конструкція (`клитики`, `estar a`, `há`) однаково характерна для всіх жанрів і мовців. Усне мовлення має власні частотності та варіативність, а контакт із мовами банту є одним із чинників мовної ситуації.\n\nНе зводьте ангольську португальську до «PT-PT в Африці» чи до «помилок». Це окремий національний різновид португальської з власною усною варіативністю та історично сильною орієнтацією писемної норми на європейську традицію.",
    examples: [
      { pt: "Estou a trabalhar no Huambo.", uk: "Я працюю в Уамбо.", variety: "AO", note: "Ілюстративний приклад; конструкція `estar a + infinitivo` не є унікальною для Анголи." },
      { pt: "Há muita gente no musseque.", uk: "У мусеку багато людей." },
    ],
    mistakes: [
      {
        wrong: "вважати ангольські усні риси «зламаною португальською»",
        right: "розрізняти писемну норму й усну варіативність",
        why: "Контактні риси — частина соціолінгвістичної реальності, не список помилок для виправлення «на європейське».",
      },
    ],
    regional:
      "У школі й адміністрації історично важливу роль відігравав європейський писемний стандарт; водночас національна варіативність португальської розвивається й описується окремо. Контакт із місцевими мовами та медіа впливає на лексику, фонетику й граматичні частотності; конкретні риси треба подавати лише за окремими описами.",

  },
  {
    id: "mozambique",
    slug: "mozambique",
    category: "regional",
    titleUk: "Португальська Мозамбіку",
    titlePt: "Português de Moçambique",
    titleEn: "Mozambican Portuguese",
    summary: "Релевантні граматичні риси.",
    aliases: ["мозамбік", "MZ"],
    related: ["angola", "pluricentric", "pt-br-pt-pt"],
    sources: [
      { label: "Feliciano Chimbutane (2018) — Portuguese and African languages in Mozambique: A sociolinguistic approach", url: "https://doi.org/10.1075/ihll.20.05chi" },
      { label: "Alexandre António Timbane (2017) — A variação linguística do português moçambicano", url: "https://doi.org/10.31492/2184-2043.rilp2017.32/pp.19-38" },
      { label: "Perpétua Gonçalves (2026) — Mozambique, The Oxford Handbook of the Portuguese Language", url: "https://doi.org/10.1093/9780191954481.003.0021" }
    ],
    intro:
      "Історично писемна норма Мозамбіку була сильно зорієнтована на європейський стандарт. Усне мовлення має власну варіативність; у ньому можуть відрізнятися частотності узгодження, артиклів і прийменникових моделей. Контакт із мовами банту важливий для соціолінгвістичного опису, але конкретну граматичну рису не слід автоматично пояснювати самим фактом контакту.\n\nДля довідника важливо: мозамбіцькі тексти ЗМІ читаються як європейська португальська; живе мовлення може мати інші частотності в об'єктних займенниках, узгодженні та інших конструкціях; конкретні відмінності треба прив'язувати до жанру, регіону й описового джерела.",
    examples: [
      { pt: "Estou a estudar em Maputo.", uk: "Я навчаюся в Мапуту.", variety: "MZ", note: "Ілюстративний приклад; сама конструкція estar a + infinitivo не є специфічною рисою Мозамбіку." },
    ],
    mistakes: [
      {
        wrong: "одна «африканська граматика» для Анголи й Мозамбіку",
        right: "описувати спільне (писемна близькість до PT-PT) і не вигадувати єдиний усний стандарт",
        why: "Контактні мови різні, історії різні. Спільне — роль португальської як мови школи й держави.",
      },
    ],

  },
  {
    id: "other-lusophone",
    slug: "other-lusophone",
    category: "regional",
    titleUk: "Інші лузофонні різновиди",
    titlePt: "Outras variedades",
    titleEn: "Other Lusophone varieties",
    summary: "Кабо-Верде, Гвінея-Бісау, Сан-Томе, Тимор-Лешті.",
    aliases: ["кабо-верде", "тимор", "гвінея"],
    related: ["pluricentric", "angola", "pt-br-pt-pt"],
    intro:
      "У Кабо-Верде, Гвінеї-Бісау й Сан-Томе португальська співіснує з креольськими мовами. У Тиморі-Лешті — з тетумом. Шкільна й офіційна португальська історично орієнтувалася на європейський стандарт, але для частини цих просторів уже обговорюється/формується національна нормативна варіативність.\n\nДля граматичного довідника це означає: не будуємо окрему повну граматику кожного простору; згадуємо явище, лише якщо воно системно впливає на португальське речення (артикли, узгодження, клитики) і засвідчене в описі.",
    examples: [
      { pt: "A norma escrita segue, em geral, o português europeu.", uk: "Писемна норма загалом іде за європейською португальською." },
    ],
    mistakes: [
      {
        wrong: "плутати кабовердійську креольську з португальською",
        right: "розрізняти креольську мову й місцеву португальську",
        why: "Креольська — окрема мова. Місцева португальська — інший об'єкт.",
      },
    ],

  },
  {
    id: "tu-voce-regional",
    slug: "tu-voce-regional",
    category: "regional",
    titleUk: "tu / você регіонально",
    titlePt: "tu/você nas regiões",
    titleEn: "Regional tu / você",
    summary: "Бразилія не однорідна; північ Португалії.",
    aliases: ["tu você регіони"],
    related: ["tu-voce", "forms-of-address", "pt-br-pt-pt", "imperative-regional"],
    sources: [
      { label: "Schwenter, Miranda, Pérez & Cataloni (2024) — Reanalyzing Variable Agreement with tu Using an Online Megacorpus of Brazilian Portuguese", url: "https://www.mdpi.com/2226-471X/9/6/197" },
      { label: "Ronan Pereira (2022) — Contrastando o português paulista e o português gaúcho", url: "https://doi.org/10.26334/2183-9077/rapln9ano2022a14" }
    ],
    intro:
      "`Você` + дієслово 3-ї особи є типовою моделлю в багатьох зонах Бразилії, але країна неоднорідна: `tu` домінує, зокрема, у частині південних зон (особливо Ріу-Гранді-ду-Сул), а в окремих північних і північно-східних регіонах (наприклад, Пара, Мараньян і Сеара) співіснує з `você`. У частині бразильських різновидів `tu` поєднується з формою 3-ї особи (`tu vai`); частотність узгодження залежить від регіону, лексеми й граматичної форми.\n\nУ Португалії `tu` широко вживається в неформальному звертанні; `você` теж існує, але його соціальне значення залежить від регіону, покоління, відносин між співрозмовниками й ситуації. Північ зберігає `tu` дуже стійко; `vós` у сучасній португальській має обмежене вживання; окремі регіональні, релігійні та стилістичні контексти зберігають його.\n\nУ португаломовній Африці системи звертання різняться за країною, містом, поколінням і ситуацією; не варто узагальнювати їх до простої опозиції `tu` vs `você`.",
    examples: [
      { pt: "Tu vens hoje?", uk: "Ти сьогодні прийдеш?", variety: "PT" },
      { pt: "Você vem hoje?", uk: "Ти сьогодні прийдеш?", variety: "BR" },
      { pt: "Tu vai hoje?", uk: "Ти сьогодні йдеш?", variety: "BR", register: "colloquial", note: "Узгодження tu + 3sg засвідчене в частині Бразилії; його частотність залежить від регіону й дієслова. У формальному навчальному письмі базові моделі: tu vais або você vai." },
    ],
    mistakes: [
      {
        wrong: "Você és simpático.",
        right: "Você é simpático. / Tu és simpático.",
        why: "У стандартній узгоджувальній моделі `você` керує формою 3-ї особи: `você é`; `és` — форма 2-ї особи з `tu`.",
      },
    ],
    ukrainian:
      "Українське «ти/ви» не лягає на `tu/você/o senhor`. `Você` — не ввічливе «ви» на кшталт українського, особливо в PT-PT.",

  },
  {
    id: "sentence-type-variation-pt-br-pt-pt",
    slug: "sentence-type-variation-pt-br-pt-pt",
    category: "regional",
    titleUk: "Типи речень у PT-BR та PT-PT",
    titlePt: "Variação dos tipos de frase no PT-BR e no PT-PT",
    titleEn: "Sentence-type variation across PT-BR and PT-PT",
    summary: "Варіантність питань, директив та інших типів висловлення.",
    aliases: ["типи речень PT-BR PT-PT", "sentence type variation"],
    related: ["pt-br-pt-pt", "questions-yesno", "imperative-affirmative", "sentence-type-vs-speech-act"],
    intro:
      "PT-BR і PT-PT мають спільні граматичні типи речень, але можуть відрізнятися частотністю та розподілом конструкцій, порядком займенників, формами звертання й просодією. Порівнюйте окремі параметри, а не шукайте одну універсальну відмінність між «бразильським» і «європейським» питанням. В обох різновидах є полярні та питальні слова, прямі й непрямі директиви, а інтонація працює разом із синтаксисом і контекстом.",
    formulas: [
      { label: "Звертання й узгодження", pattern: "tu + 2nd or 3rd person (regional PT-BR) / você + 3rd person", note: "У PT-BR tu може поєднуватися з 2sg або 3sg; розподіл залежить від регіону, лексеми й граматичної форми." },
      { label: "Питання", pattern: "question word + syntax + intonation", note: "Порівнюйте реальні конструкції, не зводьте різницю до одного порядку слів." },
      { label: "Директива", pattern: "imperative morphology + clitic placement", note: "Форма імператива залежить від звертання; позиція клитики має різні типові моделі." }
    ],
    examples: [
      { pt: "Tu vais amanhã?", uk: "Ти йдеш завтра?", variety: "PT" },
      { pt: "Você vai amanhã?", uk: "Ти йдеш завтра?", variety: "BR" },
      { pt: "O que é que fizeste ontem?", uk: "Що ти робив учора?", variety: "PT" },
      { pt: "O que você fez ontem?", uk: "Що ти робив учора?", variety: "BR" },
      { pt: "Diz-me a verdade.", uk: "Скажи мені правду.", variety: "PT" },
      { pt: "Me diga a verdade.", uk: "Скажи мені правду.", variety: "BR", register: "neutral", note: "Você-імператив і прокліза; інші форми звертання мають інші моделі." }
    ],
    tables: [{
      caption: "Параметри порівняння",
      headers: ["Параметр", "PT-PT: приклад", "PT-BR: приклад", "Застереження"],
      rows: [
        ["звертання", "Tu vais amanhã?", "Você vai amanhã?", "Не всі мовці PT-PT використовують tu, а PT-BR має регіональні відмінності."],
        ["питальна конструкція", "O que é que fizeste?", "O que você fez?", "Це типові моделі, не взаємовиключні правила."],
        ["клитика з імперативом", "Diz-me.", "Me diga.", "Відрізняється і форма звертання, і позиція клитики."]
      ]
    }],
    mistakes: [
      {
        wrong: "Вважати один порядок слів єдиною португальською моделлю питання.",
        right: "Визначати тип питання, різновид мови, інтонацію та регістр.",
        why: "PT-BR і PT-PT мають спільну систему, але частотність конкретних стратегій різниться."
      }
    ],
    ukrainian:
      "Українська також активно використовує інтонацію для питань, тому пряме перенесення українського порядку слів не завжди створює проблему. Важливіше навчитися розпізнавати, коли форма є нейтральною для конкретного різновиду.",
    regional:
      "Це контраст двох великих національних різновидів, а не тверда межа: усередині PT-BR і PT-PT є регіональна, соціальна та стилістична варіативність."
  },


  {
    id:"sociolinguistic-variation",slug:"sociolinguistic-variation",category:"regional",titleUk:"Соціолінгвістична й стилістична варіативність",titlePt:"Variação sociolinguística e estilística",titleEn:"Sociolinguistic and stylistic variation",
    summary:"Як регіон, соціальна група, канал, жанр і ситуація впливають на вимову, лексику, граматику та прагматику.",
    aliases:["соціолінгвістична варіативність","sociolinguistic variation","variação sociolinguística","spoken vs written"],
    related:["pt-br-pt-pt","lexical-regional-variation","lexical-register-variation","pronunciation-variation"],depth:"high",status:"draft",
    intro:"Варіативність португальської не зводиться до PT-PT проти PT-BR. Вибір форми може залежати від регіону, віку, соціальної мережі, формальності, жанру, каналу та ступеня планування мовлення. Для кожного прикладу фіксуйте параметр варіації й не перетворюйте тенденцію на абсолютне правило. Розрізняйте географічну, соціальну, стилістичну та ситуаційну варіативність.",
    formulas:[{label:"Соціальна варіація",pattern:"form + speaker/community profile + context",note:"Враховуйте вік, соціальні мережі й локальну спільноту без стереотипізації."},{label:"Усне ↔ письмове",pattern:"same function + channel-specific realization",note:"Усне мовлення має планування в реальному часі, паузи, ремонти й інтеракційні маркери."},{label:"Варіантна картка",pattern:"variant + region + register + frequency + source",note:"Фіксуйте джерело та межі узагальнення."}],
    examples:[ex("A gente vai amanhã.","Ми йдемо завтра.",{variety:"BR",register:"spoken",note:"Форма поширена в розмовному PT-BR; не є просто «неправильною» формою nós."}),ex("Nós vamos amanhã.","Ми йдемо завтра.",{register:"neutral",note:"Вибір залежить від регіону, жанру та стилю."}),ex("Está tudo bem?","Усе гаразд?",{note:"Просодія й контекст можуть змінити прагматичне прочитання."}),ex("O senhor poderia aguardar um momento?","Чи не могли б Ви зачекати хвилинку?",{register:"formal",note:"Формула звертання й умовна форма створюють офіційніший тон."})],
    markers:["variedade","registo","fala espontânea","escrita formal","marcador social","estilo"],
    mistakes:[mistake("Treating a socially marked form as universally incorrect","Describe distribution, register and context before judging appropriateness","Соціальна маркованість не дорівнює граматичній помилці."),mistake("Generalising from one city or speaker to a national variety","Require geographically and socially scoped evidence","Один мовний приклад не репрезентує цілу країну.")],
    ukrainian:"Українськомовний довідник має нейтрально маркувати варіанти: «поширене в розмовному PT-BR», «характерне для певного регіону», «формальніше», а не «неправильне». Не приписуйте соціальним групам оцінних характеристик.",
    tables:[{caption:"Виміри варіативності",headers:["Вимір","Що може змінюватися","Потрібна позначка"],rows:[["соціальний","вибір форм, частотність, вимова","спільнота/соціальний контекст"],["канал","редукція, ремонти, еліпсис","усне/письмове"],["вимова","голосні, приголосні, просодія","регіон/акцент"],["лексика","слова й значення","регіон/жанр"],["граматика","узгодження, займенники, клитики","різновид/регістр"],["прагматика","прямота, маркери, формули","ситуація/стосунки"]]}]
  },
];
