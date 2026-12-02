import type { GrammarPage } from "../types";

export const pages: GrammarPage[] = [
  {
    id: "word-order",
    slug: "word-order",
    category: "syntax",
    titleUk: "Порядок слів",
    titlePt: "Ordem das palavras",
    titleEn: "Word order",
    summary: "SVO, пропуск підмета, клітики, топік.",
    aliases: ["порядок слів", "SVO"],
    related: ["subject-placement", "topicalization", "clitic-placement", "clefts", "questions-yesno"],
    intro:
      "Базовий порядок португальського розповідного речення — **S + V + (додаток)**. Це зручна точка відліку, а не залізне правило.\n\nПортугальська — мова з пропуском підмета: особа часто вже закодована в дієслові, тому `Cheguei.` цілком нормальне речення. Явний займенник з'являється для контрасту, зміни референта або емфази.\n\nКлитики, заперечення, питальні слова й топік змінюють поверхневий порядок. PT-BR і PT-PT тут розходяться сильніше, ніж у «звичайному» SVO.",
    formulas: [
      {
        label: "Нейтральне розповідне",
        pattern: "S + V + дод.",
        negative: "S + NEG + V + дод.",
        question: "V + S ?  /  S + V ?",
        note: "Питальна інверсія частотніша в PT-PT; у розмовному PT-BR частіше той самий порядок, що й у розповіді, плюс інтонація.",
      },
    ],
    uses: [
      {
        title: "Нейтральний SVO",
        body: "Нова інформація тяжіє праворуч. Підмет, якщо він відомий і неконтрастивний, часто опускається.",
        examples: [
          { pt: "A Maria comprou o livro.", uk: "Марія купила книжку." },
          { pt: "Comprou o livro.", uk: "Купила книжку. (підмет зрозумілий з контексту)" },
        ],
      },
      {
        title: "Клитики ламають «вільний» порядок додатка",
        body: "Ненаголошений займенник не стоїть там, де стоїть повна іменникова група. Його місце — próclise / ênclise / mesóclise, а не «після дієслова, бо це додаток».",
        examples: [
          { pt: "A Maria comprou-o.", uk: "Марія купила її/його.", variety: "PT" },
          { pt: "A Maria o comprou.", uk: "Марія купила її/його.", variety: "BR", note: "У розмовному PT-BR прокліза майже за замовчуванням." },
        ],
      },
    ],
    examples: [
      { pt: "Ontem o João chegou tarde.", uk: "Учора Жуан прийшов пізно." },
      { pt: "Chegou tarde o João.", uk: "Пізно прийшов Жуан.", note: "Можлива інверсія, особливо з дієсловами появи / руху." },
      { pt: "Isso eu não sei.", uk: "Ось цього я не знаю.", note: "Топік ліворуч, далі нейтральне речення." },
      { pt: "Não o vi.", uk: "Я його не бачив/бачила.", variety: "PT" },
    ],
    mistakes: [
      {
        wrong: "Eu o livro comprei.",
        right: "Eu comprei o livro. / Comprei o livro.",
        why: "Українська допускає вільніший порядок з відмінками. У нейтральному порядку португальська типово ставить прямий додаток після дієслова; інші порядки можливі через інформаційну структуру, фокус і тип конструкції.",
      },
      {
        wrong: "Comprou-o a Maria. (як єдиний нейтральний варіант)",
        right: "A Maria comprou-o. / A Maria o comprou.",
        why: "Повна іменникова група-підмет на кінці — стилістична інверсія, не базовий порядок.",
      },
    ],
    ukrainian:
      "В українській відмінки дозволяють рухати додаток майже вільно. У португальській цю роботу частково виконують інтонація, клітики й конструкції на кшталт `é que`. Калька «спочатку все важливе, потім дієслово» дає неграматичні речення.",
    brPt:
      "PT-PT частіше зберігає енклізу в головному стверджувальному реченні й інверсію в питанні. Розмовний PT-BR тримається ближче до SVO + прокліза + питальна інтонація без інверсії.",

  },
  {
    id: "subject-placement",
    slug: "subject-placement",
    category: "syntax",
    titleUk: "Позиція підмета",
    titlePt: "Posição do sujeito",
    titleEn: "Subject placement",
    summary: "Інверсія з unaccusatives, цитати, емфаза.",
    aliases: ["інверсія підмета"],
    related: ["word-order", "inversion", "null-subject", "existential", "clefts"],
    intro:
      "Підмет часто стоїть перед дієсловом у нейтральній розповіді. Після дієслова він також можливий у конструкціях із дієсловами появи та руху, у цитатах і за певної інформаційної структури; це не одна універсальна схема інверсії.\n\nПропуск підмета — не «інверсія», а нульовий підмет. Це різні явища.",
    formulas: [{ pattern: "V + S", note: "Інверсія, не базовий порядок." }],
    examples: [
      { pt: "Chegou o comboio / o trem.", uk: "Прибув потяг." },
      { pt: "Existem várias hipóteses.", uk: "Існує кілька гіпотез." },
      { pt: "— Chego já — disse ela.", uk: "— Я зараз буду, — сказала вона." },
      { pt: "Fui eu que abri a porta.", uk: "Це я відчинив/відчинила двері." },
    ],
    mistakes: [
      {
        wrong: "Haviam muitas pessoas.",
        right: "Havia muitas pessoas.",
        why: "Екзистенційне `haver` у конструкціях типу `há problemas` вживається безособово; іменна група після нього не є звичайним підметом, з яким `haver` узгоджується.",
      },
    ],
    ukrainian: "Українське «прийшов потяг» калькується добре. Пастка — вважати `há/havia` звичайним дієсловом із підметом.",

  },
  {
    id: "topicalization",
    slug: "topicalization",
    category: "syntax",
    titleUk: "Топікалізація",
    titlePt: "Topicalização",
    titleEn: "Topicalization",
    summary: "Ліва дислокація, повтор займенника та межа з prolepse.",
    aliases: ["топік", "dislocation", "quanto a", "prolepse"],
    related: ["clefts", "emphasis-focus", "word-order", "direct-object", "syntactic-rhetorical-figures"],
    intro: "Топік — те, про що речення. Його можна винести ліворуч: Quanto ao dinheiro, eu não sei. Часто топік дублюється займенником.\n\nЦе не те саме, що фокус. Фокус відповідає на питання «саме хто / саме що?»; топік задає рамку.\n\nТермін prolepse неоднозначний у риториці й граматичних описах. У частині навчальних класифікацій ним називають випереджальне винесення компонента, але в португальських джерелах він також позначає наративне випередження майбутньої події. Тому для синтаксичної конструкції точніше називати спостережувану структуру: topicalização, deslocação à esquerda або tópico pendente; не виводьте її назву лише з терміна prolepse.",
    uses: [
      { title: "Ліва дислокація з резумптивним займенником", body: "Винесена іменна група задає тему, а клитик усередині клаузи відновлює її синтаксичну функцію. Це регулярна конструкція інформаційної структури, а не автоматично анаколуф.", examples: [{ pt: "A Maria, ninguém a viu.", uk: "Марію ніхто не бачив.", variety: "PT" }, { pt: "Esse livro, eu já o li.", uk: "Цю книжку я вже прочитав/прочитала." }] },
      { title: "Топік без синтаксичного дублювання", body: "Деякі винесені теми не мають усередині клаузи займенникового корелята. Аналіз залежить від того, чи є елемент аргументом, рамковою темою або tópico pendente.", examples: [{ pt: "Quanto ao dinheiro, ainda não sei.", uk: "Щодо грошей, я ще не знаю." }] },
      { title: "Не плутайте з prolepse", body: "У наратології prolepse — це випередження подій оповіді. Це не те саме, що синтаксичне винесення теми. У різних підручниках термін може мати інше риторичне значення, тому перевіряйте визначення конкретного джерела.", examples: [{ pt: "Esse livro, eu já li.", uk: "Цю книжку я вже прочитав/прочитала.", note: "Синтаксична топікалізація; не наративна prolepse." }] }
    ],
    examples: [
      { pt: "Esse livro, eu já li.", uk: "Цю книжку я вже читав/читала." },
      { pt: "A Maria, ninguém a viu.", uk: "Марію ніхто не бачив.", variety: "PT" },
      { pt: "Quanto a isso, estamos de acordo.", uk: "Щодо цього ми згодні." },
      { pt: "Café, eu não bebo.", uk: "Каву я не п'ю." },
    ],
    mistakes: [
      { wrong: "O livro eu li ele.", right: "Esse livro, eu já o li. / Esse livro eu já li.", why: "Повтор можливий клитиком (o), а не наголошеним ele в нейтральному стилі." }
    ],
    ukrainian: "Українське винесення теми («От книжку цю я вже читав») близьке. У португальській часто потрібен клитик-повтор, особливо в PT-PT.",
    sources: [
      { label: "Ciberdúvidas — As figuras de estilo em A Cidade e as Serras", url: "https://ciberduvidas.iscte-iul.pt/consultorio/perguntas/as-figuras-de-estilo-em-a-cidade-e-as-serras/31090" },
      { label: "Ciberdúvidas — Redundância e reforço de pronomes pessoais", url: "https://ciberduvidas.iscte-iul.pt/consultorio/perguntas/redundancia-e-reforco-de-pronomes-pessoais/32338" }
    ]
  },
  {
    id: "inversion",
    slug: "inversion",
    category: "syntax",
    titleUk: "Інверсія",
    titlePt: "Inversão",
    titleEn: "Inversion",
    summary: "Стилістична й граматична інверсія.",
    aliases: ["інверсія"],
    related: ["subject-placement", "questions-yesno", "questions-br-pt", "word-order"],
    intro:
      "Інверсія V–S в португальській не є загальним питальним правилом на кшталт англійської. Вона стилістична, жанрова (новини, оповідь) або лексично обмежена (дієслова появи).\n\nУ питаннях PT-PT інверсія живіша: `Chegou o Paulo?` Розмовний PT-BR часто обходиться інтонацією: `O Paulo chegou?`",
    examples: [
      { pt: "Abriu-se a porta.", uk: "Двері відчинилися." },
      { pt: "Vai o João também?", uk: "Жуан теж іде?", variety: "PT" },
      { pt: "O João vai também?", uk: "Жуан теж іде?", variety: "BR" },
    ],
    mistakes: [
      {
        wrong: "Comprou João o pão? як обов'язкова схема",
        right: "O João comprou o pão? / Comprou o João o pão?",
        why: "Інверсія не обов'язкова для питання, особливо в PT-BR.",
      },
    ],

  },
  {
    id: "clefts",
    slug: "clefts",
    category: "syntax",
    titleUk: "Cleft: é que",
    titlePt: "Frases clivadas",
    titleEn: "Cleft sentences",
    summary: "É o João que... / O que ele quer é...",
    aliases: ["é que", "clivada", "cleft"],
    related: ["emphasis-focus", "sim-nao-emphasis", "word-order", "relative-que"],
    intro:
      "Клівти (frases clivadas) виділяють один складник як фокус: «саме X, а не щось інше».\n\nНайчастотніші схеми: `é X que ...`, `é X quem ...`, `o que ... é ...`. Окрема розмовна частка — `é que` як пояснення: `É que eu não sabia.`\n\nЦе не «зайве ser». Без клівта речення нейтральне; з клівтом воно відповідає на корекцію або приховане питання.",
    formulas: [
      { label: "Cleft", pattern: "é + X + que + ..." },
      { label: "Pseudo-cleft", pattern: "o que + ... + é + X" },
      { label: "Пояснювальне é que", pattern: "é que + речення", note: "Часто виправдання або пояснення, не контрастний фокус." },
    ],
    uses: [
      {
        title: "Контрастний фокус",
        body: "Відповідає: «саме цей елемент, не інший».",
        examples: [
          { pt: "Foi a Ana que ligou, não o Pedro.", uk: "Це Анна зателефонувала, не Педру." },
          { pt: "É o João que ouve isso.", uk: "Саме Жуан це чує." },
        ],
      },
      {
        title: "Псевдоклівт",
        body: "`O que ele quer é silêncio.` Рамка «те, що...» + ідентифікація.",
        examples: [
          { pt: "O que ele sabe é que não pode falhar.", uk: "Він знає одне: не можна зірватися." },
          { pt: "O que importa é chegar a tempo.", uk: "Важливо — встигнути." },
        ],
      },
      {
        title: "Пояснювальне é que",
        body: "Не виділяє іменну групу, а вводить пояснення. Близьке до «річ у тім, що».",
        examples: [
          { pt: "Não fui. É que estava doente.", uk: "Я не пішов/пішла. Річ у тім, що я хворів/хворіла." },
        ],
      },
    ],
    examples: [
      { pt: "Não é que eu não queira.", uk: "Не те щоб я не хотів/хотіла." },
      { pt: "É X quem decide.", uk: "Саме X вирішує." },
    ],
    mistakes: [
      {
        wrong: "É que o João ouve isso. (коли мали на увазі «саме Жуан»)",
        right: "É o João que ouve isso.",
        why: "`É que` + речення пояснює ситуацію. Для фокусу на підметі потрібне `é + NP + que`.",
      },
    ],
    ukrainian:
      "Українські «це саме», «ось хто», «річ у тім що» покривають різні португальські схеми. Не зводьте все до одного `é que`.",

  },
  {
    id: "emphasis-focus",
    slug: "emphasis",
    category: "syntax",
    titleUk: "Емфаза та фокус",
    titlePt: "Ênfase e foco",
    titleEn: "Emphasis and focus",
    summary: "Контраст, корекція, інформаційна структура.",
    aliases: ["фокус", "емфаза", "contrast"],
    related: ["clefts", "sim-nao-emphasis", "word-order", "null-subject", "topicalization"],
    intro:
      "Інформаційна структура відповідає на питання: що вже відоме (тема), що нове (рема), що контрастивне (фокус).\n\nПортугальська кодує це порядком слів, клівтами, емфатичними `sim` / `não`, наголошеними займенниками й інтонацією. Писаний текст без маркерів часто виглядає «пласким», хоча в мовленні фокус був очевидний.",
    uses: [
      {
        title: "Емфатичний займенник",
        body: "Явний `eu`, `tu`, `ele` часто не ідентифікує підмет (він і так відомий), а протиставляє.",
        examples: [{ pt: "Eu não disse isso. Ele é que disse.", uk: "Це не я сказав/сказала. Це він." }],
      },
      {
        title: "Емфатичне sim",
        body: "`Ele sim veio.` — «він-то якраз прийшов» (на відміну від інших).",
        examples: [{ pt: "Café eu não bebo. Chá sim.", uk: "Каву не п'ю. Чай — так." }],
      },
      {
        title: "Підсилене ствердження у відповідь на заперечення",
        body: "У PT-PT емфатичне ствердження може виражатися синтаксичним повтором особової форми дієслова наприкінці тієї самої інтонаційної фрази: O João vai vir, vai. Це не звичайне повторення двох речень: конструкція заперечує попереднє заперечення або негативне очікування. Така модель не є граматичною стратегією PT-BR; у бразильському різновиді використовуються інші способи підсилення, зокрема контрастивне sim.",
        examples: [
          { pt: "O João vai vir, vai.", uk: "Жуан таки прийде / Жуан точно прийде.", variety: "PT", note: "Емфатичне повторення дієслова після попереднього заперечення; не копіюйте цю конструкцію в PT-BR." },
          { pt: "Ele sim veio.", uk: "Він-то якраз прийшов.", variety: "BR", note: "Контрастивне підсилення sim; не тотожне повторенню дієслова." }
        ],
      },
    ],
    examples: [
      { pt: "Isso não. Aquilo sim.", uk: "Ось це — ні. А те — так." },
      { pt: "Até tu?", uk: "Навіть ти?" },
      { pt: "Mesmo cansada, ela veio.", uk: "Навіть утомлена, вона прийшла." },
    ],
    mistakes: [
      {
        wrong: "ставити eu в кожне речення «для ясності»",
        right: "опускати підмет, доки немає контрасту",
        why: "Надлишковий `eu` може робити контраст із підметом помітнішим або стилістично змінювати фокус. У нейтральному контексті підмет часто можна опустити, якщо його легко відновити з форми дієслова та дискурсу.",
      },
    ],
    ukrainian: "Українські частки «ж», «таки», «саме», «от» часто відповідають не окремому слову, а клівту чи `sim`.",
    regional: "Емфатичне повторення дієслова є окремо засвідченою стратегією PT-PT, але не PT-BR. Не змішуйте його з нейтральною відповіддю sim, звичайним повторенням репліки або контрастивним фокусом. Вибір стратегії залежить від того, чи мовець погоджується, чи заперечує попереднє висловлення.",
    sources: [
      { label: "Mary A. Kato, Ana Maria Martins & Jairo Nunes — The Syntax of Portuguese, Chapter 7: Affirmation, Negation, and yes/no Questions and Answers", url: "https://www.cambridge.org/core/books/abs/syntax-of-portuguese/affirmation-negation-and-yesno-questions-and-answers/61259157C530EA23AD2B4869C1A8A044" },
      { label: "Ana Maria Martins — Emphatic Verb Reduplication in European Portuguese", url: "https://www.meertens.knaw.nl/projecten/edisyn/Online_proceedings/Paper_Martins.pdf" }
    ],

  },
  {

  {
    id: "emphatic-affirmation",
    slug: "emphatic-affirmation",
    category: "syntax",
    titleUk: "Підсилене ствердження",
    titlePt: "Afirmação enfática",
    titleEn: "Emphatic affirmation",
    summary: "Як підкреслити ствердження, особливо у відповідь на заперечення або негативне очікування.",
    aliases: ["підсилене ствердження", "emphatic affirmation", "afirmação enfática", "verb reduplication"],
    related: ["emphasis-focus", "sim-nao-emphasis", "questions-yesno", "biased-polar-questions", "minimal-answers"],
    status: "draft",
    origin: "handwritten",
    depth: "high",
    ukrainianContrast: "high",
    intro: "Емфатичне ствердження не просто повідомляє, що пропозиція істинна: воно підсилює позитивну полярність, часто всупереч попередньому запереченню або негативному очікуванню. Португальська використовує кілька стратегій, але їх не можна зводити до одного універсального слова чи правила. Особливо важливо відрізняти контрастивне sim від синтаксичного повторення дієслова, яке має вузькі обмеження за різновидом.",
    definition: "Емфатичне ствердження — висловлення або відповідь із підсиленою позитивною полярністю, що виражає наполегливе підтвердження чи незгоду з попереднім негативним висловленням або припущенням.",
    uses: [
      {
        title: "Контрастивне sim",
        body: "sim може фокусувати ствердження на певному складнику або протиставляти його альтернативі. Це не те саме, що нейтральна самостійна відповідь Sim на питання.",
        examples: [
          { pt: "Ele sim veio.", uk: "Він-то якраз прийшов.", note: "Контрастивне підсилення: мовець протиставляє його іншим." },
          { pt: "Café eu não bebo. Chá sim.", uk: "Каву я не п'ю. А чай — так.", note: "sim підтверджує контрастний полюс." }
        ]
      },
      {
        title: "Повторення дієслова в PT-PT",
        body: "У європейській португальській особова форма дієслова може повторюватися наприкінці тієї самої інтонаційної фрази. Така конструкція виражає підсилене ствердження всупереч негативному очікуванню або попередньому запереченню; це не звичайне повторення двох речень і не модель, яку слід переносити на PT-BR.",
        examples: [
          { pt: "— O João não comprou o carro, pois não? — Comprou, comprou.", uk: "— Жуан не купив машину, чи не так? — Ні, купив-таки.", variety: "PT", note: "Емфатична позитивна відповідь, що заперечує негативне припущення." },
          { pt: "O João comprou o carro, comprou.", uk: "Жуан таки купив машину.", variety: "PT", note: "Емфатичне ствердження після попереднього заперечення." }
        ]
      },
      {
        title: "Відмінність між різновидами",
        body: "Повторення особової форми дієслова як граматичний засіб емфатичного ствердження описане для PT-PT і не є такою самою продуктивною стратегією PT-BR. У бразильській португальській слід розглядати інші засоби, зокрема контрастивне sim та повторні/розгорнуті відповіді; не створюйте штучного правила, що обидва різновиди використовують однакову конструкцію.",
        examples: [
          { pt: "Ele sim veio.", uk: "Він-то якраз прийшов.", note: "Контрастивне sim; не є прикладом дієслівної редуплікації." }
        ]
      }
    ],
    examples: [
      { pt: "— O João não comprou o carro, pois não? — Comprou, comprou.", uk: "— Жуан не купив машину, чи не так? — Ні, купив-таки.", variety: "PT" },
      { pt: "O João comprou o carro, comprou.", uk: "Жуан таки купив машину.", variety: "PT" },
      { pt: "Ele sim veio.", uk: "Він-то якраз прийшов." }
    ],
    mistakes: [
      { wrong: "переносити повтор дієслова PT-PT у PT-BR як універсальне правило", right: "маркувати повтор дієслова як різновидно обмежену стратегію", why: "Синтаксична редуплікація особової форми має окремі обмеження та не є загальнопортугальською моделлю." },
      { wrong: "вважати будь-яке sim нейтральною відповіддю «так»", right: "розрізняти відповідь на полярне питання та контрастивний фокус sim", why: "Позиція й дискурсивна функція sim впливають на інтерпретацію." },
      { wrong: "плутати емфатичне повторення дієслова з повтором цілої репліки", right: "перевіряти інтонаційну єдність і контекст заперечення", why: "Синтаксична редуплікація не тотожна двом окремим повтореним реченням." }
    ],
    ukrainian: "Українські «таки», «саме», «же», «авжеж» та повтор дієслова можуть передавати частину емфатичних функцій. Але не кожна частка відповідає sim, а португальське дієслівне повторення PT-PT має окрему синтаксичну структуру.",
    regional: "Відмінність щодо дієслівної редуплікації тут сформульовано вузько: вона засвідчена для PT-PT, але не переноситься на PT-BR. Інші стратегії підсилення залежать від конструкції, просодії та розмовного контексту.",
    brPt: "PT-PT допускає емфатичне повторення особової форми дієслова у відповідному контексті. Для PT-BR не використовуйте це як продуктивну граматичну модель; описуйте окремо контрастивне sim та дієслівні/розгорнуті відповіді.",
    sources: [
      { label: "Mary A. Kato, Ana Maria Martins & Jairo Nunes — The Syntax of Portuguese, Chapter 7: Affirmation, Negation, and yes/no Questions and Answers", url: "https://www.cambridge.org/core/books/abs/syntax-of-portuguese/affirmation-negation-and-yesno-questions-and-answers/61259157C530EA23AD2B4869C1A8A044" },
      { label: "Ana Maria Martins — Emphatic Verb Reduplication in European Portuguese", url: "https://www.meertens.knaw.nl/projecten/edisyn/Online_proceedings/Paper_Martins.pdf" }
    ]
  },
    id: "reported-speech",
    slug: "reported-speech",
    category: "syntax",
    titleUk: "Непряма мова",
    titlePt: "Discurso indireto",
    titleEn: "Reported speech",
    summary: "Зміна часів, займенників, прислівників.",
    aliases: ["непряма мова", "discurso indireto"],
    related: ["sequence-of-tenses", "wh-questions", "complement-clauses", "imperative-affirmative"],
    intro:
      "У непрямій мові португальська зсуває часи, якщо головне дієслово в минулому: `disse que vinha`, `perguntou se eu tinha visto`.\n\nПитання вводиться через `se` (так/ні) або питальне слово. Наказ часто стає інфінітивом або кон'юнктивом: `disse-me para sair` / `disse que eu saísse`.",
    formulas: [
      { pattern: "V + que + indicativo/conjuntivo" },
      { pattern: "perguntar + se / o que / quem ..." },
    ],
    examples: [
      { pt: "«Venho amanhã.» → Disse que vinha no dia seguinte.", uk: "Сказав/сказала, що прийде наступного дня." },
      { pt: "«Já chegaste?» → Perguntou se eu já tinha chegado.", uk: "Запитав/запитала, чи я вже прибув/прибула." },
      { pt: "«Sai daqui!» → Disse-me para sair. / Disse que eu saísse.", uk: "Велів/веліла мені вийти." },
    ],
    mistakes: [
      {
        wrong: "Disse que venho amanhã. (коли передаємо минулу репліку)",
        right: "Disse que vinha no dia seguinte. / Disse que viria.",
        why: "Після минулого мовлення звичайний зсув часу. Збереження теперішнього можливе, якщо пропозиція все ще чинна, але це вже свідомий вибір.",
      },
    ],

  },
  {
    id: "coordination",
    slug: "coordination",
    category: "syntax",
    titleUk: "Сурядність і підрядність",
    titlePt: "Coordenação e subordinação",
    titleEn: "Coordination and subordination",
    summary: "Як збирається складне речення.",
    aliases: ["сурядність", "підрядність"],
    related: ["coordinating", "subordinating", "complement-clauses", "indicative-vs-subjunctive"],
    intro:
      "Сурядність з'єднує рівноправні одиниці на одному синтаксичному рівні; це можуть бути окремі слова, групи (синтагми) або цілі клаузи. Підрядність вбудовує одну клаузу в іншу (`que`, `se`, `quando`, `embora`).\n\nТому не кожне `e` з'єднує два речення: у `O João e o Pedro` координуються групи іменників, а в `O João saiu agora e o Rui está a descansar` — дві клаузи.\n\nСам по собі тип зв'язку не визначає спосіб дієслова механічно: вибір indicativo / conjuntivo залежить від семантики, лексичного предиката, заперечення, часової та модальної інтерпретації й конкретної конструкції. Підрядні конструкції справді часто створюють середовище для conjuntivo, але це не універсальне правило.",
    uses: [
      { title: "Координація груп", body: "Сполучник може поєднувати два компоненти всередині однієї синтаксичної функції: наприклад, два підмети, додатки або прикметникові частини присудка. Утворена група займає одну позицію в більшій конструкції.", examples: [{ pt: "O João e o Pedro foram ao cinema.", uk: "Жуан і Педру пішли в кіно." }, { pt: "O livro é interessante e completo.", uk: "Книжка цікава й повна." }] },
      { title: "Координація клауз", body: "Коли координуються клаузи, кожен член має власну предикативну структуру; вони стоять на одному рівні й не є аргументом або модифікатором один одного, на відміну від підрядності.", examples: [{ pt: "O João saiu agora e o Rui está a descansar.", uk: "Жуан щойно вийшов, а Руй відпочиває." }] },
      { title: "Як визначити рівень", body: "Знайдіть, які саме одиниці стоять по обидва боки сполучника, і перевірте їхню функцію в цілому. Якщо обидва іменникові компоненти разом утворюють один підмет чи додаток, це координація груп; якщо кожен член має власну клаузальну предикацію, це координація клауз." }
    ],
    examples: [
      { pt: "Cheguei e sentei-me.", uk: "Я прийшов/прийшла й сів/сіла." },
      { pt: "O João e o Pedro foram ao cinema.", uk: "Жуан і Педру пішли в кіно." },
      { pt: "O livro é interessante e completo.", uk: "Книжка цікава й повна." },
      { pt: "O João saiu agora e o Rui está a descansar.", uk: "Жуан щойно вийшов, а Руй відпочиває." },
      { pt: "Quero que tu venhas.", uk: "Хочу, щоб ти прийшов/прийшла." },
      { pt: "Nem comeu nem bebeu.", uk: "Не їв/їла і не пив/пила." },
    ],
    sources: [
      { label: "Ciberdúvidas — Conjunções e coordenação de constituintes", url: "https://ciberduvidas.iscte-iul.pt/consultorio/perguntas/null/35392" },
      { label: "Ciberdúvidas — A repetição da conjunção e numa frase", url: "https://ciberduvidas.iscte-iul.pt/consultorio/perguntas/a-repeticao-da-conjuncao-e-numa-frase/35331" },
      { label: "Eckhard Bick — Portuguese Syntax, chapter on coordination", url: "https://www.linguateca.pt/Repositorio/Bick_Portuguese_Syntax3.pdf#page=82" }
    ],
    mistakes: [
      {
        wrong: "Quero que tu vens.",
        right: "Quero que tu venhas.",
        why: "Воля + `que` відкриває підрядне з кон'юнктивом, не сурядне з індикативом.",
      },
    ],

  },

  {
    id: "syntactic-rhetorical-figures",
    slug: "syntactic-rhetorical-figures",
    category: "syntax",
    titleUk: "Синтаксичні фігури та стилістичні конструкції",
    titlePt: "Figuras de construção e recursos sintáticos",
    titleEn: "Syntactic figures and stylistic constructions",
    summary: "Плеоназм, гіпербатон, анаколуф, асиндетон, полісиндетон та інші виразні синтаксичні прийоми.",
    aliases: ["синтаксичні фігури", "figuras de construção", "figuras sintáticas", "pleonasmo", "hipérbato", "anacoluto", "assíndeto", "polissíndeto"],
    related: ["word-order", "topicalization", "emphasis-focus", "coordination", "ellipsis", "cohesion-reference", "agreement-special"],
    status: "draft",
    origin: "handwritten",
    depth: "high",
    ukrainianContrast: "high",
    intro: "Синтаксичні фігури (figuras de construção) використовують порядок, повтор, пропуск, розрив або узгодження для створення виразного ефекту. Це не окрема система обов'язкових граматичних правил: той самий поверхневий шаблон може бути нейтральною конструкцією, розмовним прийомом або літературною фігурою — залежно від структури, контексту, регістру та інтонації. Класифікації в довідниках можуть різнитися, тому важливіше пояснити механізм і ефект, ніж механічно наклеїти назву.",
    definition: "Figuras de construção — широка риторико-граматична група прийомів, що впливають на синтаксичну організацію висловлення. Вони можуть використовувати повтор, пропуск, інверсію, розрив конструкції або смислове узгодження. Не кожне відхилення від нейтрального порядку є помилкою, і не кожна повторювана форма є стилістичним плеоназмом.",
    uses: [
      { title: "Плеоназм: повтор значення та прагматичне підсилення", body: "Плеоназм повторює вже виражену або передбачувану інформацію. Він може бути уникненною надмірністю, але також легітимним засобом підсилення, уточнення або контрасту. Не ототожнюйте його автоматично з помилкою: оцінюйте, чи повтор додає прагматичну або інформаційну функцію.", examples: [{ pt: "Vi com os meus próprios olhos.", uk: "Я бачив/бачила це на власні очі.", note: "Підсилювальний плеоназм; не обов'язково помилка." }, { pt: "A mim ninguém me fala.", uk: "Зі мною ніхто не говорить.", note: "Топікалізація та redobro de clítico; це граматично мотивоване дублювання, а не просто «зайве слово»." }] },
      { title: "Гіпербатон і анастрофа: маркована інверсія", body: "Гіпербатон у вузькому описі може розривати компоненти одного синтагматичного комплексу; у ширшому вжитку назва охоплює виразну зміну прямого порядку. Anástrofe (анастрофу) часто описують як окремий тип інверсії, зокрема винесення прийменникової групи перед означуваним компонентом. Межі термінів залежать від граматичної традиції. Не називайте гіпербатоном кожну звичайну інверсію підмета й дієслова.", examples: [{ pt: "Contra o tão raro em gente Lusitano", uk: "Літературний приклад інверсії з «Os Lusíadas».", note: "Приклад гіпербатону, який наводить Ciberdúvidas; це поетична, не нейтральна модель." }] },
      { title: "Анаколуф: зміна синтаксичного плану", body: "Анаколуф виникає, коли мовець починає фразу за однією синтаксичною схемою, а продовжує за іншою; початковий компонент залишається без очікуваного зв'язку з продовженням. Відрізняйте це від звичайної лівої дислокації з резумптивним займенником, де зв'язок можна структурно описати.", examples: [{ pt: "As pernas parecia que tinham desaprendido de andar.", uk: "Здавалося, ноги розучилися ходити.", note: "Ciberdúvidas аналізує початкове As pernas як незавершену синтаксичну рамку; нейтральний перефраз: Parecia que as pernas tinham desaprendido de andar." }] },
      { title: "Асиндетон і полісиндетон", body: "Асиндетон поєднує координовані елементи без очікуваного сполучника; полісиндетон навмисно повторює сполучник. Обидва можуть стосуватися слів, груп або клауз. Асиндетон не тотожний будь-якому переліку: важливо, чи саме відсутність координатора створює ритмічний або стилістичний ефект.", examples: [{ pt: "Cheguei, observei, registei.", uk: "Прийшов, оглянув, зафіксував.", note: "Сконструйований приклад асиндетону." }, { pt: "Cheguei e observei e registei.", uk: "І прийшов, і оглянув, і зафіксував.", note: "Сконструйований приклад полісиндетону." }] },
      { title: "Як відрізнити фігуру від звичайної граматики", body: "Спочатку визначте синтаксичну структуру: хто з чим узгоджується, що саме координується, чи має винесений компонент резумптивний корелят, чи є пропущений елемент відновлюваним. Лише після цього оцінюйте маркованість і стилістичний ефект. Класифікація як «фігури» не робить конструкцію автоматично неграматичною, а стилістична допустимість не робить її нейтральною для будь-якого жанру." }
    ],
    examples: [
      { pt: "A mim ninguém me fala.", uk: "Зі мною ніхто не говорить.", note: "Дублювання клитика та винесення теми." },
      { pt: "Cheguei, observei, registei.", uk: "Прийшов, оглянув, зафіксував.", note: "Асиндетон." },
      { pt: "Cheguei e observei e registei.", uk: "І прийшов, і оглянув, і зафіксував.", note: "Полісиндетон." },
      { pt: "As pernas parecia que tinham desaprendido de andar.", uk: "Здавалося, ноги розучилися ходити.", note: "Анаколуф; зіставте з нейтральним Parecia que as pernas tinham desaprendido de andar." }
    ],
    mistakes: [
      { wrong: "вважати кожен плеоназм помилкою", right: "розрізняти вичерпну надмірність, уточнення та стилістичне підсилення", why: "Ciberdúvidas прямо розмежовує redundancy, tautologia і pleonasmo; оцінка залежить від функції повтору." },
      { wrong: "називати будь-який порядок не SVO гіпербатоном", right: "спершу перевіряти тип інверсії та її контекст", why: "Порядок слів може бути зумовлений інформаційною структурою або граматичною конструкцією без риторичного відхилення." },
      { wrong: "плутати анаколуф із лівою дислокацією", right: "перевіряти, чи має винесена тема синтаксичний корелят", why: "Резумптивний клитик може забезпечувати регулярний зв'язок теми з клаузою." }
    ],
    ukrainian: "Українська також використовує плеоназм, інверсію, асиндетон, полісиндетон та анаколуф. Однак назви й межі фігур у різних шкільних і академічних традиціях не завжди збігаються. Перекладайте не лише слова, а й ефект: темп, наполегливість, контраст, уривчастість або поетичну інверсію.",
    regional: "Базові риторичні механізми можливі і в PT-PT, і в PT-BR. Приклади з літератури або навчальних матеріалів не слід автоматично переносити на нейтральне повсякденне мовлення; для кожної конструкції важливі жанр, регістр і конкретний авторський контекст.",
    sources: [
      { label: "Ciberdúvidas — Redundância, tautologia e pleonasmo", url: "https://ciberduvidas.iscte-iul.pt/consultorio/perguntas/tautologia--pleonasmos/13150" },
      { label: "Ciberdúvidas — Assíndeto / polissíndeto", url: "https://ciberduvidas-ql.iscte-iul.pt/consultorio/perguntas/assindeto--polissindeto/15745" },
      { label: "Ciberdúvidas — Dúvida sobre anacoluto e hipérbato", url: "https://ciberduvidas.iscte-iul.pt/consultorio/perguntas/duvida-sobre-anacoluto-e-hiperbato/29436" },
      { label: "Ciberdúvidas — O hipérbato em versos de R. Reis", url: "https://ciberduvidas.iscte-iul.pt/consultorio/perguntas/o-hiperbato-em-versos-de-r-reis/31785" },
      { label: "Ciberdúvidas — Figuras: sintáticas/semânticas/fonológicas", url: "https://ciberduvidas.iscte-iul.pt/consultorio/perguntas/figuras-sintaticassemanticasfonologicas/7037" }
    ]
  },

];
