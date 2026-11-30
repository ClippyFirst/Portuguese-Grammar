import type { GrammarPage } from "../types";
import { ex, mistake, page } from "../helpers";

const GULBENKIAN_II = "https://gulbenkian.pt/publications/gramatica-do-portugues-vol-ii/";
const GULBENKIAN_III = "https://gulbenkian.pt/publications/gramatica-do-portugues-vol-iii/";
const CAMOES_PLE = "https://www.instituto-camoes.pt/activity/centro-virtual/referencial-camoes-ple";
const CYRINO_MATOS = "https://doi.org/10.1002/9781118791844.ch16";
const LIRA_LOBO_CORREA = "https://doi.org/10.1075/lfab.19.06lir";
const TORRES_MORAIS = "https://doi.org/10.22481/el.v8i1.1119";
const WEINGART = "https://doi.org/10.5281/zenodo.3458080";
const VPE_EP = "https://jpl.letras.ulisboa.pt/article/5483/galley/11009/download/";

export const pages: GrammarPage[] = [
  page({
    id: "null-direct-objects",
    slug: "null-direct-objects",
    category: "pronouns",
    titleUk: "Нульовий прямий додаток",
    titlePt: "Objetos diretos nulos",
    titleEn: "Null direct objects",
    summary: "Коли прямий додаток не виражений, але його референт відновлюється з дискурсу або ситуації.",
    aliases: ["нульовий прямий додаток", "null direct object", "objeto direto nulo"],
    related: ["direct-object", "object-pronouns", "ellipsis", "discourse-reference"],
    status: "draft", origin: "handwritten", depth: "high", ukrainianContrast: "high",
    intro: "У португальській окремі прямі додатки можуть не мати явного займенника чи іменної групи, якщо їхній референт доступний із попереднього дискурсу або ситуації. Це не вільне опущення будь-якого додатка: ліцензування залежить від типу об'єкта, його доступності, синтаксичного оточення та різновиду португальської.",
    definition: "Нульовий прямий додаток — прямий аргумент дієслова без власної вимовленої реалізації, який інтерпретується завдяки контексту або конструкції.",
    uses: [
      { title: "Анафоричний об'єкт у відповіді", body: "Об'єкт уже названо в запитанні, тому в короткій відповіді його можна не повторювати.", examples: [ex("Já leste o relatório? — Já li.", "Ти вже прочитав/прочитала звіт? — Уже прочитав/прочитала.")] },
      { title: "Ситуаційно відновлюваний об'єкт", body: "Співрозмовники знають, про який предмет ідеться, тому повторна іменна група не потрібна.", examples: [ex("Compraste o pão? — Já comprei.", "Ти купив/купила хліб? — Уже купив/купила.")] }
    ],
    examples: [ex("Eu trouxe o café e já bebi.", "Я приніс/принесла каву й уже випив/випила її.")],
    mistakes: [mistake("вважати кожне дієслово без додатка неперехідним або дозволяти опускати будь-який об'єкт","перевіряти, чи має дієслово прямий аргумент і чи доступний його референт у конкретному контексті","Нульовий об'єкт — контекстно й конструкційно обмежене явище; він не скасовує валентність дієслова.","predicted-l1-transfer","high")],
    ukrainian: "Українська також допускає контекстуально відновлюваний об'єкт. Проте не слід переносити українську свободу опущення на кожне португальське дієслово: перевіряйте доступність референта й норму конкретного різновиду.",
    sources: [
      { label: "Sonia Cyrino & Gabriela Matos — Null Objects and VP Ellipsis in European and Brazilian Portuguese (2016)", url: CYRINO_MATOS },
      { label: "Rosane Lira, Maria Lobo & Letícia Sicuro Corrêa — Animacy and schooling in the production of null objects and accusative clitics in two varieties of Portuguese (2025)", url: LIRA_LOBO_CORREA },
      { label: "Camões — Referencial Camões PLE", url: CAMOES_PLE }
    ],
    regional: "PT-PT і PT-BR обидва допускають нульові прямі об'єкти, але умови й частотність відрізняються. Дослідження описують різні обмеження, зокрема щодо доступності антецедента, анімованості та синтаксичного середовища. Не перетворюйте це на універсальне правило «прямий додаток можна пропустити»."
  }),
  page({
    id: "null-oblique-objects",
    slug: "null-oblique-objects",
    category: "syntax",
    titleUk: "Нульовий прийменниковий аргумент",
    titlePt: "Argumentos preposicionais nulos",
    titleEn: "Null prepositional arguments",
    summary: "Як контекст дозволяє не повторювати прийменниковий аргумент, вибраний дієсловом.",
    aliases: ["нульовий непрямий додаток", "нульовий прийменниковий аргумент", "null oblique object", "objeto oblíquo nulo"],
    related: ["government-overview", "verb-valency-frames", "argument-vs-adjunct", "ellipsis"],
    status: "draft", origin: "handwritten", depth: "high", ukrainianContrast: "high",
    intro: "Деякі португальські дієслова вибирають прийменниковий аргумент: gostar de, falar com, precisar de. У паралельній частині висловлення або короткій відповіді такий аргумент може не повторюватися, якщо його зміст відновлюється. Прийменник і повна валентна рамка залишаються властивістю дієслова, навіть коли група не вимовлена.",
    definition: "Нульовий прийменниковий аргумент — невиражений аргумент дієслова, який у повній конструкції реалізувався б як прийменникова група, але відновлюється з попереднього контексту або ситуації.",
    uses: [
      { title: "Паралельна відповідь", body: "Прийменниковий комплемент не повторюється в другій частині, бо його зміст уже задано.", examples: [ex("Gostas de café? — Gosto.", "Тобі подобається кава? — Подобається.")] },
      { title: "Відновлення з попередньої частини", body: "Дієслово зберігає те саме керування, хоча прийменниковий аргумент не повторюється.", examples: [ex("Ele não gosta de café, mas eu gosto.", "Він не любить кави, а я люблю.")] }
    ],
    examples: [ex("Precisas de ajuda? — Preciso.", "Тобі потрібна допомога? — Потрібна.")],
    mistakes: [mistake("вважати, що після пропуску прийменникового аргументу дієслово втратило своє керування або що будь-яку прийменникову групу можна опускати","відновлювати повну валентну рамку й перевіряти, чи аргумент справді відновлюється з контексту","Нульова реалізація аргумента не означає, що дієслово перестало вимагати відповідного прийменника.","predicted-l1-transfer","high")],
    ukrainian: "Українська також допускає контекстуальне опущення залежних компонентів. У португальській зберігайте в пам'яті повну модель дієслова з прийменником, навіть коли в короткій відповіді комплемент не повторено.",
    sources: [
      { label: "Fundação Calouste Gulbenkian — Gramática do Português, Vol. II", url: GULBENKIAN_II },
      { label: "Fundação Calouste Gulbenkian — Gramática do Português, Vol. III", url: GULBENKIAN_III },
      { label: "Maria Aparecida Torres-Morais — Conversando sobre o objeto indireto nulo no português brasileiro (2009)", url: TORRES_MORAIS }
    ],
    regional: "Не ототожнюйте будь-який пропуск прийменникового комплемента з вузьким дослідницьким явищем null indirect object. Для нульового непрямого додатка описано окремі PT-BR/PT-PT відмінності; його продуктивність вища в PT-BR. Цей матеріал не означає, що всі прийменникові аргументи однаково опускаються в обох різновидах."
  }),
  page({
    id: "null-possessors",
    slug: "null-possessors",
    category: "syntax",
    titleUk: "Нульовий посесор",
    titlePt: "Possessores nulos",
    titleEn: "Null possessors",
    summary: "Як аргумент-власник реляційного іменника відновлюється без окремого присвійного вираження.",
    aliases: ["нульовий посесор", "null possessor", "possessor omission"],
    related: ["possessives", "articles-possessives", "discourse-reference", "ellipsis"],
    status: "draft", origin: "handwritten", depth: "high", ukrainianContrast: "medium",
    intro: "Деякі іменники позначають відношення між предметом і його власником: частини тіла, родинні зв'язки та інші реляційні поняття. У певних конструкціях аргумент-власник не виражається окремим присвійним займенником, але відновлюється з підмета або дискурсу. Це не означає, що possessivos можна довільно прибирати з будь-якої іменної групи.",
    definition: "Нульовий посесор — семантичний аргумент-власник реляційного іменника, який не має окремої вимовленої реалізації, але залишається доступним для інтерпретації.",
    uses: [
      { title: "Частини тіла з контрольованим власником", body: "Власник часто відновлюється з підмета, тому присвійний займенник не обов'язковий.", examples: [ex("A Maria lavou as mãos.", "Марія помила руки."), ex("O João levantou a cabeça.", "Жуан підняв голову.")] },
      { title: "Реляційний іменник у відомому контексті", body: "Власник може бути зрозумілий із ситуації або попереднього дискурсу; явне possessivo залишається можливим, коли потрібне уточнення чи контраст.", examples: [ex("O João visitou a mãe.", "Жуан відвідав матір.") ] }
    ],
    examples: [ex("Ele fechou os olhos.", "Він заплющив очі.")],
    mistakes: [mistake("вважати, що seu/sua обов'язкові при кожному вираженні належності або, навпаки, що присвійний займенник завжди можна прибрати","перевіряти, чи іменник є реляційним і чи власник однозначно відновлюється з конструкції або контексту","Нульовий посесор — не загальна відсутність детермінатора, а невиражений аргумент реляційного іменника.","predicted-l1-transfer","medium")],
    ukrainian: "Українська часто використовує присвійні форми або конструкції зі словом «свій». Під час перекладу не додавайте португальське seu/sua автоматично: спершу перевірте, чи власник уже відновлюється з підмета та типу іменника.",
    sources: [
      { label: "Anja Weingart — Null possessives in European Portuguese (2019)", url: WEINGART },
      { label: "Fundação Calouste Gulbenkian — Gramática do Português, Vol. II", url: GULBENKIAN_II },
      { label: "Fundação Calouste Gulbenkian — Gramática do Português, Vol. III", url: GULBENKIAN_III }
    ],
    regional: "Спеціальне дослідження Weingart стосується PT-PT та аргументів-власників реляційних іменників. Не узагальнюйте його висновки на всі типи присвійних конструкцій або всі різновиди португальської."
  }),
  page({
    id: "vp-ellipsis",
    slug: "vp-ellipsis",
    category: "discourse",
    titleUk: "Еліпсис дієслівної групи",
    titlePt: "Elipse do sintagma verbal",
    titleEn: "Verb phrase ellipsis",
    summary: "Як дієслівна група не повторюється, хоча її зміст відновлюється з попередньої частини.",
    aliases: ["VP ellipsis", "дієслівний еліпсис", "elipse verbal", "elipse do VP"],
    related: ["ellipsis", "discourse-reference", "coordination", "information-structure"],
    status: "draft", origin: "handwritten", depth: "high", ukrainianContrast: "medium",
    intro: "У португальській еліпсис дієслівної групи (VP ellipsis, VPE) може залишати дієслово або допоміжний компонент вимовленим, тоді як решта VP відновлюється з попереднього висловлення. Це спеціальний тип еліпсису з умовами ліцензування та паралелізму, а не загальна назва для будь-якого пропуску дієслова чи додатка.",
    definition: "Еліпсис VP — невимовлення дієслівної групи, зміст якої відновлюється з синтаксичного й дискурсивного антецедента; у типових португальських прикладах дієслово або допоміжний компонент може залишатися overt.",
    uses: [
      { title: "Повтор дієслова з еліпсисом VP", body: "Дієслово повторюється, але об'єкт і решта групи не вимовляються вдруге.", examples: [ex("A Ana trouxe o computador para a Faculdade hoje e a Paula também trouxe.", "Ана сьогодні принесла комп'ютер до університету, і Паула теж принесла [його].")] },
      { title: "Еліпсис після допоміжного дієслова", body: "Допоміжний компонент залишається, а зміст повної дієслівної групи відновлюється з попереднього контексту.", examples: [ex("Ontem ele não tinha ainda lido esse artigo, mas hoje, quando telefonei, já tinha.", "Учора він ще не прочитав цю статтю, але сьогодні, коли я зателефонував/зателефонувала, уже [прочитав].")] }
    ],
    examples: [ex("A Ana trouxe o computador e a Paula também trouxe.", "Ана принесла комп'ютер, і Паула теж принесла [його].")],
    mistakes: [mistake("називати VP ellipsis будь-який пропуск дієслова, наприклад Eu fui de comboio, e ele de carro","перевіряти, яка саме складова не вимовлена й чи залишається дієслово/допоміжний компонент; відрізняти VPE від gapping, null object і null complement anaphora","У прикладі Eu fui de comboio, e ele de carro пропущено дієслово в паралельній конструкції (gapping), а не показано той самий тип V-stranding VP ellipsis.","predicted-l1-transfer","high")],
    ukrainian: "Українська також використовує різні типи еліпсису. Не об'єднуйте їх під одним ярликом: визначте, чи пропущено прямий додаток, цілу VP після вимовленого дієслова/допоміжного компонента, чи саме дієслово в паралельній конструкції.",
    sources: [
      { label: "Sonia Cyrino & Gabriela Matos — Null Objects and VP Ellipsis in European and Brazilian Portuguese (2016)", url: CYRINO_MATOS },
      { label: "Elipse de VP no Português Europeu — Boletim da ABRALIN (2001)", url: VPE_EP }
    ],
    regional: "PT-PT і PT-BR мають VP ellipsis, але дослідження описують відмінності, зокрема в поєднаннях із дієслівними послідовностями. Не вважайте ліцензування однаковим у всіх різновидах і конструкціях."
  }),
  page({
    id: "bare-nominals",
    slug: "bare-nominals",
    category: "articles",
    titleUk: "Голі іменні групи",
    titlePt: "Sintagmas nominais nus",
    titleEn: "Bare nominals",
    summary: "Іменні групи без артикля чи іншого явного детермінатора та їхня інтерпретація.",
    aliases: ["голі іменні групи", "bare nominals", "sintagmas nominais nus"],
    related: ["zero-article", "article-omission", "generic-reference-articles", "specificity"],
    status: "draft", origin: "handwritten", depth: "high", ukrainianContrast: "high",
    intro: "Гола іменна група — це не просто «забутий артикль». У певних контекстах португальська допускає іменні групи без явного детермінатора, а їхня інтерпретація залежить від числа, масовості, предиката, референції, конструкції та різновиду мови. Особливо важливо не переносити один шаблон із бразильської португальської на всі різновиди.",
    definition: "Гола іменна група — іменна група без overt-детермінатора, яка має самостійну граматичну та семантичну інтерпретацію в конкретній конструкції.",
    uses: [
      { title: "Масові іменники", body: "Назви речовин можуть уживатися без артикля в узагальненому або неконкретному читанні.", examples: [ex("Café faz mal em excesso.", "Кава у надмірній кількості шкодить.")] },
      { title: "Генеричність", body: "Гола форма може мати узагальнювальне читання в окремих конструкціях.", examples: [ex("Crianças aprendem depressa.", "Діти швидко вчаться.") ] },
      { title: "Різновидна варіантність", body: "Частотність і набір дозволених голих груп не однакові в усіх різновидах португальської.", examples: [ex("Estudantes chegaram cedo.", "Студенти прийшли рано.", { variety: "BR" })] }
    ],
    examples: [ex("Água é essencial.", "Вода необхідна."), ex("Os estudantes chegaram.", "Студенти прийшли.")],
    mistakes: [mistake("вважати будь-який іменник без артикля правильним у всіх контекстах","визначати конструкцію, тип іменника та різновид португальської","Гола іменна група є конструкційно обмеженим явищем, а не універсальною альтернативою артиклю.","predicted-l1-transfer","high")],
    ukrainian: "Українська дуже часто використовує голі іменні групи, тому це одна з ділянок, де L1-перенесення особливо легко. Потрібно вчитися бачити португальські обмеження, а не вважати відсутність артикля нейтральною за замовчуванням.",
    sources: [
      { label: "Fundação Calouste Gulbenkian — Gramática do Português, Vol. II", url: GULBENKIAN_II },
      { label: "Fundação Calouste Gulbenkian — Gramática do Português, Vol. III", url: GULBENKIAN_III },
      { label: "Camões — Referencial Camões PLE", url: CAMOES_PLE }
    ],
    regional: "Голі іменні групи мають помітну варіантність, зокрема між PT-BR та PT-PT; частотність не слід перетворювати на категоричну граматичну заборону."
  }),
  page({
    id: "brazilian-topic-subject",
    slug: "brazilian-topic-subject",
    category: "syntax",
    titleUk: "Тема-підмет у бразильській португальській",
    titlePt: "Construções de tópico-sujeito no português brasileiro",
    titleEn: "Brazilian Portuguese topic-subject constructions",
    summary: "Конструкції, де початковий іменник задає тему, а предикат не оформлює його як звичайний граматичний підмет.",
    aliases: ["topic-subject", "тема-підмет", "tópico-sujeito", "бразильська португальська"],
    related: ["topicalization", "subject-object-order", "information-structure", "pt-br-pt-pt"],
    status: "draft", origin: "handwritten", depth: "high", ukrainianContrast: "high",
    intro: "У бразильській португальській описують конструкції, де іменна група на початку речення задає тему, а предикативний зв'язок із нею не збігається з простим SVO-підметом. Це важливо відрізняти від звичайної topicalização: структура може мати власні властивості узгодження, ролей і семантичного зв'язку.",
    definition: "Topic-subject — назва для групи бразильських португаломовних конструкцій, у яких початковий компонент має тематичний статус і водночас бере участь у предикації не так, як канонічний граматичний підмет.",
    uses: [
      { title: "Тематичний компонент", body: "Початкова іменна група встановлює область, щодо якої робиться твердження.", examples: [ex("Essa casa bate muito sol.", "У цьому будинку багато сонця.", { variety: "BR" })] },
      { title: "Не плутати зі звичайним SVO", body: "Формально перший іменник не обов'язково є звичайним підметом предиката; аналіз залежить від конкретної конструкції.", examples: [ex("Esse livro eu já li.", "Цю книжку я вже прочитав/прочитала.", { variety: "BR" })] }
    ],
    examples: [ex("Essa cidade tem muitos problemas.", "У цього міста багато проблем.", { variety: "BR" })],
    mistakes: [mistake("аналізувати кожен початковий компонент як звичайний підмет","розрізняти тему, граматичний підмет і тип предикації","Український переклад часто теж виносить тему на початок, тому формальна схожість може приховувати різницю структури.","predicted-l1-transfer","medium")],
    ukrainian: "Українська має власні тематичні конструкції, тому переклад може бути дуже природним. Але це не означає структурної тотожності: порівнюйте синтаксичні ролі, а не лише порядок слів.",
    sources: [
      { label: "Fundação Calouste Gulbenkian — Gramática do Português, Vol. III", url: GULBENKIAN_III },
      { label: "Fundação Calouste Gulbenkian — Gramática do Português, Vol. II", url: GULBENKIAN_II }
    ],
    regional: "Це явище треба маркувати саме як Brazilian Portuguese; не переносіть його як загальнопортугальську модель."
  })
];
