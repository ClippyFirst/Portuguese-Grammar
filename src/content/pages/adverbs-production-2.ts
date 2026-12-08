import type { GrammarPage } from "../types";
import { ex, mistake, page } from "../helpers";

const GULBENKIAN_II = "https://gulbenkian.pt/publications/gramatica-do-portugues-vol-ii/";
const GULBENKIAN_III = "https://gulbenkian.pt/publications/gramatica-do-portugues-vol-iii/";
const CAMOES_PLE = "https://www.instituto-camoes.pt/activity/centro-virtual/referencial-camoes-ple";

export const pages: GrammarPage[] = [
  page({
    id: "time-adverbs", slug: "time-adverbs", category: "adverbs",
    titleUk: "Часові прислівники та часові орієнтири", titlePt: "Advérbios e expressões temporais", titleEn: "Time adverbs and temporal adverbials",
    summary: "Як локалізувати подію, відраховувати час від контекстної точки, виражати частотність, тривалість і часову межу.",
    aliases: ["часові прислівники", "time adverbs", "advérbios de tempo", "temporal adverbials", "часові обставини"],
    related: ["adverbs-overview", "adverb-position", "aspect-overview", "ja-ainda", "duration-adverbs", "tense-aspect", "sequence-of-tenses"],
    status: "draft", origin: "handwritten", depth: "high", ukrainianContrast: "high",
    intro: "Часові прислівники та ширші часові прислівникові вирази не просто відповідають на питання «коли?». Вони можуть прив'язувати подію до моменту мовлення, повертати нас до вже введеного моменту оповіді, рахувати повторення, вимірювати тривалість або встановлювати межу інтервалу. Для правильної інтерпретації визначте не лише часовий вираз, а й точку відліку: момент мовлення, час іншої події чи контекстно заданий reference time (час відліку).",
    definition: "Часовий прислівник або прислівниковий вираз — слово чи конструкція, що локалізує ситуацію в часі, співвідносить її з часовою точкою/інтервалом або квантифікує її повторюваність і тривалість. До функціонального класу входять і багатослівні конструкції, не лише прислівники в вузькому морфологічному сенсі.",
    uses: [
      { title: "Дейктична локалізація: момент мовлення", body: "Hoje, ontem, amanhã, agora та neste momento відраховують час безпосередньо від ситуації мовлення. Їхнє значення залежить від того, коли саме вимовлено репліку; у непрямій мові точка відліку може зміщуватися.", examples: [ex("Hoje trabalho em casa.", "Сьогодні я працюю вдома."), ex("Ontem trabalhei até tarde.", "Учора я працював/працювала допізна."), ex("Amanhã vamos sair cedo.", "Завтра ми вийдемо рано.")] },
      { title: "Анафорична локалізація: час оповіді", body: "Então, naquele momento, no dia seguinte, dois dias antes та dois dias depois співвідносять подію з іншим моментом, уже відомим із контексту. Тому тоді/потім не завжди дорівнює agora/amanhã: точка відліку може бути в минулому або майбутньому щодо мовця.", examples: [ex("Cheguei na segunda-feira; no dia seguinte, comecei a trabalhar.", "Я приїхав у понеділок; наступного дня почав працювати."), ex("Naquele momento, ela ainda vivia em Lisboa.", "На той момент вона ще жила в Лісабоні.")] },
      { title: "Частотність і повторюваність", body: "Sempre, nunca, frequentemente, raramente, muitas vezes, todos os dias, uma vez por semana та duas vezes por mês кількісно описують повторення в інтервалі. Вони можуть утворювати звичне прочитання з presente або окреслювати повторювану серію в минулому; частотний вираз не визначає час самостійно.", examples: [ex("A Ana trabalha aqui todos os dias.", "Ана працює тут щодня."), ex("Telefonava à mãe duas vezes por semana.", "Він/вона телефонував/телефонувала матері двічі на тиждень."), ex("Raramente saímos durante a semana.", "Ми рідко виходимо протягом тижня.")] },
      { title: "Тривалість: durante, por та кількість часу", body: "Durante duas horas задає інтервал, протягом якого тривала ситуація. Por duas horas також трапляється як вираз тривалості; вибір por/durante залежить від різновиду, жанру та контексту, тому не встановлюйте універсального правила «одне лише для Бразилії, друге лише для Португалії». Без прийменника кількість часу теж може вимірювати тривалість: dormiu oito horas.", examples: [ex("Trabalhei durante duas horas.", "Я працював/працювала протягом двох годин."), ex("Vivi em Oslo por dois anos.", "Я прожив/прожила в Осло два роки.", { note: "Період подано як повністю минулий; por — один із засвідчених варіантів." }), ex("O bebé dormiu oito horas.", "Немовля спало вісім годин.")] },
      { title: "Початкова точка й період до теперішнього моменту", body: "Desde 2020 задає початкову межу інтервалу. Há três anos у конструкції з теперішнім часом часто означає, що ситуація почалася три роки тому й триває досі: Moro aqui há três anos. Це не те саме, що просте минуле з завершеним інтервалом.", examples: [ex("Moro aqui há três anos.", "Я живу тут уже три роки."), ex("Trabalho nesta empresa desde 2020.", "Я працюю в цій компанії з 2020 року."), ex("Já vivia aqui há três anos quando a conheci.", "Я вже три роки жив тут, коли познайомився з нею.")] },
      { title: "Кінцева межа та час до результату", body: "Até sexta-feira задає дедлайн або кінцеву межу. Em duas horas у телічному предикаті зазвичай вимірює час, потрібний для досягнення результату; порівняйте його з durante duas horas, яке саме по собі повідомляє про тривалість, а не про завершення.", examples: [ex("Vou terminar o relatório até sexta-feira.", "Я закінчу звіт до п'ятниці."), ex("A Marta leu o relatório em duas horas.", "Марта прочитала звіт за дві години."), ex("A Marta leu durante duas horas.", "Марта читала протягом двох годин; завершення не стверджується.")] },
      { title: "Часовий вираз і вибір часу/аспекту", body: "Часовий вираз обмежує можливу інтерпретацію, але не механічно «вимагає» одного часу. Ontem часто співвідноситься з pretérito perfeito для завершеної події; imperfeito (imperfect) може описувати фон або звичку в минулому; já tinha saído ставить вихід перед минулою точкою відліку. Важливі відношення між моментом мовлення, reference time та часом події.", examples: [ex("Ontem, a Ana chegou às oito.", "Учора Ана приїхала о восьмій."), ex("Às oito, a Ana ainda trabalhava.", "О восьмій Ана ще працювала."), ex("Quando cheguei, a Ana já tinha saído.", "Коли я прийшов/прийшла, Ана вже пішла.")] },
    ],
    examples: [
      ex("Hoje trabalho em casa.", "Сьогодні я працюю вдома.", { purpose: "production" }),
      ex("Ontem trabalhei até tarde.", "Учора я працював/працювала допізна.", { purpose: "production" }),
      ex("A Ana trabalha aqui todos os dias.", "Ана працює тут щодня.", { purpose: "comprehension" }),
      ex("Moro aqui há três anos.", "Я живу тут уже три роки.", { purpose: "contrast" }),
      ex("Quando cheguei, a Ana já tinha saído.", "Коли я прийшов/прийшла, Ана вже пішла.", { purpose: "comprehension" }),
    ],
    mistakes: [
      mistake("перекладати já та ainda лише як «вже» й «ще»", "визначати часову точку відліку та очікувану зміну", "У наративі já/ainda можуть бути прив'язані до минулого reference time, а не до моменту мовлення.", "predicted-l1-transfer", "high"),
      mistake("ототожнювати durante duas horas та em duas horas", "відрізняти тривалість інтервалу від часу до досягнення результату", "Перше вимірює тривалість; друге з телічним предикатом може вимірювати час до кульмінації.", "editorial", "high"),
      mistake("вважати há três anos і desde 2020 повними синонімами", "розрізняти кількість часу від початкової точки", "há + тривалість і desde + початкова дата/точка мають різну форму.", "predicted-l1-transfer", "high"),
    ],
    ukrainian: "Українські «сьогодні», «учора», «щодня», «протягом години», «від 2020 року» дають корисні відповідники. Але португальські вирази треба аналізувати за точкою відліку, типом інтервалу й аспектом предиката, а не лише за перекладом.",
    regional: "Основні дейктичні й анафоричні часові вирази спільні для PT-PT і PT-BR. У тривалості є варіантність por/durante та залежність від жанру й корпусу; не подавайте її як жорстку географічну опозицію.",
    brPt: "Порівняння PT-PT і PT-BR для por/durante має спиратися на корпус, жанр і часову конструкцію. У цьому довіднику наведено засвідчені моделі, а не нормативний рейтинг одного прийменника.",
    sources: [
      { label: "Diana Santos — On the Variability of Portuguese Duration Adverbials with Por and Durante (Languages, 2024)", url: "https://www.mdpi.com/2226-471X/9/3/94" },
      { label: "Claudia Mendes Campos — O funcionamento semântico do par de advérbios já e ainda (Estudos Linguísticos, 2018)", url: "https://revistas.gel.org.br/estudos-linguisticos/article/download/1967/1358/0" },
      { label: "Linguateca — Chapter 4: Tense and aspect semantics", url: "https://www.linguateca.pt/Diana/download/cap4.pdf" },
      { label: "Fundação Calouste Gulbenkian — Gramática do Português, Vol. II", url: GULBENKIAN_II },
      { label: "Fundação Calouste Gulbenkian — Gramática do Português, Vol. III", url: GULBENKIAN_III },
      { label: "Camões — Referencial Camões PLE", url: CAMOES_PLE },
    ]
  })]
