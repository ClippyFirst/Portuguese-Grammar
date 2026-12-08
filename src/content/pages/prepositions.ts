import type { GrammarPage } from "../types";
const p=(id:string,slug:string,t:string,pt:string,en:string,s:string,i:string,teachingNote:string,e:GrammarPage["examples"],r:string[]=[]):GrammarPage=>({id,slug,category:"prepositions",titleUk:t,titlePt:pt,titleEn:en,summary:s,aliases:[t,slug],related:r,intro:teachingNote ? `${i}\n\n${teachingNote}` : i,examples:e});
export const pages:GrammarPage[]=[
p("prepositions-overview","overview","Прийменники: система","Preposições","Prepositions overview","Основні прийменники та їхні функції.","Прийменники a, de, em, por, para, com, sem та інші вводять аргументи, обставини й сталі конструкції. Їх не можна повністю звести до українських відмінків.","Вивчайте прийменник разом із керуванням дієслова або сталою рамкою.",[{pt:"Vou a Lisboa.",uk:"Я їду до Лісабона."},{pt:"Moro em Lisboa.",uk:"Я живу в Лісабоні."}],["government-overview","contractions-overview"]),
p("prep-a","a","Прийменник a","Preposição a","Preposition a","Напрямок, адресат, час і керування.","a вводить низку різних відношень: напрямок, адресата, момент часу та аргумент деяких дієслів. Перед означеним артиклем виникають контракції ao, à, aos, às.","Не перекладайте a одним українським прийменником.",[{pt:"Vou ao Porto.",uk:"Я їду до Порту."},{pt:"Chego às oito.",uk:"Я прибуваю о восьмій."},{pt:"Dou o livro a Maria.",uk:"Я даю книжку Марії."}],["a-article","crase","government-overview"]),
p("prep-de","de","Прийменник de","Preposição de","Preposition de","Походження, належність, матеріал і багато керувальних моделей.","de має широкий спектр функцій: origem, posse, matéria, характеристика та інфінітивні конструкції. Перед артиклем він часто контрагується: do, da, dos, das.","Значення визначається конструкцією.",[{pt:"Sou de Kyiv.",uk:"Я з Києва."},{pt:"O livro de Maria.",uk:"Книжка Марії."}],["de-article","infinitive-prepositions"]),
p("prep-em","em","Прийменник em","Preposição em","Preposition em","Місце, час і стан.","em вводить місце, час та інші обставинні або лексикалізовані відношення. Перед артиклем виникають no, na, nos, nas.","Відрізняйте em від a у моделях руху та місця.",[{pt:"Estou em casa.",uk:"Я вдома."},{pt:"Moro no Porto.",uk:"Я живу в Порту."}],["em-article","existential"]),
p("prep-por","por","Прийменник por","Preposição por","Preposition por","Шлях, причина, засіб, тривалість та агент пасиву.","por має кілька системних значень і контрагується з артиклем у pelo/pela/pelos/pelas.","Не зводьте por до одного українського «через».",[{pt:"Passei por Lisboa.",uk:"Я проїхав/проїхала через Лісабон."},{pt:"Foi escrito por Ana.",uk:"Це було написано Аною."}],["por-article","ser-passive","por-para"]),
p("prep-para","para","Прийменник para","Preposição para","Preposition para","Напрямок, мета, адресат і призначення.","para часто виражає спрямованість до цілі, призначення або адресата. У розмовній мові, особливо в PT-BR, можливе скорочення pra.","Не змішуйте para з por лише за українським перекладом.",[{pt:"Vou para casa.",uk:"Я йду додому."},{pt:"Isto é para ti.",uk:"Це для тебе."}],["por-para","infinitive-prepositions"]),
p("por-para","por-para","por чи para","Por ou para","por vs para","Контраст траєкторії/причини та цілі/спрямованості.","Контраст залежить від конструкції. para часто кодує ціль, адресата або призначення; por — шлях, причину, обмін, тривалість або агента пасиву. Це не абсолютна семантична дихотомія.","Вивчайте дієслово та прийменникову рамку разом.",[{pt:"Estudo para aprender.",uk:"Я навчаюся, щоб навчитися."},{pt:"Passei por Coimbra.",uk:"Я проїхав/проїхала через Коїмбру."},{pt:"Estudei por duas horas.",uk:"Я вчився/вчилася дві години."},{pt:"O relatório é para amanhã.",uk:"Звіт потрібен до завтра."}],["prep-por","prep-para","government-overview"]),
{
 id:"prep-com",slug:"com-sem",category:"prepositions",
 titleUk:"com і sem",titlePt:"Com e sem",titleEn:"com and sem",
 summary:"Супровід, інструмент, спосіб, матеріал і відсутність; займенникові форми comigo тощо.",
 aliases:["com","sem","comigo","contigo","consigo","без"],
 related:["prepositional-pronouns","prep-de","prep-por","compound-prepositions"],
 intro:"Прийменники `com` і `sem` утворюють протиставну пару: `com` додає учасника, засіб або супровід, а `sem` прибирає його. Але переклад «з/без» не охоплює всіх уживань: `com` може вводити інструмент, спосіб або матеріал, а `sem` — відсутність очікуваного компонента. Важливо також відрізняти звичайний прийменник від злитих займенникових форм `comigo, contigo, consigo, connosco, convosco`.",
 definition:"`com` виражає супровід, інструмент, засіб, спосіб або інші залежні відношення; `sem` виражає відсутність. Обидва можуть вводити іменну групу, займенник або, у відповідних конструкціях, інфінітив.",
 formation:"com + іменна група: `com o João`; com + займенник: `com ele`; sem + іменна група: `sem açúcar`; sem + інфінітив: `sem dizer nada`. Для 1-ї та 2-ї особи після com уживаються спеціальні форми `comigo, contigo, connosco, convosco`; `consigo` має рефлексивне/ввічливе вживання залежно від контексту.",
 uses:[
  {title:"Супровід",body:"`com` показує, хто або що супроводжує суб'єкта.",examples:[{pt:"Vou com a minha irmã.",uk:"Я йду з моєю сестрою."},{pt:"Jantei com eles.",uk:"Я вечеряв/вечеряла з ними."}]},
  {title:"Інструмент і засіб",body:"`com` вводить предмет, яким виконують дію, або засіб, через який вона здійснюється.",examples:[{pt:"Cortei o pão com uma faca.",uk:"Я нарізав/нарізала хліб ножем."},{pt:"Escreveu com cuidado.",uk:"Він/вона писав/писала обережно."}]},
  {title:"Матеріал або склад",body:"У частині іменних конструкцій `com` описує наявність певного компонента.",examples:[{pt:"Um café com leite.",uk:"Кава з молоком."},{pt:"Uma casa com jardim.",uk:"Будинок із садом."}]},
  {title:"Відсутність",body:"`sem` позначає відсутній компонент; перед інфінітивом воно часто означає невиконання супровідної дії.",examples:[{pt:"Café sem açúcar.",uk:"Кава без цукру."},{pt:"Saiu sem dizer nada.",uk:"Він/вона вийшов/вийшла, нічого не сказавши."}]},
  {title:"Займенникові форми",body:"Після `com` не всі наголошені займенники зберігають звичайну форму: `comigo, contigo, connosco, convosco`. `Consigo` пов'язане з рефлексивним/ввічливим займенником `si`.",examples:[{pt:"Vem comigo.",uk:"Ходімо зі мною."},{pt:"Ele falou contigo.",uk:"Він поговорив із тобою."},{pt:"Ela levou o documento consigo.",uk:"Вона взяла документ із собою."}]}
 ],
 examples:[
  {pt:"Trabalho com dados.",uk:"Я працюю з даними."},
  {pt:"Não saio sem casaco.",uk:"Я не виходжу без пальта."},
  {pt:"Fiz isso com cuidado.",uk:"Я зробив/зробила це обережно."},
  {pt:"Ele saiu sem se despedir.",uk:"Він вийшов, не попрощавшись."}
 ],
 mistakes:[
  {wrong:"Vou com eu.",right:"Vou comigo.",why:"Після `com` для 1-ї особи однини використовується спеціальна форма `comigo`, а не звичайне `eu`."},
  {wrong:"Ela veio com mim.",right:"Ela veio comigo.",why:"`mim` — тонічна форма після багатьох прийменників, але після `com` існує спеціальна форма `comigo`."},
  {wrong:"Saiu sem falou comigo.",right:"Saiu sem falar comigo.",why:"Після `sem` для одночасного/супровідного суб'єкта типова інфінітивна конструкція: `sem + infinitivo`."}
 ],
 ukrainian:"Українські «з/із» і «без» часто передають базову опозицію, але український прийменник не передбачає португальської морфології `comigo/contigo`. Також українське орудне «ножем» у португальській зазвичай виражається `com + NP`: `com uma faca`.",
 brPt:"Базові функції `com/sem` спільні для PT-BR і PT-PT. Відрізняються, зокрема, форми займенників 1-ї та 2-ї особи множини: у PT-PT нормативні `connosco` і `convosco`, тоді як у PT-BR вживають `conosco`, а для звертання до кількох співрозмовників типовою є конструкція `com vocês` (замість `convosco`). Не змішуйте відповідники 1-ї особи `connosco/conosco` та 2-ї особи `convosco/com vocês`.",
 regional:"Опис стосується сучасної стандартної португальської. В окремих розмовних різновидах можливі ширші конструкції та скорочення, але базова семантична опозиція зберігається.",
 sources:[{label:"Camões — Referencial Camões PLE",url:"https://www.instituto-camoes.pt/activity/centro-virtual/referencial-camoes-ple"}],
 depth:"high"
},
{
  id: "prep-other",
  slug: "other",
  category: "prepositions",
  titleUk: "Інші прийменники",
  titlePt: "Outras preposições",
  titleEn: "Other prepositions",
  summary: "sobre, entre, até, desde, contra, perante, sob і вживання trás: просторові, часові та абстрактні відношення.",
  aliases: ["sobre", "entre", "até", "desde", "contra", "perante", "sob", "trás", "інші прийменники"],
  related: ["compound-prepositions", "prepositions-overview", "prep-a", "prep-de", "prep-em", "prep-por", "prep-para"],
  status: "draft",
  depth: "high",
  intro: "Прийменник не має одного незмінного українського відповідника: його внесок залежить від типу відношення, комплемента й конструкції. Ця сторінка розбирає сім частотних простих прийменників та окремо уточнює статус trás. Вона доповнює, а не замінює окремі сторінки про a, de, em, por, para і складені прийменникові сполуки. Не плутайте простий прийменник із прислівником або багатослівною locução prepositiva.",
  definition: "Прийменник — незмінна службова одиниця, яка встановлює відношення між компонентами та вводить комплемент: іменникову групу, займенник, прислівник або клаузу. Одне слово може виражати просторові, часові, тематичні, скалярні чи абстрактні відношення; конкретне прочитання визначає контекст.",
  uses: [
    { title: "sobre: положення й тема", body: "sobre позначає розташування вище/на поверхні або тему, щодо якої говорять, читають чи пишуть. Просторове значення не слід змішувати з sob («під»). У тематичному значенні sobre часто відповідає українському «про».", examples: [
      { pt: "O livro está sobre a mesa.", uk: "Книжка лежить на столі." },
      { pt: "Lemos um artigo sobre política.", uk: "Ми прочитали статтю про політику." },
      { pt: "Há uma taxa sobre a transação.", uk: "Існує збір із цієї транзакції." }
    ] },
    { title: "entre: проміжок, інтервал і вибір", body: "entre вводить просторовий або абстрактний проміжок, часовий інтервал чи множину альтернатив. У парній конструкції нормативна модель — entre X e Y; не змішуйте її з моделлю de X a Y.", examples: [
      { pt: "A farmácia fica entre o banco e a escola.", uk: "Аптека розташована між банком і школою." },
      { pt: "A reunião será entre janeiro e março.", uk: "Зустріч відбудеться між січнем і березнем." },
      { pt: "Temos de escolher entre A e B.", uk: "Маємо вибрати між A і B." }
    ] },
    { title: "até: межа й включення", body: "Як прийменник até задає просторову, часову або кількісну межу. Водночас até може бути прислівником включення («навіть»). Відрізняйте прийменникове até amanhã від прислівникового até o computador: у другому випадку воно не вводить кінцевої точки.", examples: [
      { pt: "Caminhámos até ao Gerês.", uk: "Ми йшли аж до Жереша.", variety: "PT" },
      { pt: "A exposição fica aberta até amanhã.", uk: "Виставка відкрита до завтра." },
      { pt: "O auditório recebe até 300 pessoas.", uk: "Аудиторія вміщує до 300 осіб." },
      { pt: "Todos participaram, até o computador entrou na brincadeira.", uk: "Усі взяли участь — навіть комп’ютер долучився до гри." }
    ] },
    { title: "desde: початкова точка", body: "desde позначає точку, від якої починається часовий або просторовий відлік. У парі desde ... até ... воно задає початок, а até — кінець. Не ототожнюйте його автоматично з de, яке має ширший спектр значень походження, належності, матеріалу й керування.", examples: [
      { pt: "Moro aqui desde a infância.", uk: "Я живу тут із дитинства." },
      { pt: "A estrada segue desde Lisboa até ao Porto.", uk: "Дорога простягається від Лісабона до Порту." },
      { pt: "Não nos vemos desde segunda-feira.", uk: "Ми не бачилися від понеділка." }
    ] },
    { title: "contra: опозиція й контакт", body: "contra виражає опозицію або фізичний контакт із поверхнею чи перешкодою. Переклад залежить від контексту: «проти», «об», «до».", examples: [
      { pt: "Votaram contra a proposta.", uk: "Вони проголосували проти пропозиції." },
      { pt: "Encostou a bicicleta contra a parede.", uk: "Він/вона притулив/притулила велосипед до стіни." }
    ] },
    { title: "perante: офіційна присутність", body: "perante часто має формальніший або інституційний відтінок і вводить особу, орган чи обставину, перед якими хтось постає або відповідає. У частині контекстів можливе diante de, але це не означає повної взаємозамінності.", examples: [
      { pt: "A testemunha falou perante o tribunal.", uk: "Свідок виступив перед судом." },
      { pt: "Manteve a calma perante a dificuldade.", uk: "Він/вона зберіг/зберегла спокій перед труднощами." }
    ] },
    { title: "sob: нижче й під впливом", body: "sob позначає нижче розташування або стан, умову, владу чи вплив. Порівняйте sob a mesa з sob pressão. У базовій просторовій парі sob означає «під», а sobre — «над/на поверхні».", examples: [
      { pt: "O gato dorme sob a mesa.", uk: "Кіт спить під столом." },
      { pt: "Trabalha sob pressão.", uk: "Він/вона працює під тиском." }
    ] },
    { title: "trás: інвентар і сучасні конструкції", body: "trás фігурує в традиційних переліках прийменників, але в сучасному вжитку часто трапляється в сполуках por trás de («позаду, за») або в прислівниковій конструкції para trás («назад»). Не аналізуйте ці рамки однаково: por trás de вводить залежний компонент, а para trás указує напрямок як прислівникова група.", examples: [
      { pt: "Há um jardim por trás da casa.", uk: "Позаду будинку є сад." },
      { pt: "Deu dois passos para trás.", uk: "Він/вона зробив/зробила два кроки назад." }
    ] }
  ],
  examples: [
    { pt: "O livro está sobre a mesa.", uk: "Книжка лежить на столі." },
    { pt: "A decisão será tomada entre hoje e amanhã.", uk: "Рішення ухвалять між сьогодні й завтра." },
    { pt: "Ficaremos aqui até sexta-feira.", uk: "Ми залишимося тут до п’ятниці." },
    { pt: "Trabalho nesta empresa desde 2020.", uk: "Я працюю в цій компанії з 2020 року." },
    { pt: "A manifestação foi contra a medida.", uk: "Демонстрація була спрямована проти цього заходу." },
    { pt: "Compareceu perante a comissão.", uk: "Він/вона з’явився/з’явилася перед комісією." },
    { pt: "O documento ficou sob sigilo.", uk: "Документ залишився під грифом таємності." }
  ],
  formulas: [
    { label: "Просторові межі", pattern: "desde + origem ... até + destino", note: "desde Lisboa até ao Porto; até ao Gerês." },
    { label: "Інтервал", pattern: "entre X e Y", note: "entre janeiro e março; entre Lisboa e Porto." },
    { label: "Тема", pattern: "sobre + assunto", note: "um artigo sobre política." },
    { label: "Опозиція", pattern: "contra + alvo", note: "votar contra a proposta." }
  ],
  mistakes: [
    { wrong: "вживати entre X a Y", right: "вживати entre X e Y", why: "Модель de X a Y має іншу структуру й підкреслює початкову та кінцеву точки." },
    { wrong: "вважати até лише прийменником", right: "розрізняти прийменник межі й прислівник включення", why: "У até amanhã є кінцева точка; у até o computador — значення «навіть»." },
    { wrong: "змішувати sob і sobre", right: "sob = під; sobre = над/на поверхні або про тему", why: "Ці форми мають протилежні просторові прочитання в базовій парі." },
    { wrong: "вважати perante і diante de повними синонімами", right: "перевіряти регістр і тип контексту", why: "perante особливо природне в офіційних та інституційних контекстах." },
    { wrong: "аналізувати para trás і por trás de як одну конструкцію", right: "відрізняти прислівниковий напрямок від прийменникової сполуки", why: "У para trás немає комплемента після trás; por trás de вводить залежну групу." }
  ],
  ukrainian: "Українська часто використовує відмінок або інший прийменник там, де португальська обирає конкретну прийменникову рамку. Вивчайте приклад разом із типом комплемента: «працювати під тиском» — sob pressão, але «стаття про політику» — artigo sobre política.",
  brPt: "Базові просторові й абстрактні значення зрозумілі в обох основних стандартах. Приклади з até ao відображають європейську форму; класифікація até як прислівника включення залежить від функції в конкретному реченні.",
  regional: "Сторінка описує спільне семантичне ядро й не претендує на повний регіональний атлас. Для відмінностей у частотності, скороченнях і синтаксичному статусі потрібні джерела, прив’язані до конкретного різновиду та регістру.",
  tables: [{
    caption: "Семантичні групи й контрастні рамки",
    headers: ["Відношення", "Форма", "Приклад", "Що перевірити"],
    rows: [
      ["Положення / тема", "sobre", "sobre a mesa; sobre política", "просторове чи тематичне прочитання"],
      ["Проміжок / вибір", "entre", "entre janeiro e março; entre A e B", "парна модель entre X e Y"],
      ["Кінцева межа", "até", "até ao Gerês; até sexta-feira", "прийменник чи прислівник включення"],
      ["Початкова межа", "desde", "desde a infância", "початок відліку, а не загальне походження"],
      ["Опозиція / контакт", "contra", "contra a proposta; contra a parede", "абстрактна чи фізична рамка"],
      ["Офіційна присутність", "perante", "perante o tribunal", "регістр та інституційний контекст"],
      ["Нижнє положення / умова", "sob", "sob a mesa; sob pressão", "просторове чи абстрактне прочитання"]
    ]
  }],
  sources: [
    { label: "Direção-Geral da Educação — Dicionário Terminológico: Preposição", url: "https://dt.dge.mec.pt/index.php?id=n269", note: "Визначення прийменника, типи комплементів і традиційний інвентар." },
    { label: "Ciberdúvidas — Até, preposição e advérbio", url: "https://ciberduvidas.iscte-iul.pt/consultorio/perguntas/ate-preposicao-e-adverbio/34095", note: "Розмежування прийменникового значення межі та прислівникового значення включення." },
    { label: "Ciberdúvidas — O uso de entre com a em vez de e", url: "https://ciberduvidas.iscte-iul.pt/consultorio/perguntas/o-uso-de-entre-com-a-em-vez-de-e/29013", note: "Нормативна парна модель entre X e Y на відміну від de X a Y." },
    { label: "Ciberdúvidas — Sobre as preposições", url: "https://ciberduvidas.iscte-iul.pt/consultorio/perguntas/sobre-as-preposicoes/13899", note: "Інвентар простих і контекстуальних прийменників." },
    { label: "Infopédia — Preposições", url: "https://www.infopedia.pt/topicos/dominio-da-lingua/preposicoes", note: "Інвентар простих прийменників і locuções prepositivas." },
    { label: "Infopédia — sobre", url: "https://www.infopedia.pt/dicionarios/lingua-portuguesa/sobre", note: "Просторові, тематичні, кількісні та інші значення sobre." },
    { label: "Infopédia — sob", url: "https://www.infopedia.pt/dicionarios/lingua-portuguesa/sob", note: "Нижнє положення, часовий контекст і абстрактні відношення sob." },
    { label: "Infopédia — contra", url: "https://www.infopedia.pt/dicionarios/lingua-portuguesa/contra", note: "Опозиція, контакт, суміжність і значення обміну." },
    { label: "Infopédia — perante", url: "https://www.infopedia.pt/dicionarios/lingua-portuguesa/perante", note: "Значення diante de / na presença de." }
  ]
},

p("verb-preposition","verb-preposition","Дієслово + прийменник","Verbo e preposição","Verb + preposition","Керування дієслів.","Деякі дієслова вибирають прийменник як частину своєї валентної моделі: gostar de, assistir a у нормативній моделі, precisar de. Український переклад не гарантує той самий прийменник.","Запам'ятовуйте дієслово разом із його моделлю.",[{pt:"Gosto de música.",uk:"Я люблю музику."},{pt:"Preciso de ajuda.",uk:"Мені потрібна допомога."}],["government-overview","valency-overview"]),
{
  id:"compound-prepositions",
  slug:"compound",
  category:"prepositions",
  titleUk:"Складені прийменники",
  titlePt:"Locuções prepositivas",
  titleEn:"Compound prepositions",
  summary:"Прийменникові сполуки на кшталт de acordo com, por causa de, apesar de та їхні синтаксичні рамки.",
  aliases:["складені прийменники","locuções prepositivas","por causa de","de acordo com","apesar de"],
  related:["prep-other","subordinating","concessive-clauses","purpose-clauses"],
  intro:"Складена прийменникова конструкція (locução prepositiva) складається з кількох слів, але функціонує як одна прийменникова рамка. Для користувача важливо вчити не окремі компоненти, а всю модель: por causa de + іменна група, de acordo com + іменна група, apesar de + іменна група або інфінітив. У таких сполуках останній прийменник часто визначає, як приєднується залежний компонент: por causa do atraso, de acordo com a lei, apesar de estar cansado.",
  definition:"Locução prepositiva — багатослівна конструкція, яка вводить залежний компонент і виконує прийменникову функцію. Її ступінь лексикалізованості та семантичної прозорості може відрізнятися: у частині рамок значення ще легко виводиться з компонентів, в інших сполука функціонує як усталена одиниця. Тому «складена» не означає, що всі компоненти мають однаковий синтаксичний статус або що кожна locução утворена за однією продуктивною схемою. Відрізняйте locuções prepositivas від простих/«випадкових» прийменників, які походять з інших частин мови, та від прийменників, вибраних дієсловом як аргументне керування.",
  formation:"Типові рамки мають форму прийменникового компонента + іменник + простий прийменник: por causa de, de acordo com, em vez de. Після фінального de можливе скорочення з артиклем у відповідних умовах: por causa do trânsito, em vez da reunião. Частина конструкцій допускає інфінітив: apesar de estar cansado, a fim de estudar. Якщо після locução стоїть повне підрядне з особовою формою дієслова, потрібна вже інша синтаксична модель, а не механічне додавання qualquer de.",
  uses:[
    {title:"Причина",body:"por causa de вводить причину; після нього природно стоїть іменна група. Для конкретного іменника фінальне de може скорочуватися з означеним артиклем: por causa de + o → por causa do.",examples:[{pt:"Fiquei em casa por causa da chuva.",uk:"Я залишився/залишилася вдома через дощ."},{pt:"Chegámos tarde por causa do trânsito.",uk:"Ми запізнилися через рух на дорогах.",variety:"PT"}]},
    {title:"Відповідність",body:"de acordo com вводить джерело, правило, документ або критерій, з яким щось узгоджується. com тут є частиною всієї рамки, тому не замінюйте його випадковим прийменником.",examples:[{pt:"De acordo com a lei, isto é permitido.",uk:"Відповідно до закону це дозволено."},{pt:"De acordo com os dados, a tendência mudou.",uk:"Відповідно до даних тенденція змінилася."}]},
    {title:"Допустовість",body:"apesar de вводить обставину, яка не скасовує основного твердження. Після нього можливі іменна група, займенникова конструкція або інфінітив.",examples:[{pt:"Apesar do frio, saímos.",uk:"Попри холод, ми вийшли."},{pt:"Apesar de estar cansado, continuou.",uk:"Попри втому, він продовжив."}]},
    {title:"Заміна",body:"em vez de показує, що одна дія, особа або річ замінює іншу. Перед іменником можливе скорочення de + означений артикль: em vez de o → em vez do.",examples:[{pt:"Em vez de sair, ficou em casa.",uk:"Замість того щоб вийти, він залишився вдома."},{pt:"Em vez do autocarro, fomos a pé.",uk:"Замість автобуса ми пішли пішки.",variety:"PT"}]},
    {title:"Мета",body:"a fim de виражає мету в книжнішому або офіційному стилі. Після нього типовий інфінітив, а не довільна особова підрядна частина.",examples:[{pt:"Estudo a fim de melhorar.",uk:"Я навчаюся, щоб покращити результат."},{pt:"A equipa reuniu-se a fim de discutir o plano.",uk:"Команда зібралася, щоб обговорити план.",variety:"PT"}]},
    {title:"Інші частотні рамки",body:"До тієї самої групи належать завдяки функції та цілі такі сполуки, як junto de, perto de, longe de, antes de, depois de, por meio de та em frente de. Не всі вони однаково книжні чи однаково «цілісні», але для мовця важлива готова синтаксична рамка.",examples:[{pt:"Mora perto de Lisboa.",uk:"Він/вона живе поблизу Лісабона."},{pt:"Falámos depois da reunião.",uk:"Ми поговорили після зустрічі."},{pt:"Enviou o documento por meio de um formulário.",uk:"Він/вона надіслав(ла) документ за допомогою форми."}]}
  ],
  examples:[
    {pt:"por causa do trabalho",uk:"через роботу"},
    {pt:"de acordo com os dados",uk:"відповідно до даних"},
    {pt:"apesar da dificuldade",uk:"попри труднощі"},
    {pt:"em vez de esperar",uk:"замість того щоб чекати"},
    {pt:"a fim de melhorar",uk:"щоб покращити результат"},
    {pt:"perto da estação",uk:"біля / поблизу станції"}
  ],
  mistakes:[
    {wrong:"por causa a chuva",right:"por causa da chuva",why:"Locução закінчується на de; перед означеним жіночим іменником de + a скорочується до da."},
    {wrong:"de acordo para a lei",right:"de acordo com a lei",why:"com є частиною нормативної рамки de acordo com."},
    {wrong:"apesar que estava cansado",right:"apesar de estar cansado",why:"Для цієї інфінітивної моделі вживається apesar de + infinitivo; повне речення потребує іншої підрядної конструкції."},
    {wrong:"em vez para sair",right:"em vez de sair",why:"Стандартна рамка заміни — em vez de + infinitivo/іменна група."},
    {wrong:"a fim que melhorar",right:"a fim de melhorar",why:"У моделі мети a fim de приєднує інфінітив."}
  ],
  ukrainian:"Українські «через», «відповідно до», «попри», «замість», «біля» частково відповідають португальським locuções, але одна українська прийменникова форма не обов'язково відповідає одному португальському слову. Вивчайте рамку цілком і звертайте увагу на останній прийменник: por causa de, de acordo com, apesar de, em vez de. Український переклад може приховувати цю внутрішню структуру.",
  brPt:"Основні locuções prepositivas спільні для PT-BR і PT-PT. Відмінності частіше стосуються частотності, регістру та лексичних альтернатив, а не базової синтаксичної функції. Якщо приклад марковано різновидом, це має бути конкретна варіантна перевага, а не припущення про окрему систему.",
  regional:"Опис стосується стандартної сучасної португальської; окремі сполуки можуть бути стилістично книжними або мати жанрові переваги. Для офіційного письма варто перевіряти нормативну модель цілком, а не будувати locução буквальним перекладом з української.",
  sources:[{label:"Camões — Referencial Camões PLE",url:"https://www.instituto-camoes.pt/activity/centro-virtual/referencial-camoes-ple"},{label:"Hardarik Blühdorn — Estudos sobre preposições e locuções prepositivas (USP)",url:"https://teses.usp.br/teses/disponiveis/livredocencia/8/tde-22092022-112915/publico/1999_HardarikBluhdorn.pdf#page=59"}],
  depth:"high"
},
  {
    id: "spatial-prepositions", slug: "spatial", category: "prepositions",
    titleUk: "Просторові прийменники: місце, шлях і межа",
    titlePt: "Preposições espaciais: localização, percurso e limite",
    titleEn: "Spatial prepositions: location, path and boundary",
    summary: "Системна карта статичного місця, джерела, маршруту, цілі, орієнтації та просторової межі.",
    aliases: ["просторові прийменники", "preposições espaciais", "location source path goal", "простір"],
    related: ["prepositions-overview", "prep-a", "prep-de", "prep-em", "prep-por", "prep-para", "prep-other", "compound-prepositions"],
    status: "draft", depth: "high",
    intro: "Просторове відношення зручно описувати не перекладом одного прийменника, а роллю орієнтира в ситуації: де щось перебуває, звідки починається рух, яким шляхом він проходить, куди спрямований і де закінчується. Той самий простір можна подати як статичне місце або як траєкторію події. Нижче — навчальна карта найчастотніших рамок, а не жорстка таблиця взаємно виключних значень: конкретний дієслівний предикат, топонім, артикль і різновид португальської впливають на вибір.",
    definition: "Просторові прийменники та прийменникові сполуки кодують топологічні й напрямкові відношення між фігурою (об'єктом, що локалізується або рухається) та орієнтиром (landmark). Для руху розрізняйте SOURCE (джерело), PATH (маршрут), GOAL (ціль) і BOUNDARY (межу); для статичної локалізації — включення, поверхню, вертикальну/горизонтальну орієнтацію, близькість і проміжне положення.",
    formulas: [
      { label: "Статичне місце", pattern: "estar / ficar / morar + em + lugar", note: "Estou no Porto; moro em Lisboa. em позначає місце перебування, а не напрямок руху." },
      { label: "Ціль руху", pattern: "ir / chegar + a ou para + destino", note: "a часто профілює досягнення пункту/прибуття; para виразніше подає напрямок або обраний пункт призначення. Розподіл залежить від дієслова, контексту й різновиду." },
      { label: "Джерело", pattern: "vir / sair + de; desde ... até ...", note: "de вводить звичайну початкову точку; desde може підкреслювати протяжність від початкового орієнтира." },
      { label: "Маршрут", pattern: "passar / atravessar + por; através de + NP", note: "por може профілювати проходження через проміжну ділянку, а locução através de — проходження крізь простір." },
      { label: "Межа", pattern: "até + endpoint", note: "até задає кінцеву просторову або часову межу; перед артиклем у PT-PT часто маємо até ao/à." },
      { label: "Орієнтація", pattern: "sobre / em cima de; sob / debaixo de; entre; atrás de; em frente de", note: "Вертикальна, проміжна, задня та передня орієнтація щодо орієнтира." }
    ],
    uses: [
      { title: "Де? Статична локалізація", body: "Для місця перебування типовою є модель em + місце. Вона може відповідати українським «у», «на» або «в», тому переклад не підказує форму автоматично. Розрізняйте місце й напрямок: estar em casa — перебувати вдома, ir para casa — рухатися додому.", examples: [
        { pt: "Estou no Porto.", uk: "Я в Порту.", variety: "PT" },
        { pt: "Moro em Lisboa.", uk: "Я живу в Лісабоні." },
        { pt: "O livro está sobre a mesa.", uk: "Книжка лежить на столі." }
      ] },
      { title: "Звідки? Джерело руху", body: "de вводить вихідну точку або місце, звідки хтось/щось походить чи вирушає. Desde часто підкреслює протяжність маршруту або інтервалу від початкової точки; це не універсальна заміна de.", examples: [
        { pt: "Venho do Porto.", uk: "Я з Порту." },
        { pt: "Saímos de casa às oito.", uk: "Ми вийшли з дому о восьмій." },
        { pt: "Viajámos desde Lisboa até Faro.", uk: "Ми подорожували від Лісабона аж до Фару." }
      ] },
      { title: "Куди? Ціль руху", body: "a і para можуть вводити ціль, але не зводяться до механічної пари «короткий/довгий рух». У багатьох описах a профілює прибуття до пункту або відвідання, para — напрямок/призначення. Порівняйте Vou ao cinema з Vou para casa; вибір також залежить від дієслова та усталеності рамки. У PT-BR розмовне em з дієсловами руху поширеніше, ніж у формальному PT-PT; не переносіть цю тенденцію на всі контексти.", examples: [
        { pt: "Vou ao cinema.", uk: "Я йду / їду в кіно.", variety: "PT" },
        { pt: "Vou para casa.", uk: "Я йду додому." },
        { pt: "O meu pai vai do Porto para Lisboa.", uk: "Мій батько їде з Порту до Лісабона." }
      ] },
      { title: "Яким шляхом? Маршрут і проміжна ділянка", body: "por може подавати простір як шлях, через який проходить рух, а не як кінцеву точку. Не плутайте його з para: пройти через парк — пройти певною ділянкою; піти до парку — обрати парк як ціль.", examples: [
        { pt: "Passei pelo parque a caminho de casa.", uk: "Я пройшов/пройшла через парк дорогою додому." },
        { pt: "A estrada passa por várias aldeias.", uk: "Дорога проходить через кілька сіл." },
        { pt: "Caminhámos através da floresta.", uk: "Ми йшли крізь ліс." }
      ] },
      { title: "Де межа? Кінцева точка", body: "até задає межу, до якої триває рух або простягається об'єкт. У PT-PT перед означеним артиклем часто відбувається злиття: até ao rio, até à estação. Не плутайте прийменникове até з прислівниковим значенням «навіть».", examples: [
        { pt: "Caminhámos até ao rio.", uk: "Ми йшли аж до річки.", variety: "PT" },
        { pt: "Fico aqui até amanhã.", uk: "Я залишаюся тут до завтра." }
      ] },
      { title: "Як розташовано відносно орієнтира?", body: "Просторові прийменники та locuções описують положення фігури щодо орієнтира: sobre/em cima de — на поверхні або вище; sob/debaixo de — нижче; entre — між; atrás de — позаду; em frente de — перед/навпроти; perto de — поблизу; dentro de — усередині. Не всі ці форми однакові за структурою: частина є простими прийменниками, частина — багатослівними прийменниковими сполуками.", examples: [
        { pt: "O gato dorme sob a mesa.", uk: "Кіт спить під столом." },
        { pt: "A farmácia fica entre o banco e a escola.", uk: "Аптека розташована між банком і школою." },
        { pt: "Há um jardim por trás da casa.", uk: "Позаду будинку є сад." },
        { pt: "A estação fica perto do centro.", uk: "Станція розташована поблизу центру." }
      ] }
    ],
    examples: [
      { pt: "Estou em casa, mas vou ao mercado.", uk: "Я вдома, але йду на ринок." },
      { pt: "Saímos de Braga, passámos pelo Porto e chegámos a Aveiro.", uk: "Ми виїхали з Браги, проїхали через Порту й прибули до Авейру." },
      { pt: "A ponte fica entre a estação e o rio.", uk: "Міст розташований між станцією та річкою." }
    ],
    mistakes: [
      { wrong: "Estou a Lisboa.", right: "Estou em Lisboa.", why: "Статичне місце зазвичай вводиться em; a вживається в інших рамках, зокрема напрямку/часу." },
      { wrong: "Passei para o parque, коли мається на увазі маршрут крізь нього.", right: "Passei pelo parque.", why: "por профілює проміжний шлях; para зазвичай подає ціль або призначення." },
      { wrong: "вважати a і para повністю взаємозамінними", right: "перевіряти дієслово, тип цілі й контекст", why: "Вони мають спільну зону напрямку, але не однакове профілювання та не однаковий розподіл." },
      { wrong: "вважати desde обов'язковим у кожному значенні «з»", right: "використовувати de для звичайної вихідної точки, desde — коли важливий початковий відлік/протяжність", why: "de і desde мають перетин, але не однаковий семантичний внесок." }
    ],
    ukrainian: "Українські відмінки й прийменники можуть приховувати різницю між місцем, джерелом, маршрутом і ціллю. Перед вибором форми поставте питання не лише «де/куди?», а й «чи рух уже відбувається, чи це місце перебування; чи орієнтир є джерелом, шляхом або пунктом призначення?».",
    brPt: "Просторова семантика базових прийменників загалом спільна. Водночас у розмовному PT-BR em з дієсловами руху (наприклад, ir em) має ширше вживання, тоді як для нейтрального формального PT-PT типовими є моделі на кшталт ir a/para. Це регіонально-стилістична тенденція, а не заборона для всіх мовців.",
    regional: "Приклади з até ao та деякими назвами місць відображають PT-PT. Просторові рамки з топонімами залежать від артикля, лексикалізованого вживання назви та регіону. Не узагальнюйте один шаблон на всі міста й країни.",
    tables: [{
      caption: "Роль орієнтира в просторовій ситуації",
      headers: ["Роль", "Типова форма", "Приклад", "Запитання"],
      rows: [
        ["Статичне місце", "em", "Estou no Porto.", "Де перебуває фігура?"],
        ["Джерело", "de / desde", "Saí de casa.", "Звідки починається рух?"],
        ["Ціль", "a / para", "Vou ao cinema; vou para casa.", "Куди спрямовано рух?"],
        ["Маршрут", "por / através de", "Passei pelo parque.", "Якою ділянкою проходить рух?"],
        ["Межа", "até", "Caminhei até ao rio.", "Де рух/відстань закінчується?"],
        ["Вертикаль / поверхня", "sobre / sob", "sobre a mesa / sob a mesa", "Вище чи нижче орієнтира?"],
        ["Взаємне положення", "entre / atrás de / perto de", "entre a escola e o banco", "Де фігура щодо орієнтира?"]
      ]
    }],
    sources: [
      { label: "Preposições e esquemas imagéticos — UNESP dissertation, spatial axes and semantic features", url: "https://agendapos.fclar.unesp.br/agenda-pos/linguistica_lingua_portuguesa/2926.pdf#page=44", note: "Horizontal, vertical, transverse, proximity and container/content axes." },
      { label: "Manual de Lengua Portuguesa — semantic classification of Portuguese prepositions", url: "https://digibuo.uniovi.es/dspace/bitstream/handle/10651/72408/Manual%20de%20Lengua%20Portuguesa.pdf?isAllowed=y&sequence=1#page=152", note: "Classifies spatial orientation, process/change, source, direction, path and endpoint." },
      { label: "Linguagem.pt — Prepositions of Place", url: "https://linguagem.pt/en/gramatica/preposicoes-e-contracoes/", note: "European Portuguese examples and distinctions for place, motion, source, path and goal." },
      { label: "Ana Maria Brito & Celda Choupina — Verbs of inherently directed motion in European Portuguese and LGP", url: "https://academia.edu/114241121/Verbs_of_inherently_directed_motion_in_two_different_modality_languages_eurpean_portuguese_and_LGP_some_typological_reflections", note: "Motion verbs, goal/source roles and a nuanced distinction between a and para." }
    ]
  },
  {
    id: "preposition-meaning-contrasts", slug: "meaning-contrasts", category: "prepositions",
    titleUk: "Як зміна прийменника змінює значення",
    titlePt: "Como a preposição altera a relação e o significado",
    titleEn: "How preposition choice changes meaning",
    summary: "Контрасти аргументної ролі, лексичного значення й вільної обставини в прийменникових рамках.",
    aliases: ["вибір прийменника", "preposition choice", "prepositional meaning contrast", "regência e significado"],
    related: ["prepositions-overview", "por-para", "government-overview", "verb-meaning-alternations", "spatial-prepositions"],
    status: "draft", depth: "high",
    intro: "Прийменник не є декоративною часткою, яку можна замінити за українським перекладом. Він може (1) позначати іншу семантичну роль — співрозмовника, тему, джерело, ціль або маршрут; (2) бути вибраним конкретним значенням дієслова чи імені; (3) змінюватися разом із конструкцією, коли мовець додає вільну обставину. Тому контраст треба читати разом із головним словом і повним реченням.",
    definition: "Прийменникова рамка — це зв'язок між керівним словом/предикатом і групою, яку вводить прийменник. У вибраних доповненнях прийменник ліцензується конкретним значенням лексеми; у вільних модифікаторах його вибір випливає з просторового, часового, причинного чи іншого відношення, яке додає мовець.",
    uses: [
      { title: "Те саме дієслово, різна роль: falar", body: "З falar прийменник може вводити різні учасники/теми. com позначає співрозмовника або того, з ким ведеться розмова; de/sobre вводять тему. У цих прикладах заміна прийменника змінює не просто стиль, а відношення між компонентами.", examples: [
        { pt: "Falei com a Ana.", uk: "Я поговорив/поговорила з Аною." },
        { pt: "Falei da Ana.", uk: "Я говорив/говорила про Ану." },
        { pt: "Falei sobre o projeto.", uk: "Я говорив/говорила про проєкт." }
      ] },
      { title: "Те саме дієслово, різне лексичне значення: assistir", body: "У значенні «бути присутнім / дивитися» в європейській нормі assistir a вводить подію або виставу; в іншому значенні «надавати допомогу» можливий прямий додаток без прийменника. Не переносіть одну рамку на всі значення лексеми й усі різновиди.", examples: [
        { pt: "Assisti ao concerto.", uk: "Я був/була на концерті.", variety: "PT" },
        { pt: "A enfermeira assistiu o doente.", uk: "Медсестра надала допомогу пацієнтові.", variety: "PT" }
      ] },
      { title: "Іменник і дієслово можуть мати різні рамки", body: "Порівняйте конструкцію з дієсловом і похідним/спорідненим іменником: повага як дія не обов'язково має ту саму синтаксичну рамку, що й повага як абстрактне поняття. Вивчайте кожне керівне слово окремо.", examples: [
        { pt: "Respeito as regras.", uk: "Я поважаю правила." },
        { pt: "Tenho respeito pelas regras.", uk: "Я маю повагу до правил." },
        { pt: "A questão diz respeito às compras.", uk: "Питання стосується покупок." }
      ] },
      { title: "Прийменник як частина лексичного значення: roubar", body: "Вибір a або de може змінити спосіб подання відношення між викраденим предметом і його власником. У PT-PT традиційна модель roubar algo a alguém маркує особу, в якої щось забирають; de вводить відношення належності/джерела в інших конструкціях. Для PT-BR можливі відмінності в реалізації давального аргументу, тому не переносіть одну модель на всі різновиди.", examples: [
        { pt: "Roubaram o relógio ao João.", uk: "У Жуана вкрали годинник.", variety: "PT" },
        { pt: "Roubaram o relógio do João.", uk: "У Жуана вкрали годинник.", variety: "BR", note: "У дослідженні ця модель наведена як поширена альтернатива в бразильській португальській." }
      ] },
      { title: "Не кожен прийменник є керуванням", body: "У A diretora voltou da reunião, para casa, com pressa, sem o relatório прийменникові групи додають різні обставини: джерело, ціль, супровідний спосіб або відсутній об'єкт. Це не одна фіксована рамка voltar. Натомість у depender de a preposição належить до лексичної моделі дієслова.", examples: [
        { pt: "A diretora voltou da reunião.", uk: "Директорка повернулася із зустрічі." },
        { pt: "A diretora voltou para casa.", uk: "Директорка повернулася додому." },
        { pt: "A diretora voltou com pressa.", uk: "Директорка повернулася поспіхом." },
        { pt: "A diretora depende do resultado.", uk: "Директорка залежить від результату." }
      ] }
    ],
    examples: [
      { pt: "Penso em ti.", uk: "Я думаю про тебе." },
      { pt: "O que pensas desta proposta?", uk: "Що ти думаєш про цю пропозицію?" },
      { pt: "Gosto de música.", uk: "Я люблю музику." },
      { pt: "Preciso de ajuda.", uk: "Мені потрібна допомога." }
    ],
    mistakes: [
      { wrong: "міняти прийменник лише тому, що український переклад має інший", right: "вивчати лексему разом із її рамкою та значенням", why: "Прийменник може бути частиною валентності або кодувати окрему семантичну роль." },
      { wrong: "вважати кожну прийменникову групу після дієслова керуванням", right: "розрізняти вибраний комплемент і вільний обставинний модифікатор", why: "Вибір може належати лексемі або описувати додаткову ситуаційну обставину." },
      { wrong: "переносити рамку одного значення дієслова на всі його значення", right: "перевіряти керування для конкретного лексичного значення", why: "Полісемічне дієслово може мати різні аргументні структури." }
    ],
    ukrainian: "Український відмінок часто кодує роль без прийменника, а українські прийменники не збігаються з португальськими один до одного. Перевіряйте, хто є співрозмовником, темою, джерелом або ціллю, і чи вибирає прийменник саме керівне слово.",
    brPt: "Регіональні відмінності можливі не лише в частотності прийменника, а й у реалізації аргументів. Наприклад, дослідження дативних конструкцій описує в PT-BR варіанти з para або без прийменника там, де в PT-PT типовим є a. Це не підстава механічно замінювати всі a на para.",
    regional: "Варіантність у прикладах позначена лише там, де джерело дозволяє прив'язати її до різновиду. Для інших рамок не виводьте географічний розподіл із загальної інтуїції.",
    sources: [
      { label: "Linguagem.pt — Agreement and government", url: "https://linguagem.pt/en/gramatica/concordancia-e-regencia/", note: "Розрізняє вибране керування, зміну рамки залежно від значення та іменне керування." },
      { label: "A Diachronic Overview of the Prepositional Accusative in Portuguese (Languages, 2024)", url: "https://www.mdpi.com/2226-471X/9/6/194", note: "Порівнює дативні та інші аргументні реалізації PT-PT і PT-BR." },
      { label: "Ciberdúvidas — A regência do verbo respeitar", url: "https://ciberduvidas.iscte-iul.pt/consultorio/perguntas/a-regencia-do-verbo-respeitar/26874", note: "Показує, як значення respeitar змінює транзитивність і прийменникову рамку." },
      { label: "Ciberdúvidas — Verbos e preposições", url: "https://ciberduvidas.iscte-iul.pt/consultorio/perguntas/a-regencia-de-alguns-verbos/18371", note: "Додатковий довідковий матеріал з дієслівного керування." }
    ]
  },
];
