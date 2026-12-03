import type { GrammarPage } from "../types";
import { ex, mistake, page } from "../helpers";

const GULBENKIAN_II = "https://gulbenkian.pt/publications/gramatica-do-portugues-vol-ii/";
const GULBENKIAN_III = "https://gulbenkian.pt/publications/gramatica-do-portugues-vol-iii/";
const CAMOES_PLE = "https://www.instituto-camoes.pt/activity/centro-virtual/referencial-camoes-ple";

export const pages: GrammarPage[] = [
  page({
    id: "exclamative-word-order", slug: "exclamative-word-order", category: "syntax",
    titleUk: "Порядок слів в окличних конструкціях", titlePt: "Ordem das palavras nas construções exclamativas", titleEn: "Word order in exclamative constructions",
    summary: "Як оклична інтерпретація взаємодіє з порядком компонентів і фокусом.",
    aliases: ["порядок слів в окличних", "exclamative word order", "ordem exclamativa"],
    related: ["exclamatives", "emphasis-focus", "information-structure", "word-order"],
    status: "draft", origin: "handwritten", depth: "high", ukrainianContrast: "high",
    intro: "Окличність у португальській не утворює одного обов'язкового шаблону перестановки слів і не вимагає автоматичної інверсії підмета та присудка. Вона може поєднуватися з базовим порядком слів, моделями que + іменна група, como + предикат, а також із винесенням компонента, який несе основний фокус. Порівнюйте повні конструкції й короткі еліптичні репліки; не виводьте порядок слів лише з українського перекладу.",
    definition: "Порядок слів в окличній конструкції — спосіб організувати компоненти висловлення так, щоб граматична структура й оклична інтерпретація разом виражали інтенсивність, оцінку або емоційну реакцію.",
    uses: [
      { title: "Базовий порядок без інверсії", body: "Оклична конструкція може зберігати звичайний порядок підмета й присудка. Інтенсивність кодує сама конструкційна модель та просодія, а не обов'язкова перестановка.", examples: [ex("Como estas crianças crescem!", "Як ростуть ці діти!"), ex("Como ele trabalha bem!", "Як добре він працює!")] },
      { title: "Que + іменна група", body: "Que dia tão bonito! зберігає звичайну структуру іменної групи: означення узгоджується з іменником. Сам факт початкової позиції que не означає, що все речення має інверсію.", examples: [ex("Que dia tão bonito!", "Який чудовий день!"), ex("Que lindas flores!", "Які гарні квіти!")] },
      { title: "Повна оцінна клауза", body: "У Que bom que estás aqui! оцінна частина передує залежній клаузі; друге que вводить її, а не є частиною першого que. Це не приклад механічної інверсії.", examples: [ex("Que bom que estás aqui!", "Як добре, що ти тут!")] },
      { title: "Фокус і винесення компонента", body: "Окличність може супроводжувати винесення оцінного компонента або фокусування, але конкретна структура залежить від конструкції. Не перетворюйте один приклад topicalization на універсальне правило порядку слів.", examples: [ex("O bem que se está aqui!", "Як тут добре!"), ex("Que bem que se está aqui!", "Як же тут добре!")] },
      { title: "Короткі еліптичні репліки", body: "Que pena! і Tão bonito! можуть бути самостійними репліками без вираженого дієслова. Їх не слід трактувати як доказ обов'язкового переміщення підмета або пропускати аналіз еліпсису.", examples: [ex("Que pena!", "Яка шкода!"), ex("Tão bonito!", "Такий гарний!")] }
    ],
    examples: [
      ex("Que dia tão bonito!", "Який чудовий день!", { purpose: "comprehension" }),
      ex("Como ele trabalha bem!", "Як добре він працює!", { purpose: "production" }),
      ex("Que bom que estás aqui!", "Як добре, що ти тут!", { purpose: "contrast" }),
      ex("O bem que se está aqui!", "Як тут добре!", { purpose: "comprehension" }),
      ex("Que lindas flores!", "Які гарні квіти!", { purpose: "production" })
    ],
    mistakes: [mistake("вважати, що окличне значення автоматично вимагає інверсії", "спочатку визначати окличну конструкцію, а потім аналізувати її порядок слів і фокус", "Окличність не зводиться до механічної перестановки підмета й присудка.", "predicted-l1-transfer", "medium")],
    ukrainian: "Українська теж використовує порядок слів, інтонацію та окремі окличні слова для виділення оцінки. Корисно переносити функціональну аналогію, але не припускати однакової синтаксичної схеми.",
    regional: "Оклична інтерпретація особливо залежить від інтонації й контексту; письмовий знак оклику передає лише частину цієї інформації.",
    sources: [{ label: "Fundação Calouste Gulbenkian — Gramática do Português, Vol. II", url: GULBENKIAN_II }, { label: "Fundação Calouste Gulbenkian — Gramática do Português, Vol. III", url: GULBENKIAN_III }, { label: "Camões — Referencial Camões PLE", url: CAMOES_PLE }]
  }),
  page({
    id: "imperative-softening-intensification", slug: "imperative-softening-intensification", category: "syntax",
    titleUk: "Пом'якшення та підсилення імператива", titlePt: "Atenuação e intensificação do imperativo", titleEn: "Imperative softening and intensification",
    summary: "Як форма наказу взаємодіє з ввічливістю, прямотою, частками та контекстом.",
    aliases: ["пом'якшення імператива", "підсилення імператива", "imperative softening", "imperative intensification"],
    related: ["imperative-affirmative", "speech-acts", "politeness", "register-and-directness"],
    status: "draft", origin: "handwritten", depth: "high", ukrainianContrast: "high",
    intro: "Імперативна форма сама по собі не визначає, наскільки наказ буде сприйнято як різкий, ввічливий або категоричний. На інтерпретацію впливають звертання, модальні й дискурсивні елементи, інтонація, соціальна дистанція та ситуація. Тому «пом'якшити імператив» не означає просто замінити одну граматичну форму іншою.",
    definition: "Пом'якшення або підсилення імператива — прагматичне налаштування директивного висловлення засобами граматики, лексики, дискурсу, інтонації та контексту.",
    uses: [
      { title: "Пом'якшене прохання", body: "Непряма конструкція або маркер ввічливості може зменшувати прямоту дії, яку мовець просить виконати.", examples: [ex("Por favor, espere um momento.", "Будь ласка, зачекайте хвилинку.")] },
      { title: "Підсилене спонукання", body: "Контекст, повтор, вигукова інтонація або додаткові елементи можуть робити директиву категоричнішою.", examples: [ex("Venha já!", "Ідіть сюди негайно!")] }
    ],
    examples: [ex("Por favor, espere um momento.", "Будь ласка, зачекайте хвилинку.", { purpose: "production" }), ex("Venha já!", "Ідіть сюди негайно!", { purpose: "comprehension" })],
    mistakes: [mistake("вважати ввічливість властивістю самої форми імператива", "розрізняти граматичну форму, прямоту директиви та прагматичний ефект", "Та сама імперативна форма може мати різну соціальну інтерпретацію залежно від контексту.", "predicted-l1-transfer", "high")],
    ukrainian: "В українській прямота наказу також залежить від звертання, «будь ласка», інтонації та ситуації. Тому українська інтуїція корисна для функції, але не для механічного вибору португальської форми.",
    regional: "Реалізація ввічливості та прямоти чутлива до регіону, соціальної дистанції й регістру; не слід трактувати одну модель як універсальну для всіх різновидів португальської.",
    sources: [
      { label: "Fundação Calouste Gulbenkian — Gramática do Português, Vol. III", url: GULBENKIAN_III },
      { label: "Camões — Referencial Camões PLE", url: CAMOES_PLE },
      { label: "Ciberdúvidas — Pontuação e interjeições", url: "https://ciberduvidas.iscte-iul.pt/consultorio/perguntas/pontuacao-e-interjeicoes/18421" },
      { label: "Ciberdúvidas — A pontuação nas interjeições", url: "https://ciberduvidas-ql.iscte-iul.pt/consultorio/perguntas/a-pontuacao-nas-interjeicoes/30793" },
      { label: "Ciberdúvidas — Maiúscula ou minúscula após interjeição?", url: "https://ciberduvidas.iscte-iul.pt/consultorio/perguntas/maiuscula-ou-minuscula-apos-interjeicao/31377" }
    ]
  }),
  page({
    id: "sentence-type-vs-speech-act", slug: "sentence-type-vs-speech-act", category: "syntax",
    titleUk: "Тип речення та мовленнєвий акт", titlePt: "Tipo de frase e ato de fala", titleEn: "Sentence type vs speech act",
    summary: "Чому форма розповідного, питального чи наказового речення не завжди дорівнює його комунікативній дії.",
    aliases: ["тип речення і мовленнєвий акт", "sentence type vs speech act", "tipo de frase e ato de fala"],
    related: ["sentence-basics", "speech-acts", "rhetorical-questions", "imperative-softening-intensification"],
    status: "draft", origin: "handwritten", depth: "high", ukrainianContrast: "high",
    intro: "Граматичний тип речення описує форму висловлення, а мовленнєвий акт — те, що мовець робить за допомогою висловлення в конкретному контексті. Питання може бути проханням, розповідне речення — наказом, а імператив — запрошенням. Для правильного аналізу ці рівні треба розділяти.",
    definition: "Тип речення — граматична класифікація висловлення; мовленнєвий акт — його комунікативна дія в контексті. Вони пов'язані, але не є тотожними.",
    uses: [
      { title: "Питання як прохання", body: "Питальна форма може використовуватися для непрямого прохання, коли відповідь як така не є головною метою.", examples: [ex("Pode fechar a janela?", "Можете зачинити вікно?")] },
      { title: "Розповідне як директива", body: "Розповідне речення в певному контексті може передавати очікування щодо дії.", examples: [ex("Você fecha a porta, por favor.", "Ви зачините двері, будь ласка.")] }
    ],
    examples: [ex("Pode fechar a janela?", "Можете зачинити вікно?", { purpose: "contrast" }), ex("Você fecha a porta, por favor.", "Ви зачините двері, будь ласка.", { purpose: "comprehension" })],
    mistakes: [mistake("визначати мовленнєвий акт лише за граматичним типом речення", "спочатку описувати форму, а потім визначати дію з урахуванням контексту", "Одна й та сама форма може реалізовувати різні комунікативні дії.", "predicted-l1-transfer", "high")],
    ukrainian: "Українська також використовує непрямі прохання й інші непрямі мовленнєві акти. Функціональна аналогія допомагає, але конкретні формули ввічливості й соціальні ефекти можуть відрізнятися.",
    regional: "Інтерпретація непрямих актів особливо залежить від контексту, інтонації, соціальної дистанції та регістру.",
    sources: [{ label: "Fundação Calouste Gulbenkian — Gramática do Português, Vol. III", url: GULBENKIAN_III }, { label: "Camões — Referencial Camões PLE", url: CAMOES_PLE }]
  }),
  page({
    id: "sentence-type-vs-intonation", slug: "sentence-type-vs-intonation", category: "syntax",
    titleUk: "Тип речення та інтонація", titlePt: "Tipo de frase e entoação", titleEn: "Sentence type vs intonation",
    summary: "Як граматична форма та просодія разом визначають інтерпретацію висловлення.",
    aliases: ["тип речення та інтонація", "sentence type vs intonation", "tipo de frase e entoação"],
    related: ["sentence-basics", "question-word-order", "exclamatives", "sentence-type-vs-speech-act"],
    status: "draft", origin: "handwritten", depth: "high", ukrainianContrast: "high",
    intro: "Інтонація не є просто усною версією розділового знака. Вона може впливати на те, чи висловлення звучить як запит, здивування, сумнів, підтвердження або інша дискурсивна дія. Граматичний тип створює структурну основу, а просодія допомагає її інтерпретувати.",
    definition: "Співвідношення типу речення та інтонації — взаємодія синтаксичної форми з просодичною організацією, яка впливає на комунікативну інтерпретацію.",
    uses: [
      { title: "Питальна інтонація", body: "Просодія може сигналізувати перевірку інформації, особливо в усному мовленні.", examples: [ex("Vais amanhã?", "Ти йдеш завтра?")] },
      { title: "Ехо та здивування", body: "Повторене слово з окремою інтонацією може стати реактивним перепитуванням.", examples: [ex("— Amanhã. — Amanhã?", "— Завтра. — Завтра?")] }
    ],
    examples: [ex("Vais amanhã?", "Ти йдеш завтра?", { purpose: "comprehension" }), ex("— Amanhã. — Amanhã?", "— Завтра. — Завтра?", { purpose: "contrast" })],
    mistakes: [mistake("вважати, що пунктуація повністю передає інтонацію", "розрізняти графічне оформлення та реальну просодичну реалізацію", "У письмі частину інтонаційної інформації доводиться відновлювати з контексту.", "predicted-l1-transfer", "medium")],
    ukrainian: "В українській інтонація також змінює інтерпретацію без обов'язкової зміни слів. Це добра функціональна аналогія, але конкретні просодичні контури не варто переносити механічно.",
    regional: "Просодія варіює між мовцями, регіонами та ситуаціями; письмові приклади не відтворюють повної інтонаційної структури.",
    sources: [{ label: "Fundação Calouste Gulbenkian — Gramática do Português, Vol. III", url: GULBENKIAN_III }, { label: "Camões — Referencial Camões PLE", url: CAMOES_PLE }]
  }),
  page({
    id: "sentence-type-vs-punctuation", slug: "sentence-type-vs-punctuation", category: "syntax",
    titleUk: "Тип речення та пунктуація", titlePt: "Tipo de frase e pontuação", titleEn: "Sentence type vs punctuation",
    summary: "Чому знак питання або оклику не є повним описом граматичного типу речення.",
    aliases: ["тип речення та пунктуація", "sentence type vs punctuation", "tipo de frase e pontuação"],
    related: ["sentence-basics", "punctuation", "question-word-order", "exclamatives"],
    status: "draft", origin: "handwritten", depth: "high", ukrainianContrast: "high",
    intro: "Пунктуація допомагає оформити висловлення на письмі, але граматичний тип речення визначається не лише знаком наприкінці. Питальне речення може мати різні структурні моделі, а окличність може передаватися і без окличного знака в неформальному цифровому письмі. Тому знак пунктуації не слід використовувати як єдиний діагностичний критерій.",
    definition: "Співвідношення типу речення та пунктуації — взаємодія граматичної структури з графічним оформленням, яке сигналізує читачеві про частину синтаксичної та прагматичної інтерпретації.",
    uses: [
      { title: "Питання", body: "Знак питання є стандартним графічним сигналом питального висловлення, але не описує всі його синтаксичні властивості.", examples: [ex("Quem vem amanhã?", "Хто прийде завтра?")] },
      { title: "Окличність", body: "Знак оклику може підсилювати окличну інтерпретацію, але її джерело не зводиться до самого знака. Вигук і наступне речення можна оформити як одну інтонаційну послідовність або як дві окремі репліки: Ah, que bom que vieste! / Ah! Que bom que vieste! Обидва варіанти трапляються в нормативному описі, але знак ! після автономного вигуку сильніше розділяє й підсилює реакцію; після коми продовження звучить менш експресивно. Після окремого ! наступне речення починається з великої літери.", examples: [ex("Que surpresa!", "Яка несподіванка!"), ex("Ah, que bom que vieste!", "А, як добре, що ти прийшов/прийшла!"), ex("Ah! Que bom que vieste!", "А! Як добре, що ти прийшов/прийшла!")] },
      { title: "Вигук і звертання", body: "Коми відокремлюють vocativo, але не ставляться між ó та іменем, коли ó є елементом звертання. Порівняйте окремий заклик Ei, João, espera! з Ó João, espera!; пунктуація відбиває різну структуру.", examples: [ex("Ei, João, espera!", "Гей, Жуан, зачекай!"), ex("Ó João, espera!", "О Жуане, зачекай!")] },
      { title: "Знак оклику й графічний стандарт", body: "У стандартній португальській орфографії використовують кінцевий знак !, а не іспанський початковий ¡. Знак ?! у неформальному письмі може передавати здивування з питанням, але не замінює синтаксичного аналізу.", examples: [ex("A sério?!", "Справді?!"), ex("Quem diria!", "Хто б міг подумати!")] }
    ],
    examples: [
      ex("Quem vem amanhã?", "Хто прийде завтра?", { purpose: "comprehension" }),
      ex("Que surpresa!", "Яка несподіванка!", { purpose: "production" }),
      ex("Ah, que bom que vieste!", "А, як добре, що ти прийшов/прийшла!", { purpose: "contrast" }),
      ex("Ah! Que bom que vieste!", "А! Як добре, що ти прийшов/прийшла!", { purpose: "contrast" }),
      ex("Ei, João, espera!", "Гей, Жуан, зачекай!", { purpose: "production" }),
      ex("Ó João, espera!", "О Жуане, зачекай!", { purpose: "contrast" })
    ],
    mistakes: [mistake("вважати знак ? або ! достатнім для граматичного аналізу", "спочатку визначати синтаксичну форму, а потім її графічне оформлення та прагматичний ефект", "Пунктуація сигналізує інтерпретацію, але не замінює граматичного опису.", "predicted-l1-transfer", "medium")],
    ukrainian: "Українська має подібний принцип: знак питання чи оклику важливий, але не визначає саму синтаксичну структуру. Спільність системи не означає повної тотожності правил оформлення.",
    regional: "Нормативні правила пунктуації залежать від писемного стандарту й жанру; цифрове неформальне письмо може використовувати додаткові стилістичні засоби.",
    sources: [{ label: "Fundação Calouste Gulbenkian — Gramática do Português, Vol. III", url: GULBENKIAN_III }, { label: "Camões — Referencial Camões PLE", url: CAMOES_PLE }]
  }),
  page({
    id: "illocutionary-force-and-grammatical-form", slug: "illocutionary-force-and-grammatical-form", category: "pragmatics",
    titleUk: "Іллокутивна сила та граматична форма", titlePt: "Força ilocutória e forma gramatical", titleEn: "Illocutionary force and grammatical form",
    summary: "Як граматична форма сигналізує комунікативну дію, але не визначає її повністю.",
    aliases: ["іллокутивна сила", "illocutionary force", "força ilocutória"],
    related: ["speech-acts", "sentence-type-vs-speech-act", "politeness", "register-and-directness"],
    status: "draft", origin: "handwritten", depth: "high", ukrainianContrast: "high",
    intro: "Іллокутивна сила описує, яку комунікативну дію виконує висловлення: запит, прохання, наказ, обіцянку, попередження тощо. Граматична форма часто дає підказку, але контекст може змінювати або уточнювати цю інтерпретацію. Для навчання корисно відділяти форму речення від дії мовця.",
    definition: "Іллокутивна сила — комунікативна дія, яку мовець здійснює висловленням; граматична форма є одним із засобів її кодування або сигналізації.",
    uses: [
      { title: "Директивна сила", body: "Імперативні та інші конструкції можуть спонукати адресата до дії.", examples: [ex("Feche a porta.", "Зачиніть двері.")] },
      { title: "Непрямий запит або прохання", body: "Питальна форма може мати директивну силу, якщо контекст робить прохання основною дією.", examples: [ex("Pode abrir a janela?", "Можете відчинити вікно?")] },
      { title: "Розповідна форма як непрямий акт", body: "Розповідне Está frio aqui. може бути простим повідомленням про температуру, скаргою або непрямим натяком на прохання зачинити вікно. Саме речення не кодує автоматично прохання: потрібні ситуація, адресат, спільне знання та інтонація.", examples: [ex("Está frio aqui.", "Тут холодно.")] }
    ],
    examples: [ex("Feche a porta.", "Зачиніть двері.", { purpose: "production" }), ex("Pode abrir a janela?", "Можете відчинити вікно?", { purpose: "contrast" }), ex("Está frio aqui.", "Тут холодно.", { purpose: "comprehension" })],
    mistakes: [mistake("ототожнювати граматичний тип із єдиною можливою іллокутивною силою", "визначати форму окремо від комунікативної дії та враховувати контекст", "Форма є сигналом, але інтерпретація іллокутивної сили залежить також від ситуації.", "predicted-l1-transfer", "high")],
    ukrainian: "Українська також має прямі й непрямі мовленнєві акти. Це дає сильну функціональну аналогію, але соціальна інтерпретація конкретних форм може не збігатися.",
    regional: "Іллокутивна інтерпретація чутлива до контексту, інтонації, соціальної дистанції та регістру; для конкретних форм потрібне окреме описання їхнього вживання.",
    sources: [{ label: "Fundação Calouste Gulbenkian — Gramática do Português, Vol. III", url: GULBENKIAN_III }, { label: "Camões — Referencial Camões PLE", url: CAMOES_PLE }]
  }),
  page({
    id: "grammaticalisation-of-discourse-functions", slug: "grammaticalisation-of-discourse-functions", category: "discourse",
    titleUk: "Граматикалізація дискурсивних функцій", titlePt: "Gramaticalização de funções discursivas", titleEn: "Grammaticalisation of discourse functions",
    summary: "Як повторювані дискурсивні функції можуть закріплюватися в граматичних або конструкційних моделях.",
    aliases: ["граматикалізація дискурсивних функцій", "grammaticalisation", "gramaticalização"],
    related: ["discourse-markers", "modal-particles", "sentence-type-vs-speech-act", "pragmatics-overview"],
    status: "draft", origin: "handwritten", depth: "high", ukrainianContrast: "high",
    intro: "Дискурсивні значення не завжди залишаються вільними прагматичними ефектами. У мовній системі певні повторювані моделі можуть закріплюватися як конструкції з передбачуваною функцією, а лексичні елементи можуть набувати граматичних або дискурсивних властивостей. Для довідника важливо не називати будь-яке часте дискурсивне вживання граматикалізацією: це окреме історичне й функціональне твердження.",
    definition: "Граматикалізація — процес, за якого мовна одиниця або конструкція набуває більш граматизованої функції та/або втрачає частину первісної лексичної автономності; дискурсивні функції можуть бути частиною такого процесу.",
    uses: [
      { title: "Конструкційне закріплення", body: "Повторюваний контекст може сприяти тому, що певна форма сприймається як усталена конструкція з окремою функцією.", examples: [ex("Tomara que corra tudo bem.", "Хотілося б, щоб усе добре склалося.")] },
      { title: "Від лексичного дієслова до дискурсивного маркера", body: "Порівняйте буквальне Olha o carro! («Подивися на машину!») з дискурсивним Olha, não sei. («Слухай / знаєш, я не знаю»). Дослідження португальського olha описує шлях від лексичного імператива до маркера керування взаємодією; це конкретний історико-функціональний випадок, а не універсальна схема для всіх маркерів.", examples: [ex("Olha, não sei.", "Слухай, я не знаю.")] },
      { title: "Поліфункціональність і нелінійні траєкторії", body: "Історія aliás показує, що дискурсивний маркер може мати кілька функцій і не обов'язково проходити один простий лінійний шлях граматикалізації. Синхронне значення, історичне походження та ступінь граматизації треба описувати окремо.", examples: [ex("Aliás, queria perguntar-te uma coisa.", "До речі, я хотів/хотіла тебе дещо запитати.")] },
      { title: "Дискурсивна спеціалізація", body: "Елементи, що походять із лексичних або граматичних ресурсів, можуть виконувати спеціалізовані організаційні функції в дискурсі.", examples: [ex("Enfim, vamos continuar.", "Зрештою, продовжімо.")] }
    ],
    examples: [ex("Tomara que corra tudo bem.", "Хотілося б, щоб усе добре склалося.", { purpose: "comprehension" }), ex("Enfim, vamos continuar.", "Зрештою, продовжімо.", { purpose: "contrast" }), ex("Olha, não sei.", "Слухай, я не знаю.", { purpose: "contrast" }), ex("Aliás, queria perguntar-te uma coisa.", "До речі, я хотів/хотіла тебе дещо запитати.", { purpose: "comprehension" })],
    mistakes: [mistake("називати будь-яку прагматичну функцію граматикалізацією", "відрізняти синхронну функцію конструкції від історичного процесу її формування", "Граматикалізація — спеціалізований термін, який не слід використовувати як синонім «часто вживається в дискурсі».", "predicted-l1-transfer", "high")],
    ukrainian: "В українській також є усталені дискурсивні конструкції, але історію й ступінь граматикалізації конкретної португальської моделі не можна виводити з українського відповідника.",
    regional: "Ця тема потребує особливо обережного розмежування синхронної варіативності та діахронічного процесу. Конкретні твердження про етапи граматикалізації слід підтверджувати історичними або спеціалізованими джерелами.",
    sources: [{ label: "Fundação Calouste Gulbenkian — Gramática do Português, Vol. III", url: GULBENKIAN_III }, { label: "Fagard — É vida, olha…: Imperatives as discourse markers and grammaticalization paths in Romance", url: "https://doi.org/10.1075/lic.10.2.07fag" }, { label: "Lopes — Aliás: A contribution to the study of a Portuguese discourse marker", url: "https://doi.org/10.1093/acprof:oso/9780199681600.003.0011" }, { label: "Mendes & Lejeune — Discourse markers in Portuguese", url: "https://doi.org/10.1515/9783110711202-019" }, { label: "Camões — Referencial Camões PLE", url: CAMOES_PLE }]
  })
,

  {
    id:"hortative-exhortative",slug:"hortative-exhortative",category:"syntax",titleUk:"Хортативні й закличні конструкції",titlePt:"Construções hortativas e exortativas",titleEn:"Hortative and exhortative constructions",summary:"vamos + infinitivo та інші способи залучити співрозмовника до спільної дії.",aliases:["хортатив","заклик","hortative","vamos começar"],related:["imperative-affirmative","speech-acts","sentence-type-vs-speech-act"],depth:"high",status:"draft",
    intro:"Хортативні конструкції спонукають мовця та адресата до спільної дії. Типова модель — vamos + infinitivo: Vamos começar! Вона відрізняється від буквального руху ir + місце (Vamos ao mercado). Формули vamos ver або vamos dizer можуть також виконувати дискурсивну функцію; аналізуйте контекст, інтонацію та те, чи справді пропонується спільна дія.",
    formulas:[{label:"Спільна дія",pattern:"vamos + infinitive",note:"Vamos começar; Vamos resolver isto."},{label:"Дискурсивна формула",pattern:"vamos ver / vamos dizer",note:"Може організовувати розмову, а не позначати буквальний рух."}],
    examples:[ex("Vamos começar pela primeira questão.","Почнімо з першого питання."),ex("Vamos resolver isto juntos.","Розв’яжімо це разом."),ex("Vamos ao mercado depois.","Підемо потім на ринок.",{note:"Буквальне переміщення."}),ex("Vamos ver o que acontece.","Подивімося, що станеться.",{note:"Спільна дія або дискурсивна формула залежно від контексту."})],
    markers:["vamos + infinitivo","vamos lá","vamos ver","vamos dizer"],mistakes:[mistake("Treating every vamos + infinitive as literal movement","Check for a destination and inclusive action","Vamos começar — спонукання; vamos ao mercado — рух." )],
    ukrainian:"Українське «почнімо», «зробімо це разом» близьке за функцією. Не перекладайте кожне vamos як «ходімо»: воно може бути хортативом або дискурсивним маркером.",
    sources:[{label:"Travis & Silveira — Hortative constructions in spoken Brazilian Portuguese",url:"https://doi.org/10.1017/S0954394523000124"}]
  },
  {
    id:"directive-constructions",slug:"directive-constructions",category:"syntax",titleUk:"Прямі й непрямі директивні конструкції",titlePt:"Construções diretivas diretas e indiretas",titleEn:"Direct and indirect directive constructions",summary:"Імперативи, питання й умовні формули як способи спонукати адресата до дії.",aliases:["директивні конструкції","directives","непрямі прохання"],related:["speech-acts","politeness","imperative-softening-intensification"],depth:"high",status:"draft",
    intro:"Директиви спрямовані на те, щоб адресат виконав дію. Пряма директива може використовувати імператив; непряма — питання, умовну конструкцію або формулу бажання. Непрямота часто пом’якшує тиск, але її ефект залежить від контексту, стосунків і просодії.",
    formulas:[{label:"Пряма",pattern:"imperative",note:"Fecha a porta, por favor."},{label:"Питальна непряма",pattern:"Pode / Podia + infinitive?",note:"Pode fechar a porta?; Podia ajudar-me?"},{label:"Формальна",pattern:"Gostaria que + subjunctive",note:"Gostaria que enviasse o documento."}],
    examples:[ex("Fecha a porta, por favor.","Зачини двері, будь ласка."),ex("Pode fechar a porta?","Можете зачинити двері?"),ex("Podia enviar-me o ficheiro?","Чи не могли б ви надіслати мені файл?",{register:"formal"}),ex("Gostaria que confirmasse a receção.","Я хотів/хотіла б, щоб ви підтвердили отримання.",{register:"formal"})],
    markers:["por favor","pode","podia","gostaria que","seria possível"],mistakes:[mistake("Assuming every question seeks information","Check whether the expected response is an action","Pode fechar a porta? може бути непрямим проханням."),mistake("Assuming indirect directives are always polite","Check context, urgency and social relation","Непряме формулювання може бути наполегливим або іронічним.")],
    ukrainian:"Українські «зачини двері», «можеш зачинити?», «чи не могли б ви…» мають функціональні відповідники. Питальна форма не гарантує, що мовець запитує саме про можливість."
  },
  {
    id:"affirmative-marked-declaratives",slug:"affirmative-marked-declaratives",category:"syntax",titleUk:"Стверджувальна полярність і марковані розповідні речення",titlePt:"Polaridade afirmativa e frases declarativas marcadas",titleEn:"Affirmative polarity and marked declaratives",summary:"Ствердження, підсилення, топікалізація й контрастивний фокус.",aliases:["стверджувальна полярність","марковані розповідні речення","affirmative polarity","marked declaratives"],related:["negation-nao","word-order","information-structure","emphasis-focus"],depth:"advanced",status:"draft",
    intro:"Полярність протиставляє ствердження й заперечення. Немарковане ствердження має звичайну форму A Ana trabalha. Підсилення (sim, mesmo, de facto) не створює нової полярності. Марковане розповідне речення може винести тему на початок або виділити контрастивний фокус: Esse livro, a Ana já o leu; Foi a Ana que comprou o livro. Маркованість не означає неграматичність.",
    formulas:[{label:"Ствердження",pattern:"subject + affirmative predicate",note:"A Ana trabalha."},{label:"Топікалізація",pattern:"TOPIC + clause / resumptive pronoun",note:"Esse livro, a Ana já o leu."},{label:"Фокус",pattern:"Foi + focused constituent + que",note:"Foi a Ana que comprou o livro."}],
    examples:[ex("A Ana trabalha em Lisboa.","Ана працює в Лісабоні."),ex("Sim, eu confirmei a reunião.","Так, я підтвердив/підтвердила зустріч."),ex("Esse livro, a Ana já o leu.","Цю книжку Ана вже прочитала."),ex("Foi a Ana que comprou o livro.","Саме Ана купила книжку.")],
    markers:["sim","mesmo","de facto","foi X que","esse livro"],mistakes:[mistake("Treating emphasis as a separate polarity value","Separate polarity from focus and emphasis","Підсилене ствердження лишається ствердженням."),mistake("Calling every non-SVO order an error","Check topic/focus and discourse context","Маркований порядок може бути граматичним і прагматично мотивованим.")],
    ukrainian:"Українська має вільніший порядок слів і часто маркує тему інтонацією. У португальській винесення компонента має специфічні синтаксичні й дискурсивні умови."
  },
  {
    id:"sentence-type-variation-pt-br-pt-pt",slug:"sentence-type-variation-pt-br-pt-pt",category:"syntax",titleUk:"Типи речень у PT-BR та PT-PT",titlePt:"Variação dos tipos de frase no PT-BR e no PT-PT",titleEn:"Sentence-type variation across varieties",summary:"Порівняння питань, директив, займенникового порядку й просодії.",aliases:["PT-BR PT-PT типи речень","sentence type variation"],related:["pt-br-pt-pt","questions-br-pt","imperative-affirmative","sentence-type-vs-speech-act"],depth:"advanced",status:"draft",
    intro:"Типи речень мають спільні функції в PT-BR і PT-PT, але відрізняються частотність конструкцій, порядок займенників, формули звертання та просодична реалізація. Порівнюйте конкретні конструкції, а не робіть висновок, що кожен різновид однорідний. Регіон, соціальна група, жанр і темп мовлення можуть змінювати картину.",
    formulas:[{label:"Порівняння",pattern:"same function + variety-labelled form",note:"Порівнюйте синтаксис, звертання, клитики й інтонацію."}],
    examples:[ex("Tu vais amanhã?","Ти йдеш завтра?",{variety:"PT"}),ex("Você vai amanhã?","Ти йдеш завтра?",{variety:"BR"}),ex("Diz-me a verdade.","Скажи мені правду.",{variety:"PT"}),ex("Me diz a verdade.","Скажи мені правду.",{variety:"BR",register:"spoken"})],
    markers:["tu","você","vocês","clitic placement","question contour"],mistakes:[mistake("Treating PT-BR and PT-PT as internally uniform","Label region, register and channel","Обидва різновиди мають внутрішню варіативність."),mistake("Using one example to claim a categorical regional rule","Require multiple sources and usage evidence","Один приклад не доводить абсолютної межі.")],
    ukrainian:"Українська не має прямого відповідника соціальному розподілу tu/você та регіональним моделям клитиків. Фіксуйте функцію, форму звертання й різновид разом."
  },
];
