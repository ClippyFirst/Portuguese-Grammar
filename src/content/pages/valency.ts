import type { GrammarPage } from "../types";
import { ex, mistake } from "../helpers";

export const pages: GrammarPage[] = [
  {
    id: "valency-overview", slug: "overview", category: "valency",
    titleUk: "Валентність дієслова", titlePt: "Valência verbal", titleEn: "Verb valency",
    summary: "Які аргументи дієслово відкриває та чим вони відрізняються від вільних модифікаторів.",
    aliases: ["валентність","valency","valência","аргумент","argument"],
    related: ["government-overview","word-order","direct-object","indirect-object","complement-clauses"],
    intro: "Валентність описує, скільки і яких учасників ситуації вимагає або типово ліцензує предикат. Це корисніше за правило «після цього дієслова ставимо прийменник X»: dar має агента, тему й адресата; gostar вибирає прийменниковий компонент de.",
    formulas: [{ label: "Аргументи", pattern: "V + ARG1 + ARG2 (+ MODIFIER)", note: "Аргумент пов'язаний із лексичним значенням предиката; модифікатор додається вільніше." }],
    uses: [
      { title: "Одновалентний", body: "dormir може утворити повне речення без об'єкта.", examples: [ex("A criança dormiu.","Дитина спала.")] },
      { title: "Двовалентний", body: "comer типово має підмет і об'єкт.", examples: [ex("A criança comeu a sopa.","Дитина з'їла суп.")] },
      { title: "Тривалентний", body: "dar має агента, тему та адресата.", examples: [ex("A Ana deu o livro ao João.","Ана дала книжку Жуану.")] },
    ],
    examples: [ex("O João mora em Lisboa.","Жуан живе в Лісабоні."),ex("A Ana pôs o livro na mesa.","Ана поклала книжку на стіл.")],
    mistakes: [mistake("вважати em Lisboa завжди вільною обставиною","дивитися, чи предикат потребує локативного компонента","morar семантично відкриває позицію місця, хоча аналіз залежить від теоретичної моделі."),mistake("вивчати gostar без de","gostar de + complemento","Прийменник є частиною моделі керування.")],
    ukrainian: "Українська також має керування: потребувати чого, залежати від чого. Але розподіл прийменників і відмінків не збігається з португальським.",
    brPt: "Назви синтаксичних типів можуть відрізнятися між BR та PT; принцип лексичної селекції спільний.",
    regional: "Варіантність керування слід позначати окремо, а не змішувати її з помилкою.",
    tables: [{ caption: "Базові моделі", headers: ["Дієслово","Модель","Приклад"], rows: [["dormir","S + V","A criança dormiu."],["comer","S + V + OD","Comeu a sopa."],["gostar","S + V + de + complemento","Gosta de música."],["dar","S + V + OD + OI","Deu o livro ao João."],["pôr","S + V + OD + lugar","Pôs o livro na mesa."]] }],
  },
  {
    id: "government-overview", slug: "government", category: "valency",
    titleUk: "Керування: дієслово + прийменник", titlePt: "Regência verbal", titleEn: "Verb government",
    summary: "Коли прийменник є частиною лексичної моделі дієслова.",
    aliases: ["керування","regência verbal","government","verb-preposition"],
    related: ["valency-overview","verb-preposition","prep-por","prep-para","prep-de"],
    intro: "Керування — конкретний прояв валентності: лексема визначає, який тип доповнення їй потрібен і, в частині випадків, який прийменник його вводить. gostar de, precisar de та інші моделі не можна надійно вивести з українського перекладу.",
    uses: [
      { title: "de", body: "gostar de, precisar de, lembrar-se de та багато інших моделей.", examples: [ex("Gosto de música.","Я люблю музику."),ex("Preciso de ajuda.","Мені потрібна допомога.")] },
      { title: "a", body: "Деякі дієслова вимагають a; модель треба перевіряти за значенням і різновидом.", examples: [ex("Assisti ao filme.","Я подивився фільм.",{ variety: "PT" })] },
      { title: "Без прийменника", body: "Інші дієслова беруть прямий додаток без прийменника.", examples: [ex("Comprei o livro.","Я купив книжку.")] },
    ],
    mistakes: [mistake("gostar música","gostar de música","Українське «любити музику» не дає португальської моделі автоматично."),mistake("переносити прийменник із українського перекладу","вивчати дієслово разом із моделлю доповнення","Керування є властивістю лексеми.")],
    ukrainian: "Український відмінок часто кодує те, що португальська кодує прийменником. Напрямок керування треба вчити для португальської окремо.",
    brPt: "Частина моделей і частотностей відрізняється між BR та PT. Для спірних випадків треба вказувати різновид.",
    regional: "Керування — зона, де словникова й граматична норма можуть мати варіанти; перевіряйте сучасні словники та корпуси.",
  },
  {
    id: "argument-vs-adjunct", slug: "argument-vs-adjunct", category: "valency",
    titleUk: "Аргумент чи обставина?", titlePt: "Complemento ou modificador?", titleEn: "Argument vs adjunct",
    summary: "Як не називати всі прийменникові групи «обставинами».",
    aliases: ["аргумент","обставина","adjunct","complemento","modificador"],
    related: ["valency-overview","government-overview","oblique-complements","word-order"],
    sources: [{ label: "Ciberdúvidas — Modificador e complemento oblíquo (2011)", url: "https://ciberduvidas.iscte-iul.pt/consultorio/perguntas/modificador-e-complemento-obliquo/29622", note: "Розмежування аргументних облічних компонентів і модифікаторів, зокрема рамки з pôr." }],
    intro: "Не кожна група після дієслова є вільною обставиною. O João mora em Lisboa і O João trabalhou em Lisboa обидва мають місце, але локативний компонент у першому випадку тісніше пов'язаний із предикатом.",
    uses: [
      { title: "Компонент, пов'язаний із предикатом", body: "Якщо прибрати компонент, структура або значення предиката істотно змінюється. У звичайному локативному значенні pôr вибирає місце призначення; без вираженого PP рамка зазвичай неповна. Якщо місце залишається невираженим у конкретному контексті, воно має відновлюватися з контексту, а не стає вільною обставиною.", examples: [ex("A Ana pôs o livro na mesa.","Ана поклала книжку на стіл."),ex("A Ana pôs o livro.","Ана поклала книжку.", { note: "Без PP місця ця форма зазвичай неповна в базовій локативній рамці; можливе контекстне відновлення не перетворює вибраний локативний аргумент на вільну обставину." })] },
      { title: "Вільний модифікатор", body: "Час, спосіб або місце часто можна додати до широкого класу предикатів.", examples: [ex("A Ana trabalhou ontem.","Ана працювала вчора."),ex("A Ana trabalhou em Lisboa ontem.","Ана працювала в Лісабоні вчора.")] },
    ],
    ukrainian: "Українська шкільна традиція часто групує такі компоненти як обставини. Для довідника корисніше окремо показувати, що вибирає дієслово, а що додає мовець.",
    brPt: "Термінологія синтаксису BR та PT може відрізнятися. Важливіше показувати структуру й приклад, ніж нав'язувати одну школу аналізу.",
    regional: "Дивіться також сторінки про конкретні прийменники та дієслівне керування.",
  },
  {
    id: "verb-valency-frames", slug: "verb-valency-frames", category: "valency",
    titleUk: "Валентні рамки дієслів", titlePt: "Quadros de valência verbal", titleEn: "Verb valency frames",
    summary: "Повний опис рамки: значення, аргументи, тип доповнення, керування та варіантність.",
    aliases: ["валентна рамка","valency frame","quadro de valência","argument structure"],
    related: ["valency-overview","verb-valency-arguments","government-overview","verb-complement-types"],
    intro: "Валентна рамка — це практичний запис того, які компоненти допускає конкретне значення дієслова, як вони реалізуються синтаксично і чи вибирає дієслово прийменник. Для студента корисно фіксувати рамку разом із прикладом, а не лише переклад лексеми.",
    formulas: [{ label: "Рамка", pattern: "значення V + ARG₁ + ARG₂ (+ ARG₃) → типи доповнень", note: "Одна лексема може мати кілька рамок; кожну треба пов'язувати з конкретним значенням." }],
    uses: [
      { title: "Рамка з прямим додатком", body: "comer і comprar можуть відкривати прямий додаток.", examples: [ex("Comprei o livro.","Я купив/купила книжку."),ex("Comi a sopa.","Я з'їв/з'їла суп.")] },
      { title: "Рамка з прийменниковим аргументом", body: "gostar вибирає de у базовій моделі.", examples: [ex("Gosto de música.","Я люблю музику.")] },
      { title: "Рамка з двома об'єктними позиціями", body: "dar може поєднувати переданий об'єкт і адресата.", examples: [ex("Dei o livro ao João.","Я дав/дала книжку Жуану.")] },
      { title: "Рамка з інфінітивом", body: "Те саме дієслово або інша лексема може вибирати інфінітив як доповнення.", examples: [ex("Tentei resolver o problema.","Я спробував/спробувала розв'язати проблему.")] },
    ],
    mistakes: [
      mistake("записувати лише V + переклад","V + значення + повна рамка","Переклад не показує, який тип доповнення та який прийменник вибирає португальська лексема."),
      mistake("вважати одну рамку універсальною для всіх значень","розділяти рамки за значенням і різновидом","Полісемія може супроводжуватися зміною аргументної структури."),
    ],
    ukrainian: "Український переклад може приховувати прийменник або тип доповнення. Тому корисно створювати словниковий запис «дієслово + значення + рамка + приклад», а не вчити тільки український відповідник.",
    regional: "Якщо рамка має засвідчену варіантність між різновидами або регістрами, кожен варіант треба позначати окремо; не створюйте штучної «середньої» норми.",
    learnerQuestions: ["Яке конкретне значення дієслова?", "Скільки аргументів воно відкриває?", "Який тип доповнення реалізує кожен аргумент?", "Який прийменник або займенникова форма потрібні?", "Чи є інша рамка для іншого значення, різновиду або регістру?"],
  },
  {
    id: "verb-valency-arguments", slug: "verb-valency-arguments", category: "valency",
    titleUk: "Аргументи та семантичні ролі дієслова", titlePt: "Argumentos e papéis semânticos", titleEn: "Verb arguments and semantic roles",
    summary: "Як відрізняти аргументи предиката, їхні ролі та синтаксичну реалізацію.",
    aliases: ["аргументи","семантичні ролі","argumentos","papéis semânticos"],
    related: ["verb-valency-frames","argument-vs-adjunct","verb-complement-types"],
    intro: "Аргумент — це компонент, пов'язаний із лексичною структурою предиката; семантична роль описує його внесок у ситуацію. Агент, тема, адресат, експерієнсер і місце не можна автоматично прирівнювати до одного українського відмінка або однієї португальської синтаксичної функції.",
    formulas: [{ label: "Аналіз аргументу", pattern: "V + ARG → семантична роль + синтаксична реалізація", note: "Роль і синтаксична функція — різні рівні опису." }],
    uses: [
      { title: "Агент і тема", body: "У транзитивній події підмет може бути агенсом, а прямий додаток — темою або пацієнсом.", examples: [ex("A Maria abriu a porta.","Марія відчинила двері.")] },
      { title: "Тема й адресат", body: "У передавальних конструкціях один аргумент є переданим об'єктом, інший — адресатом.", examples: [ex("O João deu o livro à Ana.","Жуан дав книжку Ані.")] },
      { title: "Експерієнсер і об'єкт переживання", body: "У деяких предикатах учасник, який переживає стан, не має тієї самої ролі, що агент.", examples: [ex("A Ana gosta de música.","Ана любить музику.")] },
      { title: "Аргумент і модифікатор", body: "Не всяка прийменникова група після дієслова є аргументом.", examples: [ex("A Ana dormiu no sofá.","Ана спала на дивані."),ex("A Ana pôs o livro no sofá.","Ана поклала книжку на диван.")] },
    ],
    mistakes: [
      mistake("ототожнювати семантичну роль із відмінком","розрізняти роль, синтаксичну функцію та форму","Одна роль може реалізовуватися різними синтаксичними засобами, а одна форма не визначає роль сама по собі."),
      mistake("вважати кожен PP після V аргументом","перевіряти лексичну селекцію предиката","Позиція компонента не є достатнім доказом його статусу."),
    ],
    ukrainian: "Українські відмінки дають корисні паралелі, але не є готовою картою португальських аргументних ролей. Порівнюйте роль, синтаксичну функцію та форму окремо.",
    learnerQuestions: ["Яка семантична роль аргументу?", "Яка його синтаксична функція?", "Як він реалізований: NP, PP, підрядною частиною чи інфінітивом?", "Чи це справді аргумент, а не вільний модифікатор?"],
  },
  {
    id: "verb-ditransitive-frames", slug: "verb-ditransitive-frames", category: "valency",
    titleUk: "Дитранзитивні рамки", titlePt: "Quadros ditransitivos", titleEn: "Ditransitive frames",
    summary: "Моделі передавання, повідомлення, адресата та інших конструкцій із двома об'єктними позиціями.",
    aliases: ["дитранзитивні","ditransitive","адресат","два об'єкти"],
    related: ["verb-valency-frames","indirect-object","verb-clitic-frames"],
    intro: "Дитранзитивні конструкції містять два залежні від предиката компоненти, але їхні ролі не завжди однакові. У моделях передавання та повідомлення корисно розрізняти переданий зміст/об'єкт і адресата, а також не називати кожну конструкцію з a «непрямим додатком» без перевірки її синтаксичної поведінки.",
    formulas: [{ label: "Передавання", pattern: "V + coisa + a + pessoa", note: "Це навчальна схема для типових передавальних конструкцій, а не універсальна формула всіх дієслів із a." }],
    uses: [
      { title: "Передавання", body: "dar типово поєднує переданий об'єкт та адресата.", examples: [ex("Dei o livro ao João.","Я дав/дала книжку Жуану.")] },
      { title: "Повідомлення", body: "dizer може мати зміст повідомлення та адресата.", examples: [ex("Disse a verdade à Maria.","Я сказав/сказала правду Марії.")] },
      { title: "Пояснення", body: "explicar може поєднувати зміст пояснення та адресата.", examples: [ex("Expliquei o problema ao professor.","Я пояснив/пояснила проблему викладачеві.")] },
      { title: "Неуніверсальність", body: "Наявність a сама по собі не доводить, що перед нами та сама дитранзитивна рамка.", examples: [ex("Assisti ao filme.","Я подивився/подивилася фільм.",{ variety: "PT" })] },
    ],
    mistakes: [
      mistake("автоматично замінювати a + pessoa на lhe","спочатку встановлювати рамку конкретного дієслова","lhe є формою займенникової заміни для певних аргументних функцій, але не механічним синонімом кожної групи з a."),
      mistake("називати всі два доповнення «прямим і непрямим додатком» без уточнення","описувати їхні ролі та синтаксичну поведінку","Термінологія різних синтаксичних шкіл може відрізнятися; структура важливіша за етикетку."),
    ],
    ukrainian: "Українські відмінки часто виражають адресата без окремого прийменника. Це не означає, що португальська матиме таку саму поверхневу модель.",
    learnerQuestions: ["Що є переданим або повідомленим змістом?", "Хто є адресатом?", "Який прийменник вводить адресата?", "Чи можливе займенникове заміщення і якою формою?", "Чи ця рамка справді належить до того самого типу, що й інші приклади?"],
  },
  {
    id: "verb-complement-types", slug: "verb-complement-types", category: "valency",
    titleUk: "Типи дієслівних доповнень", titlePt: "Tipos de complementos verbais", titleEn: "Verb complement types",
    summary: "Іменна група, прийменникова група, підрядна частина та інфінітив у валентних моделях.",
    aliases: ["типи доповнень","complement types","NP","PP","infinitivo"],
    related: ["verb-valency-frames","complement-clauses","verb-government-infinitive"],
    intro: "Предикат може вибирати доповнення різного типу: іменну групу, прийменникову групу, особову підрядну частину або інфінітив. Українські «що» і «щоб» не є прямою таблицею для цього розподілу.",
    formulas: [{ label: "Тип доповнення", pattern: "V + NP / PP / que-clause / infinitivo", note: "Одна лексема може мати кілька рамок, але кожна рамка має власні структурні умови." }],
    uses: [
      { title: "NP", body: "Прямий об'єкт може реалізуватися іменною групою.", examples: [ex("Comprei o livro.","Я купив/купила книжку.")] },
      { title: "PP", body: "Прийменниковий аргумент містить прийменник, вибраний конструкцією.", examples: [ex("Gosto de música.","Я люблю музику.")] },
      { title: "Підрядна частина", body: "que може вводити особову доповнювальну підрядну частину.", examples: [ex("Acho que ele vem.","Я думаю, що він прийде.")] },
      { title: "Інфінітив", body: "Деякі предикати вибирають інфінітив, зокрема в конструкціях із контролем суб'єкта.", examples: [ex("Quero estudar.","Я хочу вчитися.")] },
      { title: "Інший суб'єкт", body: "Зміна суб'єктної структури може сприяти вибору особової підрядної конструкції.", examples: [ex("Quero que ele estude.","Я хочу, щоб він учився.")] },
    ],
    mistakes: [
      mistake("вважати que універсальним маркером доповнення","розрізняти NP, PP, que-clause та infinitivo","Тип доповнення залежить від предиката й синтаксичної структури."),
      mistake("вибирати infinitivo лише за українським «щоб»","перевіряти суб'єктну структуру та модель головного дієслова","Одна українська форма може відповідати кільком португальським конструкціям."),
    ],
    ukrainian: "Українська має власні способи оформлення доповнень, часто без португальського прийменника. Порівнюйте не тільки переклад, а й тип синтаксичної конструкції.",
    learnerQuestions: ["Який тип доповнення тут ужито?", "Хто є суб'єктом залежної дії?", "Чи є прийменник частиною керування?", "Чи можлива інша рамка і що вона змінює?"],
  },
  {
    id: "verb-clitic-frames", slug: "verb-clitic-frames", category: "valency",
    titleUk: "Валентність і клітики", titlePt: "Valência e clíticos", titleEn: "Valency and clitics",
    summary: "Зв'язок аргументної ролі, форми клітики та її позиції.",
    aliases: ["клітики","clitic","valency","lhe","o/a"],
    related: ["verb-valency-frames","lhe-vs-o","clitic-placement","clitic-clusters"],
    intro: "Форма клітики залежить від того, який аргумент замінюється, а її позиція — від синтаксичної конструкції та різновиду. Тому o/a/os/as і lhe/lhes не слід учити як просту пару «його/йому».",
    formulas: [{ label: "Клітична заміна", pattern: "аргумент → синтаксична роль → форма клітики → позиція", note: "Валентність визначає, який аргумент є кандидатом на займенникову заміну; позиційні правила застосовуються після цього." }],
    uses: [
      { title: "Прямий додаток", body: "У відповідній стандартній моделі PT o/a/os/as можуть замінювати прямий додаток.", examples: [ex("Vi-o ontem.","Я бачив/бачила його вчора.",{ variety: "PT" })] },
      { title: "Дативний аргумент", body: "У відповідних моделях PT lhe/lhes замінюють дативний/непрямий компонент.", examples: [ex("Telefonei-lhe ontem.","Я зателефонував/зателефонувала йому вчора.",{ variety: "PT" })] },
      { title: "Кластер", body: "Дві клітики можуть утворювати кластер, де форма залежить від їхніх ролей.", examples: [ex("Dei-lho ontem.","Я дав/дала йому це вчора.",{ variety: "PT", register: "formal" })] },
      { title: "Розмовна PT-BR", body: "У розмовній PT-BR прямий додаток може реалізуватися тонічною формою ele/ela.", examples: [ex("Eu vi ele ontem.","Я бачив/бачила його вчора.",{ variety: "BR", register: "colloquial" })] },
    ],
    mistakes: [
      mistake("вибирати lhe лише через українське «йому/їй»","встановлювати роль аргументу та рамку дієслова","Український відмінок не є прямою таблицею португальських клітик."),
      mistake("вважати PT-BR і PT-PT однаковими щодо прямого об'єкта","позначати різновид і регістр","Розподіл тонічних і клітичних форм залежить від різновиду та стилю."),
    ],
    ukrainian: "Українські «його/йому» корисні як контраст, але спочатку визначайте аргументну роль і португальську модель.",
    brPt: "У PT-BR розмовні моделі прямого додатка з ele/ela широко засвідчені; формальні й письмові моделі та PT-PT мають інший розподіл клітичних форм. Не змішуйте опис розмовного вживання з нормативною моделлю іншого різновиду.",
    regional: "Для кластерів і позиції клітики завжди вказуйте, яку норму та регістр описуєте, якщо варіантність є суттєвою.",
    learnerQuestions: ["Який аргумент замінюється?", "Яка його синтаксична роль?", "Яка форма клітики відповідає цій ролі в цільовому різновиді?", "Де стоїть клітика?", "Чи є кластер і чи впливає на нього регістр?"],
  },
  {
    id: "verb-meaning-alternations", slug: "verb-meaning-alternations", category: "valency",
    titleUk: "Зміна рамки зі зміною значення", titlePt: "Alternâncias de regência e significado", titleEn: "Meaning and valency alternations",
    summary: "Полісемія, різні аргументні структури та прийменникові рамки.",
    aliases: ["зміна керування","полісемія","alternâncias","meaning frames"],
    related: ["verb-valency-frames","verb-preposition","false-friends","verb-government-alternations"],
    intro: "Полісемічне дієслово не обов'язково зберігає одну синтаксичну рамку в усіх значеннях. Для студента безпечніше вчити пару «значення + рамка» й окремо позначати різновид або регістр, якщо вони мають значення.",
    formulas: [{ label: "Альтернація", pattern: "значення₁ + frame₁ ↔ значення₂ + frame₂", note: "Зміна рамки може бути пов'язана зі зміною значення, лексичною альтернативою або різновидом." }],
    uses: [
      { title: "assistir", body: "Зі значенням «бути присутнім/дивитися» та зі значенням «доглядати» дієслово має різні рамки.", examples: [ex("Assisti ao concerto.","Я був/була на концерті."),ex("Assisti o doente.","Я доглядав/доглядала хворого.",{ variety: "BR" })] },
      { title: "lembrar / lembrar-se", body: "Наявність se та модель доповнення треба вивчати разом із конкретною лексемою.", examples: [ex("Lembro-me do nome.","Я пам'ятаю ім'я.",{ variety: "PT" }),ex("Lembrei o nome.","Я згадав/згадала ім'я.",{ variety: "BR" })] },
      { title: "Неузагальнення", body: "Одна пара прикладів не дає права поширювати рамку на всі дієслова з подібним значенням.", examples: [ex("Avisei-o do problema.","Я попередив/попередила його про проблему."),ex("Informei-o sobre a mudança.","Я повідомив/повідомила його про зміну.")] },
    ],
    mistakes: [
      mistake("вчити один прийменник як незмінну властивість усіх значень дієслова","вчити значення разом із рамкою","Полісемія та лексична селекція можуть змінювати синтаксичну модель."),
      mistake("робити з одного варіанта універсальну норму","позначати різновид, регістр і словникову засвідченість","Керування може бути варіантним або лексично обмеженим."),
    ],
    ukrainian: "Український переклад може бути однаковим для різних португальських рамок. Саме тому для навчання важливо фіксувати значення, аргументи, прийменник і різновид разом.",
    regional: "Особливо обережно ставтеся до контрастів BR/PT: якщо приклад є типовим для одного різновиду, не подавайте його як універсальну норму всієї португаломовної спільноти.",
    learnerQuestions: ["Яке значення дієслова активне?", "Які аргументи воно вибирає в цьому значенні?", "Чи змінився прийменник або тип доповнення?", "Чи форма маркована різновидом або регістром?", "Чи альтернативна рамка справді синонімічна?"],
  },
  {
id: "oblique-complements",
slug: "oblique-complements",
category: "valency",
titleUk: "Облічні (прийменникові) комплементи",
titlePt: "Complementos oblíquos",
titleEn: "Oblique complements",
summary: "Як відрізнити вибраний прийменниковий аргумент від вільної обставини й об'єктних комплементів.",
aliases: [
      "oblique complement",
      "complemento oblíquo",
      "прийменниковий аргумент"
    ],
related: [
      "verb-complement-types",
      "government-overview",
      "argument-vs-adjunct",
      "null-oblique-objects",
      "verb-valency-frames"
    ],
status: "draft",
depth: "high",
ukrainianContrast: "high",
intro: "**Oblique complement** (`complemento oblíquo`) — прийменниковий компонент, який у конкретному значенні предиката заповнює вибрану ним позицію. Він не тотожний прямому об'єкту, дативному непрямому об'єкту або будь-якій вільній обставині. Назви й межі функцій у граматиках можуть відрізнятися; для навчання показуйте селекцію предиката та форму реалізації.",
uses: [
      {
title: "Вибраний прийменниковий компонент",
body: "Предикат відкриває локативну, тематичну або іншу PP-позицію.",
examples: [
          {
pt: "A Ana mora em Lisboa.",
uk: "Ана живе в Лісабоні."
          },
          {
pt: "O Rui gosta de música.",
uk: "Руї любить музику."
          },
          {
pt: "Preciso de ajuda.",
uk: "Мені потрібна допомога."
          }
        ]
      },
      {
title: "Контраст із вільною обставиною",
body: "Час або спосіб часто додається незалежно від валентності конкретного дієслова.",
examples: [
          {
pt: "A Ana trabalhou ontem.",
uk: "Ана працювала вчора."
          },
          {
pt: "A Ana trabalhou em Lisboa ontem.",
uk: "Ана працювала в Лісабоні вчора."
          }
        ]
      },
      {
title: "PP не завжди є облічним комплементом",
body: "PP може залежати від іменника/прикметника або бути вільним модифікатором.",
examples: [
          {
pt: "Tenho orgulho de ti.",
uk: "Я пишаюся тобою."
          },
          {
pt: "O livro na mesa é meu.",
uk: "Книжка на столі — моя."
          }
        ]
      }
    ],
examples: [
      {
pt: "Ele depende dos pais.",
uk: "Він залежить від батьків."
      },
      {
pt: "A Ana pôs o livro na mesa.",
uk: "Ана поклала книжку на стіл."
      }
    ],
exceptions: "Не визначайте аргумент лише за обов'язковістю: аргументи можуть опускатися в контексті, а деякі обставини потрібні для природної інтерпретації. Використовуйте разом селекцію, значення й контрастні рамки.",
mistakes: [
      {
wrong: "вважати кожну PP після дієслова обставиною",
right: "перевіряти, чи вибирає її конкретне значення предиката",
why: "Лексична валентність може вимагати прийменникового аргументу."
      },
      {
wrong: "вважати кожну PP аргументом",
right: "перевіряти, чи це вільний модифікатор або залежний іншої вершини",
why: "PP може модифікувати іменник, прикметник або всю клаузу."
      }
    ],
ukrainian: "Українська часто кодує аналогічні відношення відмінком (`залежати від`, `пишатися кимось`), а португальська — прийменником і лексичною моделлю.",
brPt: "Термінологія й окремі рамки можуть різнитися між PT-BR та PT-PT; не створюйте універсальної таблиці з одного різновиду.",
regional: "Приклади ілюструють типи; конкретні лексичні рамки перевіряйте за словниками й корпусами.",
sources: [
      {
label: "VISL Portuguese Syntax — Syntax manual",
url: "https://edu.visl.dk/visl/pt/info/syntaxmanual_2.html",
note: "Clause constituents, valency and argument/adjunct distinction."
      },
      {
label: "Ciberdúvidas — Complemento indireto e complemento oblíquo",
url: "https://ciberduvidas.iscte-iul.pt/consultorio/perguntas/complemento-indireto-e-complemento-obliquo/30590",
note: "Критерії розрізнення непрямого додатка й облічного комплемента."
      }
    ],
formulas: [
      {
label: "Типова рамка",
pattern: "V + P + NP / clause",
note: "Прийменник може бути частиною лексичної моделі: gostar de, precisar de, morar em."
      }
    ],
markers: [
      "complemento oblíquo",
      "regência",
      "preposição",
      "argumento",
      "adjunto"
    ]
  },
  {
id: "predicative-complements",
    slug: "predicative-complements",
    category: "valency",
    titleUk: "Предикативний комплемент",
    titlePt: "Complemento predicativo",
    titleEn: "Predicative complements",
    summary: "Предикація про підмет або прямий додаток: форми, дієслівні рамки та діагностика.",
    aliases: ["predicative complement", "complemento predicativo", "subject predicative", "object predicative"],
    related: ["predicate-structure", "verb-complement-types", "predicative-adjectives", "complex-predicates", "verb-valency-frames"],
    status: "draft",
    depth: "high",
    ukrainianContrast: "high",
    intro: "**Предикативний комплемент** (complemento predicativo) не називає просто ще одного учасника дії, а приписує властивість, стан, ідентифікацію або характеристику підмету чи прямому додатку. Порівняйте A Ana está cansada — cansada характеризує підмет — і Considero a Ana competente — competente характеризує прямий додаток a Ana. Для аналізу важливо встановити, до якого саме компонента належить предикація.",
    definition: "У традиційній португальській шкільній термінології розрізняють predicativo do sujeito, який уживається з дієсловом-копулою, і predicativo do complemento direto, який вибирає дієслово transitivo-predicativo разом із прямим додатком. Обидва компоненти є частиною предиката й установлюють відношення предикації, але відрізняються тим, про який саме аргумент висловлюється властивість.",
    uses: [
      {
        title: "Predicativo do sujeito — характеристика підмета",
        body: "Verbo copulativo (ser, estar, ficar, parecer, permanecer, continuar та ін.) пов'язує підмет із предикативним компонентом. Він може бути групою іменника, прикметника, прийменника або прислівника. Список дієслів не механічний: деякі з них мають і повнозначні, не копульні вживання.",
        examples: [
          { pt: "A Maria é professora.", uk: "Марія — викладачка.", note: "Група іменника: професія/ідентифікація підмета." },
          { pt: "A Ana está cansada.", uk: "Ана втомлена.", note: "Група прикметника: стан підмета." },
          { pt: "As calças são de ganga.", uk: "Штани з деніму.", note: "Група прийменника: характеристика підмета." },
          { pt: "O doente está mal.", uk: "Хворому зле.", note: "Група прислівника в традиційному функційному описі." },
        ],
      },
      {
        title: "Predicativo do complemento direto — характеристика об'єкта",
        body: "Verbo transitivo-predicativo вибирає прямий додаток і додатковий предикативний компонент, який характеризує саме цей додаток. Типові дієслова: considerar, achar, julgar, declarar, nomear, eleger, apelidar. Не ототожнюйте предикатив із самим прямим додатком.",
        examples: [
          { pt: "Considero a Ana competente.", uk: "Вважаю Ану компетентною.", note: "a Ana — прямий додаток; competente — predicativo do complemento direto." },
          { pt: "Nomearam o Rui diretor.", uk: "Руї призначили директором.", note: "o Rui — прямий додаток; diretor приписує йому статус." },
          { pt: "Acharam o livro sem interesse nenhum.", uk: "Вони визнали книжку зовсім нецікавою.", note: "Прийменникова група характеризує прямий додаток." },
          { pt: "Trataram a vizinha por avó.", uk: "До сусідки зверталися як до бабусі.", note: "Прийменниковий предикатив після дієслова tratar." },
        ],
      },
      {
        title: "Діагностика прямого додатка та предикатива",
        body: "У Considero a Ana competente групу a Ana можна замінити прямим об'єктним клітиком: Considero-a competente. Клітик замінює прямий додаток, а competente залишається й далі характеризує його. Це корисна діагностика (substituição por clítico), але не універсальний тест для всіх рамок. У копульній конструкції A Ana está cansada такого прямого додатка немає: предикатив приписує стан підмету.",
        examples: [
          { pt: "Considero a Ana competente. → Considero-a competente.", uk: "Вважаю Ану компетентною. → Вважаю її компетентною.", note: "Заміна прямого додатка клітиком не усуває предикатив." },
          { pt: "A Ana está cansada.", uk: "Ана втомлена.", note: "Предикатив стосується підмета, а не прямого додатка." },
        ],
      },
      {
        title: "Предикатив чи обставина способу",
        body: "Порівняйте характеристику учасника зі способом виконання дії. cansada у A Ana chegou cansada характеризує стан Ани; rapidamente у A Ana chegou rapidamente описує спосіб прибуття. Водночас прикметник у chegou cansada може аналізуватися як вторинна предикація або як обставинний компонент у різних граматичних рамках; не використовуйте цей приклад як єдиний тест.",
        examples: [
          { pt: "A Ana chegou cansada.", uk: "Ана приїхала втомлена.", note: "Вторинна предикація про стан підмета; синтаксичний аналіз залежить від рамки." },
          { pt: "A Ana chegou rapidamente.", uk: "Ана приїхала швидко.", note: "Прислівник способу описує дію, а не властивість учасника." },
        ],
      },
      {
        title: "Форма дієслова не визначає функцію сама по собі",
        body: "Дієслова ser, estar, ficar, andar і continuar можуть мати різні функції залежно від значення та конструкції. Continuamos silenciosos має копульне прочитання, а Continuamos a marcha — повнозначне дієслово з прямим додатком. Аналізуйте конкретне речення, а не лише словниковий список дієслів.",
        examples: [
          { pt: "Continuamos silenciosos.", uk: "Ми залишалися мовчазними.", note: "Continuar пов'язує підмет із предикативом." },
          { pt: "Continuamos a marcha.", uk: "Ми продовжили марш.", note: "Continuar ужито як повнозначне дієслово." },
        ],
      },
    ],
    examples: [
      { pt: "Os alunos parecem preparados.", uk: "Учні здаються підготовленими." },
      { pt: "Declararam a sessão aberta.", uk: "Засідання оголосили відкритим." },
      { pt: "Considero-a competente.", uk: "Вважаю її компетентною." },
    ],
    exceptions: "Не кожен прикметник після дієслова має однаковий аналіз: chegou cansada може трактуватися як вторинна предикація або обставинний компонент залежно від рамки й теорії. Деякі дієслова (estar, ficar, andar, continuar) можуть функціонувати як копульні або як повнозначні; вирішальними є значення та синтаксична рамка.",
    mistakes: [
      { wrong: "вважати cansada в A Ana está cansada прямим додатком", right: "визначити, що cansada характеризує підмет", why: "Копульна конструкція поєднує підмет із predicativo do sujeito." },
      { wrong: "вважати a Ana та competente двома прямими додатками", right: "розрізнити прямий додаток і predicativo do complemento direto", why: "competente приписує властивість a Ana, а не називає другого учасника." },
      { wrong: "ототожнювати predicativo з прислівником способу", right: "перевіряти, чи описано стан учасника або спосіб дії", why: "competente характеризує Ana; rapidamente описує дію." },
      { wrong: "класифікувати estar, ficar або continuar лише за списком", right: "аналізувати значення дієслова в конкретній конструкції", why: "Те саме дієслово може мати копульне й повнозначне вживання." },
    ],
    ukrainian: "Український складений іменний присудок і конструкції «вважаю її компетентною» дають близькі паралелі. В обох мовах важливо розрізняти учасника, якого характеризують, і сам предикативний компонент; однак синтаксичні назви й критерії шкільних граматик можуть відрізнятися.",
    brPt: "Наведені функційні розрізнення подано як базовий синтаксичний опис, а не як контраст PT-BR/PT-PT. Не переносіть приклади й термінологію одного шкільного стандарту на всі різновиди без окремих джерел.",
    regional: "Португальські граматичні школи можуть по-різному аналізувати приклади вторинної предикації та локативні групи після ser/estar. У довіднику такі випадки позначено як залежні від рамки, а не подано як беззаперечні.",
    sources: [
      { label: "Ciberdúvidas — Predicativo do sujeito ‘vs.’ complementos", url: "https://ciberduvidas.iscte-iul.pt/consultorio/perguntas/predicativo-do-sujeito-vs-complementos/17832", note: "Subject predicative vs direct/indirect complements; predication relation and constituent forms." },
      { label: "Direção-Geral da Educação — GTA 16: Constituintes da frase e funções sintáticas, p. 8", url: "https://estudoautonomo.dge.mec.pt/sites/default/files/2025-02/GTA%2016_Portugu%C3%AAs.%C2%BA%20ano_tema%204_Constituintes%20da%20frase%20e%20fun%C3%A7oes%20sintaticas.pdf#page=8", note: "Subject and direct-object predicatives, verb classes and constituent groups." },
      { label: "Dicionário Terminológico — Predicativo do sujeito e verbos copulativos", url: "https://area.dge.mec.pt/gramatica/DT_2008.pdf#page=79", note: "Formal definitions and group types for subject predicatives." },
      { label: "Ciberdúvidas — Sobre os verbos copulativos (ou predicativos)", url: "https://ciberduvidas.iscte-iul.pt/consultorio/perguntas/sobre-os-verbos-copulativos-ou-predicativos/34417", note: "Context-sensitive distinction between copular and transitive-predicative uses." },
    ],
    formulas: [
      { label: "Predicativo do sujeito", pattern: "SUBJECT + COPULAR VERB + PREDICATIVE", note: "ser/estar/ficar/parecer + group nominal, adjectival, prepositional or adverbial." },
      { label: "Predicativo do complemento direto", pattern: "TRANSITIVE-PREDICATIVE VERB + DIRECT OBJECT + PREDICATIVE", note: "The predicative attributes a property/state to the direct object." },
    ],
    markers: [
      "predicativo do sujeito",
      "predicativo do complemento direto",
      "verbo copulativo",
      "verbo transitivo-predicativo",
      "predicação",
      "grupo nominal",
      "grupo adjetival",
      "grupo preposicional",
      "grupo adverbial",
    ]
  },
  {
    id: "nominal-government", slug: "nominal-government", category: "valency",
    titleUk: "Керування іменників, прикметників і прислівників",
    titlePt: "Regência nominal",
    titleEn: "Nominal government",
    summary: "Як іменні слова вибирають прийменникове доповнення та чому їхні рамки не завжди повторюють дієслівні.",
    aliases: ["іменне керування", "regência nominal", "noun government", "nominal government", "керування іменників"],
    related: ["government-overview", "adjective-government", "noun-complements", "prepositions-overview", "preposition-meaning-contrasts"],
    status: "draft", depth: "high",
    intro: "Керування стосується не лише дієслів. Іменник, прикметник або прислівник може вимагати доповнення, яке вводиться певним прийменником: necessidade de ajuda, confiança em alguém, fiel a alguém, perto de casa. Такий зв'язок називають regência nominal. Важливо не плутати його з будь-якою групою de після іменника: у livro de Maria de Maria може позначати власника/відношення, а в necessidade de ajuda група заповнює змістову позицію іменника necessidade.",
    definition: "Іменне керування — залежність, за якої іменник, прикметник або прислівник ліцензує доповнення, зазвичай прийменникову групу. Прийменник належить до моделі конкретного керівного слова й іноді варіює залежно від значення, типу комплемента, регістру та різновиду.",
    formulas: [
      { label: "Іменник + прийменниковий комплемент", pattern: "N + de / a / em / com / por + NP ou infinitivo", note: "necessidade de ajuda; confiança em alguém; respeito pelas regras." },
      { label: "Прикметник + комплемент", pattern: "ADJ + a / de / em / com / por + NP ou infinitivo", note: "fiel a alguém; capaz de resolver; interessado em música; contente com o resultado." },
      { label: "Прислівник + комплемент", pattern: "ADV + de / a + NP", note: "perto de casa; relativamente a este tema." }
    ],
    uses: [
      { title: "Керування іменника", body: "Абстрактні іменники часто відкривають позицію для змісту, адресата, об'єкта або джерела почуття/стану. Прийменник треба вивчати з іменником, а не виводити лише з українського відмінка.", examples: [
        ex("A necessidade de ajuda é evidente.", "Потреба в допомозі очевидна."),
        ex("Tenho confiança no projeto.", "Я маю довіру до проєкту."),
        ex("O respeito pelas regras é importante.", "Повага до правил важлива."),
        ex("A admiração por aquela autora é conhecida.", "Захоплення тією авторкою відоме.")
      ] },
      { title: "Керування прикметника", body: "Прикметники також вибирають прийменникові комплементи: capaz de, fiel a, interessado em, contente com. Схожий переклад українською не гарантує однакового прийменника.", examples: [
        ex("Ela é capaz de resolver o problema.", "Вона здатна розв'язати проблему."),
        ex("Ele é fiel aos amigos.", "Він відданий друзям."),
        ex("Estou interessado em linguística.", "Я цікавлюся лінгвістикою."),
        ex("Ficámos contentes com o resultado.", "Ми були задоволені результатом.")
      ] },
      { title: "Керування прислівника", body: "Деякі прислівники та прислівникові вирази також відкривають прийменникову позицію: perto de, longe de, relativamente a. Відрізняйте таке доповнення від вільної обставини місця, якщо структура та значення цього вимагають.", examples: [
        ex("A estação fica perto do centro.", "Станція розташована поблизу центру."),
        ex("Relativamente a este assunto, não tenho comentários.", "Щодо цього питання я не маю коментарів.")
      ] },
      { title: "Рамка може відрізнятися від спорідненого дієслова", body: "Не припускайте, що іменник автоматично зберігає прийменник дієслова. Порівняйте поважати когось і мати повагу до когось: у португальській verb respeitar може мати прямий додаток, тоді як substantivo respeito часто вводить комплемент через a/por/com тощо залежно від рамки й контексту.", examples: [
        ex("Respeito as regras.", "Я поважаю правила."),
        ex("Tenho respeito pelas regras.", "Я маю повагу до правил.")
      ] },
      { title: "Керування з варіантністю", body: "Деякі іменні слова допускають більше ніж один прийменник, але це не означає довільного вибору. Необхідний для іменника комплемент може мати різні моделі з іменною групою та інфінітивом; значення і контекст уточнюють вибір.", examples: [
        ex("Os dados são necessários à análise.", "Дані необхідні для аналізу."),
        ex("O equipamento é necessário para analisar os resultados.", "Обладнання потрібне, щоб проаналізувати результати."),
        ex("Tenho dificuldade em aprender esta língua.", "Мені важко вивчати цю мову.")
      ] }
    ],
    examples: [
      ex("A confiança nos dados é essencial.", "Довіра до даних є необхідною."),
      ex("Ela está habituada a trabalhar cedo.", "Вона звикла рано працювати."),
      ex("O documento é referente ao projeto.", "Документ стосується проєкту.")
    ],
    mistakes: [
      mistake("fiel dos amigos", "fiel aos amigos", "У цьому значенні типовою моделлю прикметника fiel є a."),
      mistake("interessado por música як автоматична заміна interessado em", "interessado em música", "Для значення «зацікавлений у» звичною є рамка interessado em."),
      mistake("вважати livro de Maria і necessidade de ajuda однаковим типом доповнення", "розрізняти відношення/модифікацію та комплемент, вибраний іменником", "Не кожна прийменникова група після іменника є regência nominal."),
      mistake("переносити прийменник із спорідненого дієслова на іменник", "перевіряти керування кожної лексеми окремо", "Іменник і дієслово можуть мати різні валентні рамки.")
    ],
    ukrainian: "Українські конструкції «потреба в», «довіра до», «відданий комусь», «зацікавлений у» допомагають зрозуміти відношення, але не задають португальський прийменник. Записуйте лексему разом із комплементом: necessidade de, confiança em, fiel a, interessado em.",
    brPt: "Поняття іменного керування спільне, але окремі моделі й нормативні переваги можуть різнитися. Не маркуйте загальну конструкцію як виключно PT-PT або PT-BR без окремих словникових чи корпусних доказів.",
    regional: "Приклади демонструють моделі, а не вичерпний список усіх можливих прийменників. Для іменних слів із варіантним керуванням треба звіряти значення та тип комплемента за словником/корпусом.",
    sources: [
      { label: "Ciberdúvidas — Regência nominal", url: "https://ciberduvidas.iscte-iul.pt/consultorio/perguntas/regencia-nominal/7819", note: "Приклади керування іменників і прикметників, зокрема confidence, respeito, semelhante." },
      { label: "Ciberdúvidas — O uso das preposições nas regências nominais", url: "https://ciberduvidas.iscte-iul.pt/consultorio/perguntas/o-uso-das-preposicoes-nas-regencias-nominais/24570", note: "Варіантність прийменників і залежність від лексеми/типу комплемента." },
      { label: "Linguagem.pt — Agreement and government", url: "https://linguagem.pt/en/gramatica/concordancia-e-regencia/", note: "Огляд verbal, nominal and adjectival government для PT-PT." },
      { label: "Ciberdúvidas — A regência de necessário", url: "https://ciberduvidas.iscte-iul.pt/consultorio/perguntas/a-regencia-de-necessario/25934", note: "Різні моделі necessário a/para з іменною групою та інфінітивом." },
      { label: "CESAD/UFS — Introdução à Sintaxe: A Regência", url: "https://cesad.ufs.br/ORBI/public/uploadCatalago/13201528042015Lingua_Portuguesa_I_Aula_7.pdf#page=5", note: "Розрізнення regência nominal і verbal та приклади." }
    ]
  },
];
