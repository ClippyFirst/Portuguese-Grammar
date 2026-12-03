import type { GrammarPage } from "../types";
import { ex, mistake } from "../helpers";

export const pages: GrammarPage[] = [
  {
    id: "collocations-overview", slug: "collocations", category: "lexical-grammar",
    titleUk: "Сполучуваність: слова, які граматика не передбачає", titlePt: "Colocações", titleEn: "Collocations",
    summary: "Стійкі лексико-граматичні поєднання, які треба вчити як моделі, а не перекладати слово за словом.",
    aliases: ["сполучуваність","collocations","colocações","лексична сполучуваність"],
    related: ["government-overview","word-formation-affixes","prepositions-overview","false-friends"],
    intro: "Граматика задає можливі структури, але не гарантує, що будь-які слова в них природно поєднаються. Португальська має типові колокації: tomar uma decisão, prestar atenção, ter medo, fazer uma pergunta. Для українськомовного студента буквальний переклад часто породжує граматично зрозумілу, але ненормативну або неприродну конструкцію.",
    uses: [
      { title: "Іменник + дієслово", body: "Вибір дієслова часто лексично закріплений.", examples: [ex("tomar uma decisão","прийняти рішення"),ex("fazer uma pergunta","поставити запитання"),ex("prestar atenção","звернути увагу")] },
      { title: "Дієслово + прийменник", body: "Колокація може одночасно містити лексичне керування.", examples: [ex("ter medo de algo","боятися чогось"),ex("dar importância a algo","надавати чомусь значення")] },
      { title: "Прикметник + іменник", body: "Деякі прикметники мають усталені словосполучення.", examples: [ex("forte chuva","сильний дощ"),ex("grande importância","велике значення")] },
    ],
    mistakes: [mistake("fazer uma decisão","tomar uma decisão","Українське «прийняти рішення» не перекладається через fazer."),mistake("fazer atenção","prestar atenção","Усталена португальська колокація — prestar atenção.")],
    ukrainian: "Колокаційна інтерференція сильна навіть у просунутого студента: структура речення правильна, але вибір лексеми калькований.",
    brPt: "Базові колокації спільні, але корпусна частотність окремих варіантів може відрізнятися.",
  },
  {
    id: "verb-noun-collocations", slug: "verb-noun", category: "lexical-grammar",
    titleUk: "Дієслівно-іменні колокації", titlePt: "Colocações verbo-nominais", titleEn: "Verb-noun collocations",
    summary: "fazer, dar, tomar, ter, prestar та типові іменники після них.",
    aliases: ["verb-noun collocations","дієслово іменник","fazer","dar","tomar","prestar"],
    related: ["collocations-overview","government-overview"],
    intro: "Найкорисніше вивчати португальські дієслова разом з іменниками, з якими вони утворюють типові сполуки. Це скорочує кількість кальок і одночасно закріплює керування.",
    examples: [
      ex("tomar uma decisão","прийняти рішення"),
      ex("tomar medidas","вжити заходів"),
      ex("dar um exemplo","навести приклад"),
      ex("dar uma resposta","дати відповідь"),
      ex("ter acesso a algo","мати доступ до чогось"),
      ex("prestar atenção a algo","звертати увагу на щось"),
    ],
    mistakes: [mistake("dar uma decisão","tomar uma decisão","Вибір дієслова лексично закріплений."),mistake("ter acesso de","ter acesso a","Усталена модель містить a.")],
    ukrainian: "Українське «дати відповідь», «прийняти рішення», «вжити заходів» лише частково збігається з португальським вибором дієслова.",
  },
  {
    id: "adjective-government", slug: "adjective-government", category: "lexical-grammar",
    titleUk: "Керування прикметників", titlePt: "Regência dos adjetivos", titleEn: "Adjective government",
    summary: "Прикметник разом із прийменником: capaz de, interessado em, responsável por та інші моделі.",
    aliases: ["керування прикметників","adjective government","regência nominal","capaz de","interessado em"],
    related: ["government-overview","collocations-overview","prepositions-overview"],
    intro: "Керування властиве не лише дієсловам. Прикметник також може вибирати прийменникове доповнення: capaz de, interessado em, responsável por. Переклад прикметника українською не гарантує правильного прийменника.",
    examples: [
      ex("Ele é capaz de resolver o problema.","Він здатний розв'язати проблему."),
      ex("Estou interessado em música.","Я цікавлюся музикою / я зацікавлений у музиці."),
      ex("Ela é responsável pelo projeto.","Вона відповідає за проєкт."),
      ex("Estamos habituados a trabalhar cedo.","Ми звикли працювати рано."),
    ],
    mistakes: [mistake("interessado por música","interessado em música","Стандартна модель для значення «зацікавлений у» — interessado em."),mistake("capaz para fazer = автоматично помилка","capaz de fazer для значення «здатний зробити»; capaz para + іменна група можливе в значенні «придатний / здатний для»","Керування залежить від значення: `capaz de` є типовою моделлю для здатності виконати дію, тоді як `capaz para` засвідчено, зокрема, в значенні придатності / готовності до чогось.")],
    ukrainian: "Українське керування «зацікавлений у», «відповідальний за», «здатний до» не переноситься прийменник за прийменником.",
  },
  {
    id: "false-friends", slug: "false-friends", category: "lexical-grammar",
    titleUk: "Хибні друзі українськомовного студента", titlePt: "Falsos amigos", titleEn: "False friends",
    summary: "Португальські слова, які через форму або міжнародну лексику провокують неправильне українське значення.",
    aliases: ["хибні друзі","false friends","falsos amigos","кальки"],
    related: ["collocations-overview","word-formation-affixes","false-friends"],
    intro: "Хибний друг не обов'язково має повністю інше значення: іноді значення частково збігаються, але відрізняється найчастотніший контекст. Для довідника важливі приклад і керування, а не список перекладів.",
    examples: [
      ex("pretender algo","мати намір / прагнути чогось; не автоматично «претендувати»"),
      ex("assistir a um filme","дивитися фільм; у цій моделі assistir не означає «асистувати»"),
      ex("eventualmente","можливо / за певних обставин; значення залежить від контексту",{ register: "neutral", note: "Не ототожнюйте автоматично з англійським eventually; для значення «зрештою» часто потрібні finalmente / por fim." }),
      ex("pasta","макарони, паста, папка/тека та ін.; значення залежить від контексту й лексичної моделі",{ register: "neutral", note: "Полісемія: контекст визначає значення." }),
    ],
    mistakes: [mistake("assistir alguém = автоматично «асистувати комусь»","розрізняти assistir a algo = «дивитися / бути присутнім» та інші лексичні моделі assistir","Одна форма має кілька лексичних значень і моделей керування."),mistake("eventualmente = англійське eventually","перевіряти значення в контексті; для «зрештою» часто потрібні finalmente / por fim або інша конструкція","Португальське eventualmente типово пов’язане з можливістю, випадковістю або умовністю; англійське eventually має іншу типову семантику.")],
    ukrainian: "Для українськомовного довідника false friends мають подаватися разом із типовим керуванням і прикладом, інакше список швидко стає ненадійним.",
    regional: "Хибні друзі особливо чутливі до лексики різновидів; регіональну різницю треба маркувати за словником або корпусом.",
  },
,

  {
    id:"multiword-expressions",slug:"multiword-expressions",category:"lexical-grammar",titleUk:"Багатослівні лексичні одиниці",titlePt:"Expressões pluriverbais",titleEn:"Multiword expressions",summary:"Колокації, ідіоми, сталі сполуки, формули й складені лексеми.",aliases:["багатослівні одиниці","multiword expressions","expressões pluriverbais"],related:["collocations-overview","verb-noun-collocations","formulaic-sequences"],depth:"high",status:"draft",
    intro:"Багатослівні лексичні одиниці (expressões pluriverbais) складаються з кількох слів, але вживаються як відносно усталені лексичні або конструкційні цілі. До них належать колокації (tomar uma decisão), ідіоми (meter os pés pelas mãos), складені назви (fim de semana) та рутинні формули (com licença). Межі категорій не завжди різкі: колокація зберігає прозоре значення, а ідіома може мати непрозоре значення.",
    formulas:[{label:"Колокація",pattern:"lexical head + preferred partner",note:"tomar uma decisão; prestar atenção."},{label:"Ідіома",pattern:"fixed / semi-fixed phrase → conventional meaning",note:"meter os pés pelas mãos."},{label:"Складена одиниця",pattern:"N + N / N + prep + N",note:"fim de semana; sala de estar."}],
    examples:[ex("Tomar uma decisão exige tempo.","Ухвалення рішення потребує часу.",{note:"Типова колокація, не довільна заміна будь-яким дієсловом."}),ex("Ele meteu os pés pelas mãos.","Він усе переплутав / наробив помилок.",{note:"Ідіоматичне значення не виводиться буквально зі складників."}),ex("O fim de semana foi tranquilo.","Вихідні минули спокійно.",{note:"Усталена складена назва."}),ex("Com licença, posso passar?","Перепрошую, можна пройти?",{note:"Рутинна формула ввічливості."})],
    markers:["colocação","expressão idiomática","expressão fixa","unidade pluriverbal","fórmula"],
    mistakes:[mistake("Treating every multiword phrase as an idiom","Distinguish collocation, idiom, compound and routine formula","Не всі сталі сполуки мають переносне значення."),mistake("Translating each component word literally","Learn the phrase as a unit with its context and register","Лексична цілісність може не збігатися з перекладом складників.")],
    ukrainian:"Українська також має колокації, ідіоми й рутинні формули. Запам’ятовуйте португальську одиницю цілком, разом із типовим дієсловом, прийменником, артиклем і регістром.",
    tables:[{caption:"Типи багатослівних одиниць",headers:["Тип","Приклад","Прозорість"],rows:[["колокація","tomar uma decisão","переважно прозора"],["ідіома","meter os pés pelas mãos","переносна"],["складена одиниця","fim de semana","лексикалізована назва"],["рутинна формула","com licença","прагматично усталена"]]}]
  },
  {
    id:"formulaic-sequences",slug:"formulaic-sequences",category:"lexical-grammar",titleUk:"Формульні й рутинні мовні послідовності",titlePt:"Sequências formulaicas",titleEn:"Formulaic sequences",summary:"Усталені формули для привітання, прохання, згоди, переходу й організації тексту.",aliases:["формульні послідовності","formulaic sequences","sequências formulaicas","мовні формули"],related:["multiword-expressions","speech-acts","discourse-markers","politeness"],depth:"high",status:"draft",
    intro:"Формульні послідовності — готові або напівготові мовні блоки, які часто відтворюються в типових ситуаціях. Вони можуть бути соціальними формулами (Muito prazer), дискурсивними переходами (por outro lado), організаційними фразами (em primeiro lugar) або типовими відповідями (de nada). Їхня цінність у тому, що вони дають не лише словникове значення, а й готову прагматичну дію та очікуваний регістр.",
    formulas:[{label:"Соціальна формула",pattern:"greeting / thanks / apology + conventional response",note:"Bom dia; obrigado; de nada; com licença."},{label:"Організація тексту",pattern:"sequence marker + proposition",note:"em primeiro lugar; além disso; por fim."},{label:"Комунікативна дія",pattern:"formula + context-specific speech act",note:"Agradeço desde já; se não se importar; com todo o respeito."}],
    examples:[ex("Muito prazer em conhecê-lo.","Дуже приємно познайомитися.",{register:"neutral"}),ex("Desde já, agradeço a atenção.","Заздалегідь дякую за увагу.",{register:"formal"}),ex("Por outro lado, há custos adicionais.","З іншого боку, є додаткові витрати.",{register:"written"}),ex("De nada, foi um prazer.","Нема за що, мені було приємно.")],
    markers:["muito prazer","desde já","por outro lado","em primeiro lugar","de nada","com todo o respeito"],
    mistakes:[mistake("Learning formulaic phrases without their register","Store function, register, variety and response pattern","Фраза може бути граматично правильною, але недоречною в конкретній ситуації."),mistake("Translating a formula word by word","Learn the conventional function and typical continuation","Рутинні формули часто не мають буквального відповідника.")],
    ukrainian:"Формули схожі на українські «заздалегідь дякую», «з іншого боку», «дуже приємно». Записуйте їх як готові блоки з позначкою: усне/письмове, нейтральне/формальне, PT/BR.",
    tables:[{caption:"Функція та формула",headers:["Функція","Приклад","Регістр/канал"],rows:[["знайомство","Muito prazer.","нейтральний"],["ввічливий лист","Desde já, agradeço.","формальний письмовий"],["контраст у тексті","Por outro lado…","письмовий"],["відповідь на подяку","De nada.","нейтральний"]]}]
  },
  {
    id:"lexical-calques",slug:"lexical-calques",category:"lexical-grammar",titleUk:"Лексичні кальки й міжмовне перенесення",titlePt:"Calques lexicais e transferência",titleEn:"Lexical calques and transfer",summary:"Як відрізняти кальку, хибного друга, буквальний переклад і неприродну колокацію.",aliases:["лексичні кальки","calques","lexical transfer","калькування"],related:["false-friends","collocations-overview","multiword-expressions","word-formation-affixes"],depth:"high",status:"draft",
    intro:"Лексична калька виникає, коли модель або значення іншої мови переноситься на португальську буквально чи напівбуквально. Її треба відрізняти від хибного друга (схожі форми з різними значеннями), помилкового керування та просто рідкісного, але можливого вислову. Для перевірки кальки потрібні конкретна вихідна модель, контекст, словникові дані й приклади реального вжитку; не оголошуйте форму помилкою лише тому, що вона схожа на українську.",
    formulas:[{label:"Перенесена модель",pattern:"L1 phrase structure/meaning → literal L2 calque",note:"Порівнюйте значення, керування та сполучуваність."},{label:"Діагностика",pattern:"candidate → dictionary/corpus check → natural equivalent",note:"Перевіряйте контекст і різновид, не лише переклад."}],
    examples:[ex("Tomar uma decisão.","Ухвалити рішення.",{note:"Нормальна португальська колокація; не замінюйте її буквальним відповідником української моделі без перевірки."}),ex("Fazer sentido.","Мати сенс.",{note:"Усталена конструкція; буквальний переклад складників не є критерієм помилки."}),ex("Assistir ao filme.","Дивитися фільм.",{note:"У значенні «дивитися» дієслово вимагає a в стандартній моделі; це питання керування, а не просто лексичної схожості."})],
    markers:["calque","transferência lexical","interferência","falso amigo","colocação"],
    mistakes:[mistake("Calling every literal translation a calque without evidence","Identify the source model and verify actual Portuguese usage","Потрібні конкретна L1-модель і перевірені дані."),mistake("Confusing calques with false friends","Separate copied structure/meaning from misleading cognate forms","Калька переносить модель; false friend вводить в оману схожістю форми.")],
    ukrainian:"Для українсько-португальського зіставлення особливо важливо не плутати кальку з індивідуальною помилкою. Порівнюйте природні колокації, керування та жанр; фіксуйте приклади з перевірених словників або корпусів.",
    tables:[{caption:"Типи міжмовного ризику",headers:["Тип","Механізм","Що перевіряти"],rows:[["калька","копіювання моделі/значення","структура й реальний ужиток"],["хибний друг","схожа форма, інше значення","словникові значення"],["помилка керування","неправильний прийменник/аргумент","валентність дієслова"],["колокаційна інтерференція","неприродне поєднання","корпусні приклади"]]}]
  },
  {
    id:"lexical-register-variation",slug:"lexical-register-variation",category:"lexical-grammar",titleUk:"Лексична варіативність за регістром",titlePt:"Variação lexical por registo",titleEn:"Lexical variation by register",summary:"Як змінюється вибір слів у розмовному, нейтральному, офіційному й академічному мовленні.",aliases:["лексичний регістр","lexical register","variação lexical por registo"],related:["register-and-directness","formal-journalistic-prose","multiword-expressions"],depth:"high",status:"draft",
    intro:"Лексичний регістр — добір слів і сталих сполук відповідно до ситуації, адресата, жанру й каналу. Та сама функція може мати розмовну, нейтральну або офіційну реалізацію. Регістр не дорівнює граматичній правильності: розмовна форма може бути нормальною в усній бесіді й недоречною в адміністративному листі.",
    formulas:[{label:"Нейтральний вибір",pattern:"common lexical item + broad contexts",note:"falar, começar, ajudar."},{label:"Формальний вибір",pattern:"formal synonym / institutional phrase",note:"comunicar, iniciar, prestar assistência — залежно від значення."},{label:"Жанрова формула",pattern:"fixed phrase + genre",note:"Venho por este meio…; agradeço desde já…"}],
    examples:[ex("Podemos começar agora?","Можемо почати зараз?",{register:"neutral"}),ex("Podemos dar início à reunião?","Можемо розпочати засідання?",{register:"formal"}),ex("Preciso de ajuda.","Мені потрібна допомога.",{register:"neutral"}),ex("Solicito apoio relativamente a este assunto.","Прошу надати підтримку щодо цього питання.",{register:"formal"})],
    markers:["coloquial","neutro","formal","académico","administrativo","jornalístico"],
    mistakes:[mistake("Treating formal vocabulary as inherently more correct","Choose register by audience and genre","Формальна лексика не є універсально кращою."),mistake("Mixing colloquial contractions with formal institutional prose","Keep register consistent unless stylistically motivated","Стильова непослідовність може знижувати доречність тексту.")],
    ukrainian:"Українська також розрізняє «почати» й «розпочати», «допомога» й «надати сприяння». Португальські відповідники не завжди збігаються за сполучуваністю, тому вивчайте їх у фразах.",
    tables:[{caption:"Функція й регістр",headers:["Функція","Нейтрально","Формальніше"],rows:[["почати","começar","dar início a"],["повідомити","dizer / avisar","comunicar / informar"],["допомогти","ajudar","prestar assistência"],["просити","pedir","solicitar"]] ,note:"Пари не є повними синонімами в усіх контекстах; перевіряйте керування й значення."}]
  },
  {
    id:"lexical-regional-variation",slug:"lexical-regional-variation",category:"lexical-grammar",titleUk:"Регіональна лексична варіативність",titlePt:"Variação lexical regional",titleEn:"Regional lexical variation",summary:"Як маркувати регіональні слова, значення, частотність і регістр у португаломовному світі.",aliases:["регіональна лексика","regional lexical variation","variação lexical regional"],related:["pt-br-pt-pt","regional","lexical-register-variation"],depth:"high",status:"draft",
    intro:"Португальська є плюрицентричною мовою. Лексичний вибір може відрізнятися між PT-PT, PT-BR та африканськими й іншими національними різновидами; навіть усередині країни слова мають регіональні, поколіннєві й соціальні обмеження. Не маркуйте слово як «бразильське» або «португальське» без перевірки географії, значення, частотності та жанру.",
    formulas:[{label:"Лексична картка",pattern:"lemma + meaning + variety + register + source",note:"Фіксуйте не лише переклад, а й географію та контекст."},{label:"Контраст",pattern:"same concept → region-labelled alternatives",note:"Порівнюйте в однаковому значенні й синтаксичній рамці."}],
    examples:[ex("comboio (PT) / trem (BR)","поїзд",{note:"Поширена лексична відмінність між PT-PT та PT-BR."}),ex("autocarro (PT) / ônibus (BR)","автобус",{note:"Відмінність лексична; обидва слова нормативні у відповідних різновидах."}),ex("pequeno-almoço (PT) / café da manhã (BR)","сніданок",{note:"Порівнюйте також регістр і контекст уживання."})],
    markers:["variedade","região","frequência","registo","uso nacional"],
    mistakes:[mistake("Assigning a word to an entire country from one example","Verify dictionary labels and multiple usage sources","Регіональна варіативність має внутрішню неоднорідність."),mistake("Treating one variety as the default and others as errors","Label the variety neutrally","Різновиди португальської мають власні нормативні традиції.")],
    ukrainian:"У довіднику для українськомовного студента кожну регіональну лексему слід подавати з позначкою PT, BR, AO, MZ тощо лише тоді, коли є джерельне підтвердження. За відсутності доказів пишіть «поширене в…», а не «вживається лише…».",
    tables:[{caption:"Модель регіональної картки",headers:["Поле","Що фіксувати","Приклад"],rows:[["лема","точне написання","comboio"],["значення","конкретний сенс","поїзд"],["різновид","джерельно підтверджена географія","PT"],["регістр","нейтральний/розмовний/офіційний","нейтральний"],["джерело","словник або корпус","посилання на перевірене джерело"]]}]
  },
];
