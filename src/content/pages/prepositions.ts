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
 brPt:"Базові функції `com/sem` спільні для PT-BR і PT-PT. Відмінності помітні насамперед у займенникових формах та орфографічній варіантності: PT-PT `connosco/convosco` та PT-BR `conosco/vocês` належать до ширшої системи варіантів; конкретну форму слід співвідносити з різновидом і регістром.",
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
];