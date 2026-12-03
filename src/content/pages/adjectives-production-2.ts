import type { GrammarPage } from "../types";
import { ex, mistake, page } from "../helpers";

const G1 = "https://gulbenkian.pt/publications/gramatica-do-portugues-vol-i/";
const G2 = "https://gulbenkian.pt/publications/gramatica-do-portugues-vol-ii/";
const CAM = "https://www.instituto-camoes.pt/activity/centro-virtual/referencial-camoes-ple";

export const pages: GrammarPage[] = [
  page({
    id: "adjective-coordination", slug: "adjective-coordination", category: "adjectives",
    titleUk: "Однорідні прикметники", titlePt: "Coordenação de adjetivos", titleEn: "Adjective coordination",
    summary: "Як поєднувати два або більше прикметників у межах однієї іменної групи.",
    aliases: ["однорідні прикметники", "adjective coordination", "coordenação de adjetivos"],
    related: ["adjective-agreement", "adjective-position", "coordinating", "adjective-agreement"],
    status: "draft", origin: "handwritten", depth: "high", ukrainianContrast: "high",
    intro: "Два чи більше прикметників можуть спільно характеризувати один іменник. Важливо розрізняти просте накопичення характеристик, координацію через сполучник і складні випадки, де порядок прикметників впливає на інтерпретацію.",
    definition: "Координація прикметників — синтаксичне поєднання прикметників, які мають спільний зв'язок із тією самою іменною групою та можуть бути поєднані сполучником або іншим координувальним засобом.",
    uses: [
      { title: "Перелік", body: "Прикметники можуть подавати кілька окремих характеристик.", examples: [ex("uma casa grande e bonita", "великий і гарний будинок")] },
      { title: "Спільне узгодження", body: "Кожен прикметник має відповідати іменнику за релевантними категоріями.", examples: [ex("duas casas grandes e bonitas", "два великі й гарні будинки")] },
      { title: "Пунктуація та сполучники", body: "Коми й координувальні сполучники допомагають показати структуру, але їхня конкретна вживаність залежить від конструкції.", examples: [ex("um livro curto, claro e útil", "коротка, зрозуміла й корисна книжка")] }
    ],
    examples: [ex("uma casa grande e bonita", "великий і гарний будинок", { purpose: "production" }), ex("duas casas grandes e bonitas", "два великі й гарні будинки", { purpose: "comprehension" })],
    mistakes: [mistake("узгоджувати лише останній прикметник", "перевіряти кожен прикметник окремо та визначати, до якого іменника він належить", "Українська також узгоджує однорідні прикметники, тому помилка тут не є автоматичною для українськомовного студента.", "predicted-l1-transfer", "medium")],
    ukrainian: "Українська має дуже близьку модель однорідних прикметників, тому базова синтаксична схема легко переноситься. Окремо треба стежити за португальськими формами узгодження та пунктуацією.",
    sources: [{ label: "Fundação Calouste Gulbenkian — Gramática do Português, Vol. I", url: G1 }, { label: "Fundação Calouste Gulbenkian — Gramática do Português, Vol. II", url: G2 }]
  }),
  page({
    id: "adjective-intensification", slug: "adjective-intensification", category: "adjectives",
    titleUk: "Підсилення прикметників", titlePt: "Intensificação dos adjetivos", titleEn: "Adjective intensification",
    summary: "Як виражати вищий ступінь ознаки за допомогою прислівників та словотвірних форм.",
    aliases: ["підсилення прикметників", "adjective intensification", "intensificação dos adjetivos"],
    related: ["adverbs-degree", "absolute-superlative", "comparatives", "superlatives"],
    status: "draft", origin: "handwritten", depth: "high", ukrainianContrast: "high",
    intro: "Португальська має кілька засобів посилити прикметникову ознаку: прислівники міри, зокрема muito, та суфіксальні форми на -íssimo. Ці засоби не є повними синонімами: вони можуть відрізнятися за структурою, стилістичним ефектом і лексичною доступністю.",
    definition: "Інтенсифікація прикметника — збільшення ступеня вираженої ознаки за допомогою прислівникового, морфологічного або іншого конструкційного засобу.",
    uses: [
      { title: "Прислівникова інтенсифікація", body: "Muito може посилювати прикметник без зміни його морфологічної форми.", examples: [ex("muito importante", "дуже важливий")] },
      { title: "Суфіксальна форма", body: "Форми на -íssimo виражають високий ступінь ознаки.", examples: [ex("importantíssimo", "надзвичайно важливий")] },
      { title: "Не плутати з порівнянням", body: "Інтенсифікація не обов'язково встановлює порівняння з іншими референтами.", examples: [ex("A solução é muito simples.", "Рішення дуже просте.")] }
    ],
    examples: [ex("muito importante", "дуже важливий", { purpose: "production" }), ex("importantíssimo", "надзвичайно важливий", { purpose: "comprehension" }), ex("A solução é muito simples.", "Рішення дуже просте.", { purpose: "contrast" })],
    mistakes: [mistake("ототожнювати -íssimo з найвищим ступенем у групі", "розрізняти інтенсивність ознаки та порівняння одного референта з групою", "Українські «дуже» і «най-» також розрізняють ці значення, тому корисно використовувати цю позитивну аналогію.", "predicted-l1-transfer", "medium")],
    ukrainian: "Українська має прислівникове підсилення та суфіксальні моделі, тому функціональна відмінність між «дуже» і «най-» добре переноситься. Португальські форми та їхній стиль треба засвоювати окремо.",
    sources: [{ label: "Fundação Calouste Gulbenkian — Gramática do Português, Vol. I", url: G1 }, { label: "Camões — Referencial Camões PLE", url: CAM }]
  }),
  page({
    id: "analytic-adjective-degree", slug: "analytic-degree", category: "adjectives",
    titleUk: "Аналітичне вираження ступеня прикметника", titlePt: "Expressão analítica do grau do adjetivo", titleEn: "Analytic adjective degree",
    summary: "Система аналітичних засобів міри, інтенсивності, рівності та нерівності прикметникової ознаки.",
    aliases: ["аналітичний ступінь прикметника", "analytic adjective degree", "grau analítico", "intensifiers"],
    related: ["comparatives", "superlatives", "absolute-superlative", "adjective-intensification", "adverbs-degree"],
    status: "draft", origin: "handwritten", depth: "high", ukrainianContrast: "high",
    intro: "Ступінь прикметникової ознаки в португальській часто виражається не зміною самого прикметника, а окремими словами та конструкціями. Аналітичні засоби охоплюють порівняння (mais/menos/tão), інтенсивність (muito, bastante, extremamente), надмірність (demasiado, excessivamente) та достатність (suficientemente). Вони відрізняються шкалою, сферою дії, позицією та регістром.",
    definition: "Аналітичний ступінь — вираження міри або порівняльного значення прикметника за допомогою окремого модифікатора чи конструкції, а не лише синтетичної форми прикметника.",
    formation: "Порівняння: mais/menos + прикметник + (do) que; рівність: tão + прикметник + como/quanto; інтенсивність: muito/bastante/extremamente + прикметник; надмірність: demasiado/excessivamente + прикметник; достатність: suficientemente + прикметник. У конструкціях рівності з іменною або дієслівною кількістю вживаються tanto/tanta/tantos/tantas, а не незмінне tão.",
    uses: [
      { title: "Порівняльна перевага й нижчий ступінь", body: "Mais і menos стоять перед прикметником; порівняльний стандарт вводиться do que/que залежно від конструкції.", examples: [ex("A segunda tarefa é mais difícil do que a primeira.","Друге завдання складніше за перше."),ex("Este caminho é menos longo que o outro.","Цей шлях менш довгий, ніж інший.")] },
      { title: "Рівність", body: "Tão модифікує прикметник, а como/quanto вводить стандарт порівняння. Не змішуйте цю модель із tanto + іменник/кількісна структура.", examples: [ex("A sala é tão ampla como a outra.","Зала така ж простора, як інша."),ex("A sala tem tanta luz como a outra.","У залі стільки ж світла, як і в іншій.")] },
      { title: "Інтенсивність", body: "Muito, bastante, extremamente та particularmente підсилюють ознаку без обов'язкового порівняння з іншим референтом.", examples: [ex("O relatório é bastante claro.","Звіт доволі зрозумілий."),ex("A decisão é extremamente importante.","Рішення надзвичайно важливе.")] },
      { title: "Надмірність і достатність", body: "Demasiado/excessivamente подають ознаку як надмірну щодо контекстної норми; suficientemente — як достатню для певної мети.", examples: [ex("A água está demasiado fria.","Вода надто холодна."),ex("O texto é suficientemente claro para os alunos.","Текст достатньо зрозумілий для учнів.")] },
      { title: "Градуйованість прикметника", body: "Не кожен прикметник природно допускає ступенювання. Абсолютні й класифікаційні значення можуть вимагати спеціального контекстуального переосмислення.", examples: [ex("muito provável","дуже ймовірний"),ex("?? muito idêntico","сумнівне без спеціального контексту: idêntico вже виражає тотожність")] }
    ],
    examples: [ex("A proposta é mais simples do que parece.","Пропозиція простіша, ніж здається."),ex("O exercício é tão útil como o anterior.","Вправа така ж корисна, як попередня."),ex("O resultado é muito satisfatório.","Результат дуже задовільний."),ex("A sala não é suficientemente grande.","Зала недостатньо велика.")],
    mistakes: [
      mistake("tanto bonita como a outra","tão bonita como a outra","З прикметником ступінь рівності маркує tão; tanto узгоджується з іменником або кількісною структурою."),
      mistake("ототожнювати muito з найвищим ступенем","розрізняти інтенсивність без групи та відносний суперлатив у групі","Muito bonita не означає «найкрасивіша»."),
      mistake("вважати, що кожен прикметник вільно ступенюється","перевіряти семантичну градуйованість прикметника та контекст","Класифікаційні й абсолютні прикметники мають обмеження.")
    ],
    ukrainian: "Українські «дуже», «досить», «надто», «більш/менш» і «такий самий» дають функціональні відповідники, але португальські моделі розрізняють tão + прикметник і tanto + кількісну групу.",
    brPt: "Основні моделі спільні для PT-BR і PT-PT. Вибір como/quanto, do que/que, позиція окремих прислівників та їхня частотність залежать від конструкції, регістру й різновиду.",
    regional: "Описано загальні стандартні моделі; не всі інтенсифікатори мають однакову частотність у всіх країнах португаломовного простору.",
    sources: [{ label: "Fundação Calouste Gulbenkian — Gramática do Português, Vol. I", url: "https://gulbenkian.pt/publications/gramatica-do-portugues-vol-i/" }, { label: "Camões — Referencial Camões PLE", url: "https://www.instituto-camoes.pt/activity/centro-virtual/referencial-camoes-ple" }]
  }),
  page({
    id: "compound-adjectives", slug: "compound-adjectives", category: "adjectives",
    titleUk: "Складні прикметники", titlePt: "Adjetivos compostos", titleEn: "Compound adjectives",
    summary: "Структура складених прикметників, їхнє узгодження, написання через дефіс і лексикалізація.",
    aliases: ["складні прикметники", "compound adjectives", "adjetivos compostos"],
    related: ["word-formation-affixes", "adjective-agreement", "adjective-position", "adjective-substantivisation"],
    status: "draft", origin: "handwritten", depth: "high", ukrainianContrast: "high",
    intro: "Складений прикметник утворює одну лексичну або описову одиницю з двох чи більше компонентів. Компоненти можуть бути прикметниковими, іменниковими або іншими основами; написання разом, через дефіс чи окремо залежить від типу утворення та орфографічної конвенції. Не кожне сусідство двох прикметників є складним словом: uma casa grande e bonita — звичайна координація, а luso-brasileiro — складений прикметник.",
    definition: "Складений прикметник — прикметникова одиниця, утворена поєднанням кількох основ або лексичних компонентів, що функціонують як одна характеристика.",
    formation: "Розрізняйте координовані прикметники (claro e objetivo), лексикалізовані складення (luso-brasileiro) та колірні сполуки (azul-escuro, verde-garrafa). Узгодження не зводиться до правила «змінюються обидві частини»: воно залежить від внутрішньої структури й того, чи є другий компонент прикметником, іменником або невідмінюваною основою. У сумнівних випадках перевіряйте словникову фіксацію та чинні орфографічні правила.",
    uses: [
      { title: "Складення з двома прикметниковими компонентами", body: "У низці прозорих сполук обидва компоненти можуть узгоджуватися, але конкретну модель слід перевіряти для лексеми.", examples: [ex("acordo luso-brasileiro / relações luso-brasileiras","португальсько-бразильська угода / португальсько-бразильські відносини"),ex("criança surda-muda / crianças surdas-mudas","глухоніма дитина / глухонімі діти")] },
      { title: "Колірні сполуки", body: "У складених назвах кольорів морфологічна поведінка залежить від структури: другий компонент може бути іменниковим і не змінюватися.", examples: [ex("tecido azul-escuro / tecidos azul-escuros","темно-синя тканина / темно-сині тканини"),ex("sapatos verde-garrafa","взуття пляшково-зеленого кольору")] },
      { title: "Лексикалізовані та невідмінювані компоненти", body: "Окремі складені назви кольорів і термінологічні одиниці зберігають невідмінюваний компонент; не переносіть одну модель на всі сполуки.", examples: [ex("uma camisola cor-de-rosa / camisolas cor-de-rosa","рожева кофта / рожеві кофти")] },
      { title: "Складення проти координації", body: "Координація з'єднує два самостійні прикметники; складений прикметник є однією лексичною одиницею та може мати дефіс.", examples: [ex("um relatório claro e objetivo","зрозумілий і чіткий звіт"),ex("um estudo luso-brasileiro","португальсько-бразильське дослідження")] }
    ],
    examples: [ex("um acordo luso-brasileiro","португальсько-бразильська угода"),ex("duas crianças surdas-mudas","дві глухонімі дитини"),ex("tecidos azul-escuros","темно-сині тканини"),ex("flores cor-de-rosa","рожеві квіти")],
    mistakes: [
      mistake("писати кожне поєднання прикметників через дефіс","відрізняти координацію від лексикалізованого складення","um livro claro e útil — координація, luso-brasileiro — складений прикметник."),
      mistake("автоматично змінювати обидва компоненти кожного складеного прикметника","перевіряти структуру та словникову модель конкретної сполуки","Іменниковий компонент у назві кольору часто не відмінюється."),
      mistake("вважати всі назви кольорів однаково відмінюваними","розрізняти azul-escuro та cor-de-rosa / verde-garrafa","Морфологічна поведінка залежить від структури.")
    ],
    ukrainian: "Українські складні прикметники мають власні моделі написання й узгодження. Не переносіть автоматично українське написання через дефіс на португальську; визначайте, чи це координація, словотвірне складення або стійка назва кольору.",
    brPt: "Загальні принципи складення спільні для PT-BR і PT-PT, але орфографічну форму та продуктивність окремих сполук слід звіряти з актуальним словником і нормою.",
    regional: "Приклади ілюструють типи структур, а не вичерпний список. Для рідкісних і термінологічних форм словникова перевірка обов'язкова.",
    sources: [{ label: "Fundação Calouste Gulbenkian — Gramática do Português, Vol. I", url: "https://gulbenkian.pt/publications/gramatica-do-portugues-vol-i/" }, { label: "Acordo Ortográfico da Língua Portuguesa — Base XV", url: "https://www.portaldalinguaportuguesa.org/acordo.php?action=acordo&version=1990" }]
  })];