import type { GrammarPage } from "../types";
import { ex, mistake, page } from "../helpers";

const GULBENKIAN_II = "https://gulbenkian.pt/publications/gramatica-do-portugues-vol-ii/";
const GULBENKIAN_III = "https://gulbenkian.pt/publications/gramatica-do-portugues-vol-iii/";
const CAMOES_PLE = "https://www.instituto-camoes.pt/activity/centro-virtual/referencial-camoes-ple";

export const pages: GrammarPage[] = [
  page({
    id: "emphatic-affirmation",
    slug: "emphatic-affirmation",
    category: "syntax",
    titleUk: "Підсилене ствердження",
    titlePt: "Afirmação enfática",
    titleEn: "Emphatic affirmation",
    summary: "Як підсилити позитивну полярність, особливо всупереч попередньому запереченню або сумніву.",
    aliases: ["підсилене ствердження", "emphatic affirmation", "afirmação enfática", "verb reduplication"],
    related: ["emphasis-focus", "sim-nao-emphasis", "questions-yesno", "biased-polar-questions", "minimal-answers"],
    status: "draft", origin: "handwritten", depth: "high", ukrainianContrast: "high",
    intro: "Емфатичне ствердження не просто повідомляє, що пропозиція істинна: воно підсилює позитивну полярність, часто всупереч попередньому запереченню або негативному очікуванню. Португальська використовує кілька стратегій, але їх не можна зводити до одного універсального слова чи правила. Особливо важливо відрізняти контрастивне sim від синтаксичного повторення дієслова, яке має вузькі обмеження за різновидом.",
    definition: "Підсилене ствердження — висловлення або відповідь із підсиленою позитивною полярністю, що виражає наполегливе підтвердження чи незгоду з попереднім негативним висловленням або припущенням.",
    uses: [
      { title: "Контрастивне sim", body: "sim може фокусувати ствердження на певному складнику або протиставляти його альтернативі. Це не те саме, що нейтральна самостійна відповідь Sim на питання.", examples: [ex("Ele sim veio.", "Він-то якраз прийшов."), ex("Café eu não bebo. Chá sim.", "Каву я не п'ю. А чай — так.")] },
      { title: "Повторення дієслова в PT-PT", body: "У європейській португальській особова форма дієслова може повторюватися наприкінці тієї самої інтонаційної фрази. Така конструкція виражає підсилене ствердження всупереч негативному очікуванню або попередньому запереченню; це не звичайне повторення двох речень і не модель, яку слід переносити на PT-BR.", examples: [ex("— O João não comprou o carro, pois não? — Comprou, comprou.", "— Жуан не купив машину, чи не так? — Ні, купив-таки.", { variety: "PT" }), ex("O João comprou o carro, comprou.", "Жуан таки купив машину.", { variety: "PT" })] },
      { title: "Відмінність між різновидами", body: "Повторення особової форми дієслова як граматичний засіб емфатичного ствердження описане для PT-PT і не є такою самою продуктивною стратегією PT-BR. Для бразильського різновиду розглядайте інші засоби, зокрема контрастивне sim та повторні/розгорнуті відповіді.", examples: [ex("Vou, sim.", "Я таки піду.", { variety: "BR" })] }
    ],
    examples: [
      ex("— O João não comprou o carro, pois não? — Comprou, comprou.", "— Жуан не купив машину, чи не так? — Ні, купив-таки.", { purpose: "contrast", variety: "PT" }),
      ex("O João comprou o carro, comprou.", "Жуан таки купив машину.", { purpose: "contrast", variety: "PT" }),
      ex("Ele sim veio.", "Він-то якраз прийшов.", { purpose: "contrast" })
    ],
    mistakes: [
      mistake("переносити повтор дієслова PT-PT у PT-BR як універсальне правило", "маркувати повтор дієслова як різновидно обмежену стратегію", "Синтаксична редуплікація особової форми має окремі обмеження та не є загальнопортугальською моделлю.", "predicted-l1-transfer", "high"),
      mistake("вважати будь-яке sim нейтральною відповіддю «так»", "розрізняти відповідь на полярне питання та контрастивний фокус sim", "Позиція й дискурсивна функція sim впливають на інтерпретацію.", "editorial", "medium"),
      mistake("плутати емфатичне повторення дієслова з повтором цілої репліки", "перевіряти інтонаційну єдність і контекст заперечення", "Синтаксична редуплікація не тотожна двом окремим повтореним реченням.", "editorial", "high")
    ],
    ukrainian: "Українські «таки», «саме», «же», «авжеж» та повтор дієслова можуть передавати частину емфатичних функцій. Але не кожна частка відповідає sim, а португальське дієслівне повторення PT-PT має окрему синтаксичну структуру.",
    regional: "Відмінність щодо дієслівної редуплікації сформульовано вузько: вона засвідчена для PT-PT, але не переноситься на PT-BR. Інші стратегії підсилення залежать від конструкції, просодії та розмовного контексту.",
    brPt: "PT-PT допускає емфатичне повторення особової форми дієслова у відповідному контексті. Для PT-BR не використовуйте це як продуктивну граматичну модель; описуйте окремо контрастивне sim та дієслівні/розгорнуті відповіді.",
    sources: [
      { label: "Mary A. Kato, Ana Maria Martins & Jairo Nunes — The Syntax of Portuguese, Chapter 7: Affirmation, Negation, and yes/no Questions and Answers", url: "https://www.cambridge.org/core/books/abs/syntax-of-portuguese/affirmation-negation-and-yesno-questions-and-answers/61259157C530EA23AD2B4869C1A8A044" },
      { label: "Ana Maria Martins — Emphatic Verb Reduplication in European Portuguese", url: "https://www.meertens.knaw.nl/projecten/edisyn/Online_proceedings/Paper_Martins.pdf" }
    ]
  }),
  page({
    id: "biased-polar-questions",
    slug: "biased-polar-questions",
    category: "syntax",
    titleUk: "Полярні питання з очікуваною відповіддю",
    titlePt: "Perguntas polares orientadas",
    titleEn: "Biased polar questions",
    summary: "Як контекст, заперечення та просодія сигналізують очікування мовця щодо відповіді так/ні.",
    aliases: ["питання з очікуваною відповіддю", "biased polar questions", "perguntas polares orientadas"],
    related: ["questions-yesno", "question-negation", "question-tags", "emphatic-affirmation", "minimal-answers"],
    status: "draft", origin: "handwritten", depth: "high", ukrainianContrast: "high",
    intro: "Полярне питання може бути нейтральним запитом про істинність пропозиції або сигналізувати, що мовець очікує певну відповідь, дивується чи перевіряє попереднє припущення. Таке очікування називають bias; воно не є окремою морфологічною формою питання і не виводиться механічно лише з наявності não. Важливі контекст, інтонація, попередній дискурс і тип мовленнєвої дії.",
    definition: "Biased polar question — полярне питання, інтерпретація якого орієнтована на один із можливих полюсів відповіді через контекст, просодію або граматичне оформлення, зокрема заперечення.",
    uses: [
      { title: "Негативне питання з очікуванням", body: "Негативна полярна форма може орієнтувати питання на очікувану відповідь, але конкретний полюс та сила очікування залежать від контексту. Не тлумачте кожне питання з não як недовіру або як вимогу відповісти «ні».", examples: [ex("Você não vem amanhã?", "Ти завтра не прийдеш?", { variety: "BR" }), ex("Ainda não acabaste?", "Ти ще не закінчив/закінчила?", { variety: "PT" })] },
      { title: "Нейтральне питання проти орієнтованого", body: "Порівнюйте питання з урахуванням попереднього дискурсу. Одна й та сама граматична форма може бути нейтральною перевіркою факту в одному контексті й виражати здивування або очікування в іншому.", examples: [ex("Você vem amanhã?", "Ти завтра прийдеш?", { variety: "BR" }), ex("Você não vem amanhã?", "Ти завтра не прийдеш?", { variety: "BR" })] },
      { title: "Не плутайте з питальними хвостиками", body: "Хвостики на кшталт não é? або pois não? додають окремий компонент підтвердження. Biased polar question може не мати хвостика: очікування виражається загальною конструкцією та контекстом." }
    ],
    examples: [
      ex("Você não vem amanhã?", "Ти завтра не прийдеш?", { purpose: "comprehension", variety: "BR" }),
      ex("Ainda não acabaste?", "Ти ще не закінчив/закінчила?", { purpose: "contrast", variety: "PT" }),
      ex("Você vem amanhã?", "Ти завтра прийдеш?", { purpose: "contrast", variety: "BR" })
    ],
    mistakes: [
      mistake("вважати кожне негативне питання biased polar question з фіксованою очікуваною відповіддю", "перевіряти контекст, просодію та попередню репліку", "Наявність não сама по собі не визначає прагматичний bias.", "predicted-l1-transfer", "high"),
      mistake("ототожнювати biased polar question із question tag", "відрізняти орієнтоване полярне питання від доданого хвостика підтвердження", "Питальне очікування може бути закодоване без окремого тегового компонента.", "editorial", "medium")
    ],
    ukrainian: "Українське «Ти ж завтра не прийдеш?» часто саме по собі сигналізує очікування або припущення. Португальською цю функцію не можна перекладати механічним додаванням частки: потрібно враховувати полярність, інтонацію та ситуацію.",
    regional: "Приклади PT-BR і PT-PT ілюструють спільну можливість орієнтованих полярних питань, а не жорстку відмінність між різновидами. Частотність і природність конкретних форм залежать від регіону, регістру та мовленнєвої дії.",
    brPt: "Негативні полярні питання з орієнтацією на відповідь описані для PT-BR; зіставлення з PT-PT потребує врахування просодії й конкретної конструкції. Не перетворюйте приклад Você não vem amanhã? на універсальне правило для всіх ситуацій.",
    sources: [
      { label: "Mary A. Kato, Ana Maria Martins & Jairo Nunes — The Syntax of Portuguese, Chapter 7: Affirmation, Negation, and yes/no Questions and Answers", url: "https://www.cambridge.org/core/books/abs/syntax-of-portuguese/affirmation-negation-and-yesno-questions-and-answers/61259157C530EA23AD2B4869C1A8A044" }
    ]
  }),
  page({
    id: "minimal-yes-no-answers",
    slug: "minimal-yes-no-answers",
    category: "syntax",
    titleUk: "Короткі відповіді на питання так/ні",
    titlePt: "Respostas mínimas a perguntas de sim/não",
    titleEn: "Minimal answers to yes/no questions",
    summary: "Альтернативна каталогова назва єдиного довідника про мінімальні відповіді: minimal-answers.",
    aliases: ["короткі відповіді так/ні", "minimal answers", "respostas mínimas"],
    related: ["minimal-answers", "questions-yesno", "negation-nao"],
    status: "draft", origin: "handwritten", depth: "medium", ukrainianContrast: "high",
    intro: "Цей каталоговий запис збережено для сумісності пошуку та старих посилань. Єдиний повний довідник про відповіді sim/não, повтор дієслова та негативні полярні питання — minimal-answers. Використовуйте його як канонічну сторінку; цей запис не описує окрему граматичну систему.",
    definition: "Альтернативна назва теми мінімальних відповідей; основний зміст зосереджено в сторінці minimal-answers.",
    uses: [
      { title: "Канонічний довідник", body: "Перейдіть до minimal-answers для повного пояснення часток sim/não, відповідей повтором дієслова та контексту негативних питань.", examples: [ex("— Não vais sair? — Vou.", "— Ти не підеш? — Піду.")] }
    ],
    examples: [ex("— Vais sair? — Vou.", "— Ти підеш? — Піду.")],
    mistakes: [
      mistake("сприймати цей запис як окрему систему відповідей", "використовувати minimal-answers як єдиний повний довідник", "Два каталогові ідентифікатори не означають двох різних граматичних явищ.", "editorial", "medium")
    ],
    ukrainian: "Це альтернативний маршрут до тієї самої теми, а не окреме правило.",
    regional: "Варіантність відповідей описано в канонічному довіднику minimal-answers.",
    sources: [
      { label: "Mary A. Kato, Ana Maria Martins & Jairo Nunes — The Syntax of Portuguese, Chapter 7: Affirmation, Negation, and yes/no Questions and Answers", url: "https://www.cambridge.org/core/books/abs/syntax-of-portuguese/affirmation-negation-and-yesno-questions-and-answers/61259157C530EA23AD2B4869C1A8A044" }
    ]
  }),
  page({
    id: "definite-null-subjects",
    slug: "definite-null-subjects",
    category: "syntax",
    titleUk: "Означені нульові підмети",
    titlePt: "Sujeitos nulos definidos",
    titleEn: "Definite null subjects",
    summary: "Невиражений підмет із конкретним, відновлюваним із контексту референтом.",
    aliases: ["означений нульовий підмет", "definite null subject", "sujeito nulo definido"],
    related: ["null-subject", "subject-pronouns", "subject-placement", "discourse-reference"],
    status: "draft", origin: "handwritten", depth: "high", ukrainianContrast: "high",
    intro: "Нульовий підмет не обов'язково означає «невідомий виконавець». Якщо контекст дозволяє однозначно або достатньо надійно відновити конкретного учасника, підмет може не мати явної займенникової форми.",
    definition: "Означений нульовий підмет — невиражений підмет із конкретним референтом, який відновлюється з граматичного або дискурсивного контексту.",
    uses: [
      { title: "Відновлення з попередньої репліки", body: "Після називання особи її займенник часто не потрібно повторювати.", examples: [ex("A Ana chegou. Foi direto para casa.", "Ана прийшла. Вона одразу пішла додому.")] },
      { title: "Відновлення з форми дієслова й контексту", body: "Особова форма дієслова та попередній контекст разом допомагають встановити референт.", examples: [ex("Chegámos cedo. Depois fomos jantar.", "Ми прийшли рано. Потім пішли вечеряти.")] }
    ],
    examples: [
      ex("O João telefonou e pediu ajuda.", "Жуан зателефонував і попросив допомоги.", { purpose: "production" }),
      ex("Chegámos cedo e esperámos.", "Ми прийшли рано й чекали.", { purpose: "comprehension" })
    ],
    mistakes: [
      mistake("вважати, що кожен португальський підмет має бути виражений займенником", "спочатку перевіряти, чи референт уже відновлюється з контексту", "Португальська допускає нульові підмети в системі, де займенникове вираження підмета не є обов'язковим у кожному реченні.", "predicted-l1-transfer", "high")
    ],
    ukrainian: "Українська також часто опускає займенниковий підмет, тому це зона часткового збігу. Водночас не слід переносити українську свободу опущення на всі португальські конструкції та різновиди.",
    regional: "Розподіл нульових і явних підметів залежить від інформаційної структури, контрасту, займенникової системи та різновиду португальської.",
    sources: [
      { label: "Fundação Calouste Gulbenkian — Gramática do Português, Vol. II", url: GULBENKIAN_II },
      { label: "Fundação Calouste Gulbenkian — Gramática do Português, Vol. III", url: GULBENKIAN_III }
    ]
  }),
  page({
    id: "indefinite-null-subjects",
    slug: "indefinite-null-subjects",
    category: "syntax",
    titleUk: "Неозначені нульові підмети",
    titlePt: "Sujeitos nulos indefinidos",
    titleEn: "Indefinite null subjects",
    summary: "Невиражені підмети з неідентифікованим або узагальненим референтом.",
    aliases: ["неозначений нульовий підмет", "indefinite null subject", "sujeito nulo indefinido"],
    related: ["null-subject", "null-and-expletive-subjects", "se-impersonal", "impersonal-constructions"],
    status: "draft", origin: "handwritten", depth: "high", ukrainianContrast: "high",
    intro: "Нульовий підмет може бути не конкретним, а неозначеним: мовець не називає або не може назвати виконавця, але структура речення все одно допускає інтерпретацію «хтось/люди/вони». Це треба відрізняти від означеного нульового підмета та від безособових конструкцій без семантичного підмета.",
    definition: "Неозначений нульовий підмет — невиражений суб'єктний референт, який інтерпретується як невизначена або узагальнена множина осіб.",
    uses: [
      { title: "Невизначені виконавці", body: "Контекст може залишати виконавця невідомим, не вимагаючи явного займенника.", examples: [ex("Bateram à porta.", "Хтось постукав у двері.")] },
      { title: "Узагальнене людське значення", body: "Деякі конструкції допускають узагальнену інтерпретацію без називання групи людей.", examples: [ex("Dizem que vai chover.", "Кажуть, що буде дощ.")] }
    ],
    examples: [
      ex("Disseram-me que o museu fechou.", "Мені сказали, що музей закрився.", { purpose: "comprehension" }),
      ex("Bateram à porta durante a noite.", "Уночі хтось постукав у двері.", { purpose: "production" })
    ],
    mistakes: [
      mistake("називати кожен невиражений людський виконавець безособовим", "відрізняти неозначений референт від конструкцій без семантичного підмета", "Неозначеність референта та відсутність семантичного підмета — різні властивості.", "predicted-l1-transfer", "high")
    ],
    ukrainian: "Українська також використовує неозначено-особові речення й опущення підмета, але португальські моделі не зводяться до прямого перекладу українським «кажуть» або «хтось».",
    regional: "Розподіл між нульовим підметом, явним займенником, 3-й особою множини та безособовими моделями залежить від конструкції й різновиду.",
    sources: [
      { label: "Fundação Calouste Gulbenkian — Gramática do Português, Vol. II", url: GULBENKIAN_II },
      { label: "Fundação Calouste Gulbenkian — Gramática do Português, Vol. III", url: GULBENKIAN_III }
    ]
  }),
  page({
    id: "expletive-null-subjects",
    slug: "expletive-null-subjects",
    category: "syntax",
    titleUk: "Експлетивні нульові підмети",
    titlePt: "Sujeitos nulos expletivos",
    titleEn: "Expletive null subjects",
    summary: "Нульові суб'єктні позиції в конструкціях, де немає референтного семантичного підмета.",
    aliases: ["експлетивний нульовий підмет", "expletive null subject", "sujeito nulo expletivo"],
    related: ["null-and-expletive-subjects", "null-subject", "haver", "existential", "impersonal-constructions"],
    status: "draft", origin: "handwritten", depth: "high", ukrainianContrast: "high",
    intro: "Експлетивний підмет не позначає окремого учасника ситуації. У португальській частина конструкцій, які в інших мовах можуть вимагати формального займенника, допускає нульову суб'єктну позицію. Тому відсутність слова в позиції підмета не завжди означає опущення референтної особи.",
    definition: "Експлетивний нульовий підмет — структурно передбачувана, але фонетично невиражена суб'єктна позиція без конкретного референта.",
    uses: [
      { title: "Погодні конструкції", body: "Погодні предикати не потребують називання учасника на кшталт «він».", examples: [ex("Está a chover.", "Іде дощ.")] },
      { title: "Безособові та екзистенційні моделі", body: "У деяких конструкціях відсутність референтного підмета є частиною самої граматичної організації.", examples: [ex("Há muita gente aqui.", "Тут багато людей.")] }
    ],
    examples: [
      ex("Está frio hoje.", "Сьогодні холодно.", { purpose: "comprehension" }),
      ex("Há um problema.", "Є проблема.", { purpose: "production" })
    ],
    mistakes: [
      mistake("вигадувати займенник він/вона там, де португальська конструкція його не має", "визначати, чи є в реченні референтний суб'єкт узагалі", "Експлетивна позиція не має такого самого референта, як особовий займенник.", "predicted-l1-transfer", "high")
    ],
    ukrainian: "Українська також допускає безособові речення без займенникового підмета, тому прямий перенос займенника з англійської чи іншої мови тут особливо оманливий.",
    regional: "Експлетивні та безособові конструкції треба аналізувати разом із конкретним предикатом; не всі формально безпідметові речення мають однакову синтаксичну структуру.",
    sources: [
      { label: "Fundação Calouste Gulbenkian — Gramática do Português, Vol. II", url: GULBENKIAN_II },
      { label: "Fundação Calouste Gulbenkian — Gramática do Português, Vol. III", url: GULBENKIAN_III }
    ]
  }),
  page({
    id: "secondary-stress",
    slug: "secondary-stress",
    category: "spelling",
    titleUk: "Вторинний наголос",
    titlePt: "Acento secundário",
    titleEn: "Secondary stress",
    summary: "Другорядний ритмічний наголос у багатоскладових португальських словах і висловленнях.",
    aliases: ["вторинний наголос", "secondary stress", "acento secundário"],
    related: ["stress", "stress-phonology", "accentuation-advanced"],
    status: "draft", origin: "handwritten", depth: "high", ukrainianContrast: "medium",
    intro: "Окрім основного словесного наголосу, у фонетичному описі можуть фіксуватися слабші наголосові виділення. Вторинний наголос не слід плутати з графічним наголосом: знак акуту або циркумфлекса в орфографії позначає інші властивості й не є автоматичною позначкою кожного ритмічного акценту.",
    definition: "Вторинний наголос — менш сильне наголосове виділення, яке може виникати в багатоскладових словах або в ширшій ритмічній організації мовлення.",
    uses: [
      { title: "Фонетичний опис", body: "Поняття потрібне насамперед для аналізу вимови та ритму, а не для механічного визначення орфографічного знака.", examples: [ex("fotografia", "fotografia", { purpose: "comprehension", note: "Фонетичний опис наголосу не дорівнює написанню графічного акценту." })] },
      { title: "Ритм багатоскладових форм", body: "Другорядне виділення може допомагати описувати ритмічну організацію довших слів і висловлень.", examples: [ex("extraordinariamente", "extraordinariamente", { purpose: "comprehension" })] }
    ],
    examples: [
      ex("fotografia", "fotografia", { purpose: "comprehension" }),
      ex("extraordinariamente", "extraordinariamente", { purpose: "comprehension" })
    ],
    mistakes: [
      mistake("вважати вторинний наголос окремим орфографічним знаком", "розрізняти фонетичний наголос і графічну акцентуацію", "Фонетичний вторинний наголос та написаний знак наголосу належать до різних рівнів опису.", "predicted-l1-transfer", "medium")
    ],
    ukrainian: "Український опис наголосу також розрізняє фонетичну реалізацію та графічні засоби. Для навчання португальської важливо не вигадувати діакритик там, де орфографічна норма його не передбачає.",
    regional: "Реалізація вторинного наголосу належить передусім до фонетичного опису й може залежати від темпу, ритму та конкретного мовлення; це не самостійна орфографічна категорія.",
    sources: [
      { label: "Fundação Calouste Gulbenkian — Gramática do Português, Vol. III", url: GULBENKIAN_III }
    ]
  })
];
