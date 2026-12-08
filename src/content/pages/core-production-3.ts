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
    intro: "У португальській окремі прямі додатки можуть не мати вимовленої реалізації, але це не робить дієслово неперехідним. Аналізуйте, чи є в лексичній рамці прямий аргумент, чи читається він анафорично, ситуативно або довільно/узагальнено, і чи не є приклад натомість звичайною неперехідною конструкцією, null-complement anaphora або еліпсисом DP. Дослідження PT-BR також описують обмеження анімованості й структурної паралельності; поверхнева відсутність об'єкта сама по собі не визначає його синтаксичний тип.",
    definition: "Нульовий прямий додаток — прямий аргумент дієслова без власної вимовленої реалізації, який інтерпретується завдяки контексту або конструкції.",
    uses: [
      { title: "Анафоричний об'єкт у відповіді", body: "Об'єкт уже названо в запитанні, тому в короткій відповіді його можна не повторювати.", examples: [ex("Já leste o relatório? — Já li.", "Ти вже прочитав/прочитала звіт? — Уже прочитав/прочитала.")] },
      { title: "Ситуаційно відновлюваний об'єкт", body: "Співрозмовники знають, про який предмет ідеться, тому повторна іменна група не потрібна. Це окремий шлях інтерпретації від анафоричного об'єкта з мовним антецедентом.", examples: [ex("Compraste o pão? — Já comprei.", "Ти купив/купила хліб? — Уже купив/купила.")] },
      { title: "Анафоричний DP і клитична альтернатива", body: "Нульовий об'єкт не тотожний займенниковій клітиці: у PT-PT і PT-BR вибір між явним і нульовим об'єктом залежить від властивостей референта та конструкції. У PT-BR частина анафоричних об'єктів аналізується як DP-еліпсис, але це не означає, що кожен відсутній об'єкт є VP-еліпсисом.", examples: [ex("Viste o filme? — Vi.", "Ти бачив/бачила фільм? — Бачив/бачила."), ex("Viste a Maria? — Vi-a.", "Ти бачив/бачила Марію? — Бачив/бачила її.", { variety: "PT" })] }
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
    intro: "Деякі дієслова вибирають прийменникову групу (gostar de, falar com, precisar de). Її невираження в паралельній репліці не скасовує прийменника в лексичній рамці. Водночас потрібно відрізняти нульову реалізацію саме аргумента від опущення вільної обставини: обставина не входить до валентної рамки, а прийменниковий аргумент вибирається предикатом. Назва цієї сторінки є широкою описовою назвою для невираженого PP-аргумента; вона не ототожнює його з непрямим додатком у вузькому датівному сенсі. У літературі про null indirect objects розрізняють датівний OI та прийменникові OI, тому цей термін не слід автоматично застосовувати до кожного пропущеного PP.",
    definition: "Нульовий прийменниковий аргумент — невиражений аргумент дієслова, який у повній конструкції реалізувався б як прийменникова група, але відновлюється з попереднього контексту або ситуації.",
    uses: [
      { title: "Паралельна відповідь", body: "Прийменниковий комплемент не повторюється в другій частині, бо його зміст уже задано.", examples: [ex("Gostas de café? — Gosto.", "Тобі подобається кава? — Подобається.")] },
      { title: "Відновлення з попередньої частини", body: "Дієслово зберігає те саме керування, хоча прийменниковий аргумент не повторюється. Це не дає підстав вилучати прийменник із повної моделі: gostar continua a selecionar de; falar com alguém, falar de algo або falar sobre algo — залежно від значення.", examples: [ex("Ele não gosta de café, mas eu gosto.", "Він не любить кави, а я люблю."), ex("A Ana falou com o diretor; o Rui também falou.", "Ана поговорила з директором; Руй також поговорив.")] }
    ],
    examples: [ex("Precisas de ajuda? — Preciso.", "Тобі потрібна допомога? — Потрібна.")],
    mistakes: [mistake("вважати, що після пропуску прийменникового аргументу дієслово втратило своє керування або що будь-яку прийменникову групу можна опускати","відновлювати повну валентну рамку й перевіряти, чи аргумент справді відновлюється з контексту","Нульова реалізація аргумента не означає, що дієслово перестало вимагати відповідного прийменника.","predicted-l1-transfer","high")],
    ukrainian: "Українська також допускає контекстуальне опущення залежних компонентів. У португальській зберігайте в пам'яті повну модель дієслова з прийменником, навіть коли в короткій відповіді комплемент не повторено.",
    sources: [
      { label: "Fundação Calouste Gulbenkian — Gramática do Português, Vol. II", url: GULBENKIAN_II },
      { label: "Fundação Calouste Gulbenkian — Gramática do Português, Vol. III", url: GULBENKIAN_III },
      { label: "Maria Aparecida Torres-Morais — Conversando sobre o objeto indireto nulo no português brasileiro (2009)", url: TORRES_MORAIS }
    ],
    regional: "Не ототожнюйте будь-який пропуск прийменникового комплемента з вузьким дослідницьким явищем null indirect object. У Torres-Morais (2010) розрізнено датівний OI та прийменникові OI; саме нульовий датівний OI описано як продуктивніший у PT-BR, ніж у PT-PT. Це не доводить, що всі інші прийменникові аргументи однаково опускаються в обох різновидах."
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
    intro: "У частинах тіла та інших реляційних іменниках власник іноді не виражений окремим possessivo, але відновлюється анафорично. Не зводьте це до одного явища: внутрішня нульова посесивність, зовнішній посесор у позиції підмета й давальний зовнішній посесор мають різну структуру. У зіставленні PT-PT/PT-BR посесор-підмет засвідчений в обох різновидах, тоді як давальна конструкція з окремим клітиком/комплементом має іншу продуктивність і не є базовою моделлю сучасної PT-BR.",
    definition: "Нульовий посесор — семантичний аргумент-власник реляційного іменника, який не має окремої вимовленої реалізації, але залишається доступним для інтерпретації.",
    uses: [
      { title: "Нульовий власник у реляційній іменній групі", body: "У конструкціях на кшталт частин тіла власник може бути зв'язаний із підметом; це не загальна можливість пропускати possessivo з будь-яким іменником.", examples: [ex("A Maria lavou as mãos.", "Марія помила руки."), ex("O João levantou a cabeça.", "Жуан підняв голову.")] },
      { title: "Зовнішній посесор — підмет", body: "Посесор може бути виражений окремим підметом, а посесивний зв'язок встановлюється з іменною групою частини тіла. Ця модель засвідчена і в PT-PT, і в PT-BR.", examples: [ex("O menino lavou as mãos.", "Хлопчик помив руки.", { variety: "PT" }), ex("A criança lavou a mão.", "Дитина помила руку.", { variety: "BR" })] },
      { title: "Давальний зовнішній посесор", body: "PT-PT допускає конструкції з давальним клітиком-посесором, наприклад Lavei-lhe as mãos. У дослідженні зіставлення EP/BP така модель не належить до ядра граматики PT-BR; не переносіть її на бразильську без регіонального/реєстрового маркування.", examples: [ex("O médico examinou-lhe a garganta.", "Лікар оглянув йому/їй горло.", { variety: "PT" })] },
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
    intro: "VP-еліпсис — це невимовлення дієслівної групи за наявності синтаксичного/дискурсивного антецедента; у португальських V-stranding моделях дієслово або допоміжний компонент може залишатися вимовленим. Не ототожнюйте його з нульовим об'єктом (де відсутній лише DP-комплемент), gapping (де не повторюється дієслово в паралельній структурі) або null-complement anaphora. У PT-PT та PT-BR VPE можливий, але поведінка дієслівних послідовностей різниться.",
    definition: "Еліпсис VP — невимовлення дієслівної групи, зміст якої відновлюється з синтаксичного й дискурсивного антецедента; у типових португальських прикладах дієслово або допоміжний компонент може залишатися overt.",
    uses: [
      { title: "V-stranding VP ellipsis і неоднозначність поверхневої форми", body: "Коли лексичне дієслово залишається вимовленим, а його комплемент відсутній, однакова поверхнева форма може відповідати нульовому DP-об'єкту або V-stranding VP-еліпсису. Самого речення недостатньо, щоб обрати аналіз: потрібні діагностики ліцензування, паралельності та інтерпретації.", examples: [ex("A Ana trouxe o computador para a Faculdade hoje e a Paula também trouxe.", "Ана сьогодні принесла комп'ютер до університету, і Паула теж принесла.", { note: "Поверхнева форма неоднозначна: можливі аналіз нульового DP-об'єкта та V-stranding VP-еліпсис." })] },
      { title: "Контраст із gapping", body: "Якщо в паралельній частині зникає саме дієслово, це інша конструкція: не використовуйте її як доказ V-stranding VPE.", examples: [ex("A Ana foi de comboio e o Rui de carro.", "Ана поїхала потягом, а Руй — автомобілем.")] },
      { title: "Еліпсис після допоміжного дієслова", body: "Допоміжний компонент залишається, а зміст повної дієслівної групи відновлюється з попереднього контексту.", examples: [ex("Ontem ele não tinha ainda lido esse artigo, mas hoje, quando telefonei, já tinha.", "Учора він ще не прочитав цю статтю, але сьогодні, коли я зателефонував/зателефонувала, уже [прочитав].")] }
    ],
    examples: [ex("A Ana trouxe o computador e a Paula também trouxe.", "Ана принесла комп'ютер, і Паула теж принесла.", { note: "Без додаткового контексту це може бути нульовий об'єкт або V-stranding VP-еліпсис; поверхнева форма сама не розрізняє аналізи." })],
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
    intro: "Гола іменна група не є просто «пропущеним артиклем»: її інтерпретація залежить від числа, mass/count, предиката, референції та конструкції. У PT-BR окремо досліджують bare singulars і їхню number-neutrality; це не дає права переносити той самий розподіл на PT-PT. Для аналізу розрізняйте принаймні kind/generic, weak existential, інституційне/фіксоване, предикативне та дискурсивно-анафоричне читання, перевіряючи кожне на конкретному прикладі, а не виводячи значення лише з відсутності артикля.",
    definition: "Гола іменна група — іменна група без overt-детермінатора, яка має самостійну граматичну та семантичну інтерпретацію в конкретній конструкції.",
    uses: [
      { title: "Масові іменники", body: "Назви речовин можуть уживатися без артикля в узагальненому або неконкретному читанні.", examples: [ex("Café faz mal em excesso.", "Кава у надмірній кількості шкодить.")] },
      { title: "Генеричне / kind-читання", body: "Іменна група може позначати клас або вид, а не конкретних індивідів. Число й тип предиката впливають на доступність такого читання.", examples: [ex("Crianças aprendem depressa.", "Діти швидко вчаться."), ex("Água é essencial.", "Вода необхідна.")] },
      { title: "Слабке екзистенційне читання", body: "У відповідних позиціях bare NP може вводити неконкретний референт; це не тотожне генеричному твердженню про весь клас. Потрібен аналіз позиції й предиката.", examples: [ex("Há crianças à porta.", "Біля дверей є діти.")] },
      { title: "Інституційне або фіксоване читання", body: "Усталені назви установ, занять і конструкцій можуть мати нульовий артикль за власними правилами; не узагальнюйте їх на звичайні іменні групи.", examples: [ex("Está na escola.", "Він/вона у школі.", { variety: "PT" }), ex("Vai para casa.", "Він/вона йде додому.")] },
      { title: "Предикативне читання", body: "Після дієслова-зв'язки гола іменна група може бути предикативною характеристикою, а не референтним аргументом; порівнюйте значення та детермінування в конкретній конструкції.", examples: [ex("Ele é professor.", "Він учитель.")] },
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
    intro: "У бразильській португальській описують неоднорідну групу конструкцій, зокрема локативний і генітивний типи, де початкова іменна група має властивості теми-підмета. Це важливо відрізняти від звичайної топікалізації: структура має власні властивості узгодження, аргументних ролей і семантичного зв'язку.",
    definition: "Topic-subject — назва для групи бразильських португаломовних конструкцій, у яких початковий компонент має тематичний статус і водночас бере участь у предикації не так, як канонічний граматичний підмет.",
    uses: [
      { title: "Локативний topic-subject", body: "Початковий локативний DP займає позицію, пов’язану з підметом, і співвідноситься з післядієслівним DP; у класичному прикладі узгодження відбувається з початковим компонентом. Це не звичайна лівобічна дислокація з клітикою-повтором.", examples: [ex("Essa casa bate muito sol.", "У цьому будинку багато сонця.", { variety: "BR" })] },
      { title: "Генітивний topic-subject", body: "У генітивному підтипі початковий DP виражає відношення власника або цілого до післядієслівної частини. Література розглядає такі речення разом із локативними topic-subject як неоднорідну групу бразильських конструкцій, а не як один семантично однорідний шаблон.", examples: [ex("O carro furou o pneu.", "У машини пробило шину.", { variety: "BR" }), ex("Os meus carros furaram o pneu.", "У моїх автомобілів пробило шину.", { variety: "BR" })] },
      { title: "Контраст: канонічний локативний порядок", body: "Той самий зміст можна передати звичайною конструкцією з локативною прийменниковою групою після дієслова; це не topic-subject, хоча вона може бути його семантичним відповідником.", examples: [ex("Bate muito sol nessa casa.", "У цьому будинку багато сонця.", { variety: "BR" })] },
      { title: "Контраст із left dislocation", body: "За лівої дислокації винесена тема має resumptive pronoun у клаузі: Essa casa, bate muito sol nela. Це не та сама конструкція, що topic-subject без займенника-повтору.", examples: [ex("Essa casa, bate muito sol nela.", "Щодо цього будинку, у ньому багато сонця.", { variety: "BR" })] },
      { title: "Не кожен початковий NP є topic-subject", body: "Esse livro eu já li — звичайний топікалізований об'єкт із вираженим підметом eu. Essa cidade tem muitos problemas не є самодостатнім діагностичним прикладом без окремого синтаксичного аналізу; не зараховуйте його автоматично до цього типу.", examples: [ex("Esse livro eu já li.", "Цю книжку я вже прочитав/прочитала.", { variety: "BR" })] }
    ],
    examples: [ex("Essa casa bate muito sol.", "У цьому будинку багато сонця.", { variety: "BR" })],
    mistakes: [mistake("аналізувати кожен початковий компонент як звичайний підмет","розрізняти тему, граматичний підмет і тип предикації","Український переклад часто теж виносить тему на початок, тому формальна схожість може приховувати різницю структури.","predicted-l1-transfer","medium")],
    ukrainian: "Українська має власні тематичні конструкції, тому переклад може бути дуже природним. Але це не означає структурної тотожності: порівнюйте синтаксичні ролі, а не лише порядок слів.",
    sources: [
      { label: "Raquel Azevedo da Silva — estudo sobre tópico-sujeito e topicalização (2017)", url: "https://teses.usp.br/teses/disponiveis/8/8142/tde-25102017-152545/publico/2017_RaquelAzevedoDaSilva_VCorr.pdf" },
      { label: "Ana Munhoz & Rozana Naves — Construções de tópico-sujeito: uma proposta em termos de estrutura argumental e de transferência de traços de C (2012)", url: "https://doi.org/10.5433/2237-4876.2012v15n1p245" },
      { label: "Alfa — «O celular acabou a bateria»: uma análise descritiva e formal para o tópico sujeito", url: "https://www.scielo.br/j/alfa/a/8QnqvHDfJmZzbb7zKnpRS6S/?lang=pt" },
      { label: "Fundação Calouste Gulbenkian — Gramática do Português, Vol. III", url: GULBENKIAN_III }
    ],
    regional: "Цей тип конструкції тут марковано як PT-BR. Не змішуйте його зі звичайною топікалізацією, лівобічною дислокацією із займенником-повтором або просто незвичним порядком слів; для PALOP та PT-PT потрібні окремі дані."
  })
];
