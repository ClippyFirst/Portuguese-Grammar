import type { GrammarPage } from "../types";
import { ex, mistake } from "../helpers";

export const pages: GrammarPage[] = [
  {
    id: "subject-predicative-clauses",
    slug: "subject-predicative-clauses", category: "subordinate",
    titleUk: "Підметові й предикативні підрядні частини",
    titlePt: "Orações completivas com função de sujeito e predicativo",
    titleEn: "Subject and predicative complement clauses",
    summary: "Як відрізнити completiva-підмет від об’єктного доповнення та completiva-предикатива.",
    aliases: ["subject clauses", "subjective clauses", "orações subjetivas", "orações predicativas", "predicative clauses"],
    related: ["complement-clauses", "complement-clauses-advanced", "sentence-basics", "predicate-structure", "predicative-complements", "ser-estar"],
    status: "draft", origin: "handwritten", depth: "high", ukrainianContrast: "high",
    intro: "Completiva може виконувати не лише роль об’єкта дієслова чи доповнення імені/прикметника, а й роль підмета або предикатива підмета. Те, що обидві конструкції часто стоять після матричного дієслова, не робить їх об’єктами: функцію визначає структура всієї матричної частини.",
    definition: "Підметова completiva займає позицію граматичного підмета матричної предикації; предикативна completiva є предикативним компонентом при підметі та зв’язковому дієслові. Обидві є залежними частинами, але мають різні функції.",
    uses: [
      { title: "Completiva як підмет після предиката", body: "Типова модель — ser/estar/ficar + оцінний або модальний предикатив, а також безособові за формою предикати на кшталт convém, importa, parece, acontece. Підмет часто стоїть після присудка: це позиційне відтермінування, а не доказ об’єктної функції.", examples: [ex("É importante que todos participem.", "Важливо, щоб усі взяли участь."), ex("Convém que chegues cedo.", "Варто, щоб ти прийшов/прийшла рано."), ex("Parece que vai chover.", "Здається, буде дощ.")] },
      { title: "Підметова completiva у препозиції та інфінітиві", body: "Підметова частина може стояти перед матричним присудком. У відповідних конструкціях ту саму функцію може виконувати нефінітна інфінітивна частина; не кожен інфінітив після ser автоматично є предикативом.", examples: [ex("Que todos participem é importante.", "Те, щоб усі взяли участь, важливо."), ex("Fazer uma pausa é aconselhável.", "Зробити перерву доцільно.")] },
      { title: "Completiva як предикатив підмета", body: "Після зв’язкового ser completiva може ідентифікувати або розкривати зміст уже вираженого підмета. Вона відповідає не на питання про об’єкт дієслова, а заповнює предикативну позицію: що саме є правдою, метою, проблемою чи бажанням.", examples: [ex("A verdade é que não temos tempo.", "Правда полягає в тому, що ми не маємо часу."), ex("O meu desejo era que todos viessem.", "Моє бажання полягало в тому, щоб усі прийшли.")] },
      { title: "Контраст із прямим об’єктом", body: "У Quero que venhas підрядна частина є аргументом-об’єктом querer; у É importante que venhas вона є підметом матричної предикації; у A verdade é que vens вона є предикативом до вираженого підмета a verdade. Сам сполучник que не визначає функції.", examples: [ex("Quero que venhas.", "Я хочу, щоб ти прийшов/прийшла.", { purpose: "contrast" }), ex("É bom que venhas.", "Добре, що / щоб ти прийшов/прийшла.", { purpose: "contrast" }), ex("A verdade é que vens.", "Правда в тому, що ти приходиш.", { purpose: "contrast" })] }
    ],
    examples: [
      ex("É necessário que se faça a prevenção.", "Необхідно, щоб проводили профілактику."),
      ex("Que tu tenhas estudado deu alegria aos teus pais.", "Те, що ти навчався/навчалася, потішило твоїх батьків."),
      ex("A questão é que ninguém avisou.", "Річ у тім, що ніхто не попередив."),
      ex("O problema parece ser que falta tempo.", "Проблема, здається, полягає в тому, що бракує часу.")
    ],
    mistakes: [
      mistake("визначати підрядну як об’єкт лише тому, що вона стоїть після матричного дієслова", "перевіряти, чи матрична предикація вже має підмет і потрібні комплементи та яку позицію заповнює completiva", "Постпозиція типова і для підметових completivas; лінійний порядок не дорівнює синтаксичній функції.", "predicted-l1-transfer", "high"),
      mistake("вважати всі частини з que об’єктними", "розрізняти суб’єктну, об’єктну та предикативну функції", "Que є маркером підрядності, а не назвою синтаксичної функції.", "editorial", "high"),
      mistake("плутати підметову й предикативну completiva в реченнях із ser", "визначати, чи є окремий підмет до ser, і перевіряти канонічний порядок та можливу інверсію", "У copulativas identificadoras можливий зворотний порядок, тому потрібні структурні тести, а не лише позиція.", "documented", "high")
    ],
    ukrainian: "Українська також допускає підрядну частину як підмет («Що він прийде, очевидно») і як предикатив («Проблема в тому, що…»). Тому корисно порівнювати функції, а не перекладати que як «що» й автоматично призначати об’єкт. Португальська часто ставить підметову completiva після матричного присудка.",
    regional: "Наведені структурні відмінності не подаються як протиставлення PT-PT і PT-BR: джерела підтверджують спільні моделі, але не дають підстав для кількісних тверджень про частотність між варіантами. У формальному описі можливі різні традиційні назви: completiva subjetiva/predicativa та oração subordinada substantiva subjetiva/predicativa.",
    sources: [
      { label: "Ciberdúvidas — Oração subordinada substantiva com função de sujeito", url: "https://ciberduvidas.iscte-iul.pt/consultorio/perguntas/oracao-subordinada-substantiva-com-funcao-de-sujeito/28113" },
      { label: "Ciberdúvidas — Orações subordinadas substantivas subjectiva e predicativa", url: "https://ciberduvidas.iscte-iul.pt/consultorio/perguntas/oracoes-subordinadas-substantivas-subjectiva-e-predicativa/24141" },
      { label: "Ciberdúvidas — Sobre as orações subordinadas completivas", url: "https://ciberduvidas.iscte-iul.pt/consultorio/perguntas/sobre-as-oracoes-subordinadas-completivas/31454" },
      { label: "Ciberdúvidas — Orações substantivas antes das principais", url: "https://ciberduvidas.iscte-iul.pt/consultorio/perguntas/oracoes-substantivas-antes-das-principais/37334" },
      { label: "Gramática do Português — Fundação Calouste Gulbenkian", url: "https://gulbenkian.pt/publications/gramatica-do-portugues-vol-iii/" }
    ],
    reviewedAt: "2026-12-04"
  },

  {
    id: "complement-clauses-advanced",
    slug: "complement-advanced", category: "subordinate",
    titleUk: "Складні додаткові речення: que, infinitivo та conjuntivo",
    titlePt: "Orações completivas avançadas",
    titleEn: "Advanced complement clauses",
    summary: "Як матричний предикат визначає тип і форму додаткової частини.",
    aliases: ["complement clauses", "orações completivas", "підрядні додаткові", "que + conjuntivo"],
    related: ["subordinating", "subjunctive-overview", "personal-infinitive", "infinitive-vs-subjunctive", "valency-overview"],
    status: "draft", origin: "handwritten", depth: "high", ukrainianContrast: "high",
    intro: "Додаткова підрядна частина заповнює аргументну позицію предиката: думати про факт, хотіти подію, сумніватися, вимагати, боятися тощо. Португальська може будувати такі complement clauses із que + finite verb, з infinitivo або іншими моделями. Вибір не можна визначати одним українським «що/щоб»: він залежить від матричного предиката, модальності, співвідношення суб'єктів та типу конструкції.",
    definition: "Completiva — підрядна частина, яка реалізує аргумент або інший вибраний компонент матричного предиката. Її форма визначається лексико-синтаксичними властивостями головної конструкції.",
    uses: [
      { title: "Фактуальне que", body: "Предикати знання, повідомлення, переконання та оцінки можуть вводити que + indicativo, коли підрядна ситуація подається як факт або твердження.", examples: [ex("Acho que ele vem.", "Я думаю, що він прийде.", { purpose: "production" })] },
      { title: "Воля та оцінка + conjuntivo", body: "Після предикатів волі, бажання, вимоги та багатьох оцінних конструкцій підрядна дія часто вводиться que + conjuntivo.", examples: [ex("Quero que ele venha.", "Я хочу, щоб він прийшов.", { purpose: "production" })] },
      { title: "Спільний суб'єкт + infinitivo", body: "Коли суб'єкт двох предикацій збігається або конструкція дозволяє контроль, infinitivo часто є природним способом упакувати другу предикацію.", examples: [ex("Quero viajar amanhã.", "Я хочу подорожувати завтра.", { purpose: "production" })] },
      { title: "Різні суб'єкти", body: "За різних суб'єктів часто потрібна finite completiva, але конкретний предикат може мати й інші моделі.", examples: [ex("Quero que os meus amigos venham.", "Я хочу, щоб мої друзі прийшли.", { purpose: "contrast" })] }
    ],
    examples: [
      ex("Acho que ele vem amanhã.", "Я думаю, що він прийде завтра.", { purpose: "production" }),
      ex("Não acredito que ele venha amanhã.", "Я не думаю / не вірю, що він прийде завтра.", { purpose: "contrast" }),
      ex("Quero que estudes mais.", "Я хочу, щоб ти більше вчився/вчилася.", { purpose: "production", variety: "PT" }),
      ex("Quero estudar mais.", "Я хочу більше вчитися.", { purpose: "contrast" }),
      ex("É possível que chova.", "Можливо, буде дощ.", { purpose: "comprehension" })
    ],
    mistakes: [
      mistake("ставити conjuntivo після будь-якого українського «що/щоб»", "аналізувати матричний предикат і модальність", "Португальський вибір indicativo/conjuntivo визначається конструкцією, а не прямим перекладом сполучника.", "predicted-l1-transfer", "high"),
      mistake("вважати infinitivo лише «скороченим перекладом» підрядного речення", "визначати співвідношення суб'єктів і контроль", "Infinitivo є окремою синтаксичною конструкцією зі своїми правилами.", "editorial", "high")
    ],
    ukrainian: "Українські «що» та «щоб» є корисними орієнтирами, але не калькою. Португальська використовує infinitivo там, де українська часто має особову форму, а вибір indicativo/conjuntivo залежить від семантики матричного предиката.",
    regional: "Основна система completivas є спільною. Окремі дієслівні моделі, personal infinitive та розподіл clitics можуть мати різну частотність у PT-BR та PT-PT; такі відмінності потрібно описувати конкретно.",
    sources: [
      { label: "Gramática do Português — Fundação Calouste Gulbenkian", url: "https://gulbenkian.pt/publications/gramatica-do-portugues-vol-iii/" },
      { label: "Ciberdúvidas — Infinitivo pessoal, ou impessoal?", url: "https://ciberduvidas.iscte-iul.pt/consultorio/perguntas/infinitivo-pessoal-ou-impessoal/30188" }
    ],
    reviewedAt: "2026-09-25"
  },
  {
    id: "clitic-clusters",
    slug: "clitic-clusters",
    category: "pronouns",
    titleUk: "Подвійні клітики: комбінації o/a/os/as + lhe/lhes",
    titlePt: "Combinação de pronomes clíticos",
    titleEn: "Clitic clusters",
    summary: "Як поєднуються два ненаголошені займенники та чому форми на кшталт mo, lho, vo-lo не зводяться до простого додавання.",
    aliases: ["подвійні клітики", "clitic clusters", "clitic combinations", "combinação de pronomes"],
    related: ["object-pronouns", "lhe-vs-o", "lhe-vs-o-a", "clitic-combinations", "clitic-placement", "prepositional-pronouns", "clitics-infinitive"],
    status: "draft", origin: "handwritten", depth: "high", ukrainianContrast: "high",
    intro: "Коли в одному дієслівному комплексі потрібно виразити непрямий і прямий об'єкт, португальська може мати комбінацію двох clitics. У нормативному письмовому PT-PT та історично формалізованих моделях зустрічаються форми на кшталт mo, to, lho, no-lo, vo-lo. Вони не є механічним записом двох незалежних займенників: відбуваються морфофонологічні зміни, а в сучасній PT-BR частина таких комбінацій значно менш продуктивна в живому мовленні.",
    definition: "Clitic cluster — послідовність двох ненаголошених займенникових форм, які реалізують дві аргументні ролі одного предикативного комплексу.",
    formation: "У традиційній системі комбінація непрямого clitic lhe/lhes або першо-/другоособових форм із прямим o/a/os/as може зазнавати контракції: me + o → mo, te + o → to, lhe + o → lho; форми з nos/vos також мають спеціальні реалізації. Після infinitivo/particípio та в різних позиціях діють додаткові правила. Тому таблицю треба вчити разом із синтаксичними умовами, а не як список довільних скорочень.",
    uses: [
      { title: "Два об'єкти", body: "Кластер виникає, коли предикат одночасно реалізує непрямий і прямий об'єкт у clitic-формі.", examples: [ex("Ele deu-mo ontem.", "Він дав мені це вчора.", { purpose: "comprehension", variety: "PT", register: "formal" })] },
      { title: "Морфофонологічна контракція", body: "Комбінація не зберігає дві повні форми; вони зливаються в окрему clitic форму.", examples: [ex("Ela disse-lho.", "Вона сказала це йому/їй.", { purpose: "comprehension", variety: "PT", register: "formal" })] },
      { title: "Регістр і сучасне вживання", body: "Здатність читача розпізнати такі форми важливіша за механічне продукування рідкісної книжної моделі. У сучасній PT-BR розгорнуті займенникові конструкції часто конкурують із кластерами.", examples: [ex("Eu dei o livro para ele.", "Я дав/дала книжку йому.", { purpose: "contrast", variety: "BR" })] }
    ],
    examples: [
      ex("Ele deu-mo ontem.", "Він дав мені це вчора.", { purpose: "comprehension", variety: "PT", register: "formal" }),
      ex("Ela disse-lho.", "Вона сказала це йому/їй.", { purpose: "comprehension", variety: "PT", register: "formal" }),
      ex("Quero dar-lho amanhã.", "Я хочу дати це йому/їй завтра.", { purpose: "comprehension", variety: "PT", register: "formal" })
    ],
    mistakes: [
      mistake("розставляти два clitics у довільному порядку", "вивчати дозволені комбінації як окрему морфосинтаксичну систему", "Порядок і форма clitic cluster мають граматичні обмеження.", "editorial", "high"),
      mistake("вважати mo = me + o без жодної морфологічної зміни", "розпізнавати mo як самостійну комбіновану форму", "Контракція змінює поверхневу форму й іноді фонетичну реалізацію.", "documented", "high"),
      mistake("переносити книжні PT-PT кластери як звичайну розмовну PT-BR модель", "маркувати різновид і регістр", "Розподіл clitic placement і кластерів сильно залежить від варіанту та каналу.", "predicted-l1-transfer", "high")
    ],
    ukrainian: "Українська виражає два об'єкти повнозначними або короткими займенниками без тотожної системи португальських clitic clusters. Тому форми mo/lho краще вчити як готові морфосинтаксичні одиниці, а потім розкладати їх на ролі, ніж намагатися перекладати кожен компонент окремо.",
    regional: "Кластери особливо важливі для читання формальної PT-PT. У PT-BR у сучасному усному мовленні багато таких конструкцій менш продуктивні, і значення часто виражається іншими займенниковими моделями. Це питання варіантності та регістру, а не простого «правильно/неправильно».",
    sources: [
      { label: "Ciberdúvidas — Infinitivo pessoal + pronome pessoal", url: "https://ciberduvidas.iscte-iul.pt/consultorio/perguntas/infinitivo-pessoal--pronome-pessoal/6162" },
      { label: "Gramática do Português — Fundação Calouste Gulbenkian", url: "https://gulbenkian.pt/publications/gramatica-do-portugues-vol-iii/" }
    ],
    reviewedAt: "2026-09-25"
  }
];
