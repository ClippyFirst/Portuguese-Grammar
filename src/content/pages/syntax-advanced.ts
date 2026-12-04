import type { GrammarPage } from "../types";
import { ex, mistake } from "../helpers";

export const pages: GrammarPage[] = [
  {
    id: "causative-constructions", slug: "causative", category: "syntax",
    titleUk: "Каузативні конструкції", titlePt: "Construções causativas", titleEn: "Causative constructions",
    summary: "Змусити, дозволити або організувати дію іншого: fazer, mandar, deixar та інші моделі.",
    aliases: ["каузатив","causative","causativo","fazer","mandar","deixar"],
    related: ["valency-overview","personal-vs-impersonal","clitic-pronouns","complex-predicates"],
    intro: "Каузативна конструкція додає каузатора — учасника, який спричиняє або організовує дію іншого. У португальській різні дієслова кодують примус, дозвіл або організацію дії. Не всі моделі мають однаковий ступінь контролю.",
    formulas: [
      { label: "Примус / спричинення", pattern: "fazer + NP + Inf", note: "Каузатор спричиняє виконання дії." },
      { label: "Наказ", pattern: "mandar + NP + Inf", note: "mandar підкреслює наказ або доручення." },
      { label: "Дозвіл", pattern: "deixar + NP + Inf", note: "deixar може означати дозволяти комусь щось зробити." },
    ],
    examples: [
      ex("A professora fez os alunos repetir a frase.","Учителька змусила учнів повторити фразу."),
      ex("O chefe mandou o funcionário esperar.","Керівник наказав працівникові чекати."),
      ex("Os pais deixaram a criança brincar.","Батьки дозволили дитині гратися."),
    ],
    mistakes: [mistake("fazer = просто «робити» у всіх конструкціях","розрізняти просте fazer і каузативну модель","У конструкції fazer + NP + infinitivo fazer означає спричинення.")],
    ukrainian: "Українська має «змусити», «дозволити», «велiти», тому функція знайома. Але португальська часто пакує її в конструкцію з infinitivo.",
    brPt: "Основні каузативні моделі спільні. Клитики та порядок займенників можуть відрізнятися.",
  },
  {
    id: "raising-and-control", slug: "raising-control", category: "syntax",
    titleUk: "Raising і control: два типи інфінітивних конструкцій", titlePt: "Elevação e controlo", titleEn: "Raising and control",
    summary: "Чому parecer, querer, tentar та інші дієслова поводяться по-різному з інфінітивом.",
    aliases: ["raising","control","elevação","controlo","parecer","tentar","querer"],
    related: ["personal-vs-impersonal","causative-constructions","subject-placement","complement-clauses"],
    intro: "У поверхневій формі parecer + infinitivo і querer + infinitivo схожі, але синтаксично їхня структура різна. У control підмет головної клаузи контролює невиражений суб'єкт інфінітива: João tentou sair. У raising предикат верхнього рівня не додає нового агента до події: João parece estar cansado.",
    uses: [
      { title: "Control", body: "tentar, querer, decidir та подібні предикати мають семантичного учасника, який контролює дію інфінітива.", examples: [ex("A Maria tentou sair.","Марія спробувала вийти."),ex("O João decidiu estudar.","Жуан вирішив учитися.")] },
      { title: "Raising", body: "parecer подає властивість або враження щодо підмета інфінітивної події.", examples: [ex("O João parece estar cansado.","Здається, Жуан утомлений."),ex("Parece haver um problema.","Здається, є проблема.")] },
    ],
    mistakes: [mistake("аналізувати parecer як звичайне «хотіти/намагатися»","розрізняти семантичного контролера і піднятий аргумент","parecer не означає, що суб'єкт «робить» parecer.")],
    ukrainian: "Українська передає ці відмінності словами «здаватися», «намагатися», «вирішити», але інфінітивна структура не збігається один до одного.",
  },
  {
    id: "nominalization", slug: "nominalization", category: "syntax",
    titleUk: "Номіналізація: коли дія стає іменником", titlePt: "Nominalização", titleEn: "Nominalization",
    summary: "formação, crescimento, decisão та перетворення предикативної структури на іменну.",
    aliases: ["номіналізація","nominalization","nominalização","віддієслівний іменник"],
    related: ["word-formation-affixes","valency-overview","relative-pronouns","complement-clauses"],
    intro: "Номіналізація перетворює подію, стан або властивість на іменну структуру. Це не лише словотвір: разом зі словом змінюється синтаксична організація. Formação do projeto відповідає за функцією ao projeto na frase em que alguém forma o projeto, але не має тієї самої граматичної структури.",
    examples: [
      ex("A construção da ponte demorou dois anos.","Будівництво мосту тривало два роки."),
      ex("A decisão de sair foi difícil.","Рішення піти було складним."),
      ex("O crescimento da cidade continua.","Зростання міста триває."),
      ex("É importante que ele venha.","Важливо, щоб він прийшов.",{ note: "Клауза зберігає предикативну структуру; це не номіналізація." }),
    ],
    mistakes: [mistake("вважати qualquer V → N механічним правилом","вчити лексему разом із моделлю доповнення","Суфікс і керування номіналізованого іменника не завжди передбачувані.")],
    ukrainian: "Українська активно номіналізує дієслова, але керування може змінюватися: «вирішити щось» → «рішення чогось/щодо чогось». У португальській також треба вивчати модель.",
  },
  {
    id: "advanced-relatives", slug: "advanced-relatives", category: "syntax",
    titleUk: "Складні відносні речення", titlePt: "Orações relativas avançadas", titleEn: "Advanced relative clauses",
    summary: "Restrictive/non-restrictive, прийменник + relative, cujo, o que та вибір форми.",
    aliases: ["складні відносні","advanced relatives","orações relativas","cujo","o que"],
    related: ["relative-pronouns","prepositions-overview","articles-definite","subordinating"],
    intro: "Відносне речення може обмежувати множину референтів або додавати коментар до вже ідентифікованого референта. Від цього залежить пунктуація та інтерпретація. У складніших моделях важливі прийменник + відносний займенник, cujo та o que.",
    uses: [
      { title: "Обмежувальне", body: "Визначає, про яких саме членів множини йдеться.", examples: [ex("Os alunos que estudaram passaram.","Студенти, які вчилися, склали іспит.")] },
      { title: "Пояснювальне", body: "Додає інформацію про вже визначений референт і виділяється комами.", examples: [ex("A Ana, que mora em Lisboa, chegou ontem.","Ана, яка живе в Лісабоні, приїхала вчора.")] },
      { title: "Прийменник + relative", body: "Прийменник залежить від функції відносного компонента.", examples: [ex("A pessoa com quem falei chegou.","Людина, з якою я говорив/говорила, прийшла."),ex("O assunto de que falámos era importante.","Тема, про яку ми говорили, була важливою.")] },
      { title: "cujo", body: "cujo виражає належність і узгоджується з наступним іменником.", examples: [ex("O autor cujo livro li vive aqui.","Автор, чию книжку я прочитав/прочитала, живе тут.")] },
    ],
    mistakes: [mistake("O livro que falei sobre","O livro de que falei / sobre o qual falei","У формальному письмовому PT прийменник часто ставлять перед relative (`de que`, `sobre o qual`). У розмовному PT-BR трапляються конструкції з прийменником після `que` (`a pessoa que falei com`); їхню прийнятність і частотність слід оцінювати з урахуванням регістру та різновиду, а не як просту опозицію «правильно / неправильно»."),mistake("вважати кому факультативною завжди","визначати restrictive vs non-restrictive","Кома змінює структуру та інтерпретацію.")],
    ukrainian: "Українська також має обмежувальні та пояснювальні відносні речення. Особлива увага потрібна до португальських прийменникових моделей.",
  },
  {
    id: "complex-predicates", slug: "complex-predicates", category: "syntax",
    titleUk: "Складені предикати й аналітичні конструкції", titlePt: "Predicados complexos", titleEn: "Complex predicates",
    summary: "Допоміжні, модальні, фазові та каузативні компоненти одного предиката.",
    aliases: ["складений предикат","complex predicate","predicado complexo","перифраза"],
    related: ["ir-infinitive","causative-constructions","aspect-overview","modality-overview"],
    intro: "У португальській кілька дієслів можуть спільно утворювати один предикативний комплекс: estar a trabalhar, ter de sair, começar a chover, fazer alguém rir. Для читача важливо відрізняти лексичне дієслово від допоміжного, модального або фазового компонента.",
    examples: [
      ex("Estou a trabalhar.","Я зараз працюю.",{ variety: "PT" }),
      ex("Estou trabalhando.","Я зараз працюю.",{ variety: "BR" }),
      ex("Tenho de sair.","Я мушу піти."),
      ex("Começou a chover.","Почався дощ / почало дощити."),
      ex("Ela fez-me rir.","Вона змусила мене сміятися."),
    ],
    mistakes: [mistake("перекладати кожне дієслово окремо","визначати, чи утворюють дієслова єдиний предикативний комплекс","Допоміжне або фазове дієслово змінює граматичну інтерпретацію всього комплексу.")],
    brPt: "У PT-BR конструкції з gerúndio є дуже поширеними; у PT-PT для прогресивного значення типова модель `estar a + infinitivo`. Окремо від складених предикатів, у відносних реченнях PT-BR у розмовному мовленні трапляються конструкції з прийменником після `que` (`a pessoa que falei com`); у формальному письмі частіше використовують конструкції з прийменником перед `que` або перед іншим відносним займенником.",
  },
  {
    id: "syntactic-rhetorical-figures",
    slug: "syntactic-rhetorical-figures",
    category: "syntax",
    titleUk: "Синтаксичні фігури та стилістичні конструкції",
    titlePt: "Figuras de construção e recursos sintáticos",
    titleEn: "Syntactic figures and stylistic constructions",
    summary: "Плеоназм, гіпербатон, анаколуф, асиндетон і полісиндетон — та межа між граматичною структурою й риторичним ефектом.",
    aliases: ["синтаксичні фігури", "figuras de construção", "figuras sintáticas", "pleonasmo", "hipérbato", "anacoluto", "assíndeto", "polissíndeto"],
    related: ["word-order", "topicalization", "emphasis-focus", "coordination", "ellipsis", "cohesion-reference", "agreement-special"],
    status: "draft",
    depth: "high",
    register: "literary",
    intro: "Фігури конструкції (figuras de construção / figuras de sintaxe) — це традиційна риторична класифікація прийомів, що використовують повтор, пропуск, перестановку або розрив синтаксичної побудови. Це не окрема граматична система й не перелік автоматичних «помилок»: спершу треба описати реальну конструкцію, а вже потім оцінювати її стилістичну маркованість, жанр і комунікативний ефект. Різні граматичні та риторичні традиції не завжди однаково групують і називають ці явища.",
    uses: [
      {
        title: "Плеоназм: повтор значення або форми",
        body: "Плеоназм повторює вже виражений або передбачуваний зміст. Він може бути навмисним і підсилювальним, нейтрально-розмовним або надлишковим без виразної функції. Оцінка залежить від контексту: не кожна семантична надмірність є граматичною помилкою. Окремо аналізуйте конструкції з винесеною темою та резумптивним клітиком: у деяких різновидах португальської це регулярне граматичне дублювання, а не просто риторичний повтор.",
        examples: [
          ex("A mim, parece-me que a proposta é razoável.", "Мені здається, що пропозиція слушна.", { note: "Тема/займенникове дублювання; синтаксичний статус і прийнятність залежать від різновиду та регістру." }),
          ex("Subiu para cima e entrou para dentro.", "Піднявся вгору й увійшов усередину.", { note: "Надлишкові поєднання без спеціального контексту; стилістично їх зазвичай редагують." }),
          ex("Vi com os meus próprios olhos.", "Я бачив/бачила на власні очі.", { note: "Підсилювальний повтор може бути прагматично мотивованим." })
        ]
      },
      {
        title: "Гіпербатон і анастрофа: маркована перестановка",
        body: "Hipérbato — традиційна назва зміни звичного порядку компонентів; anástrofe в окремих класифікаціях позначає вужчий тип інверсії. Межі термінів варіюють. Не називайте гіпербатоном будь-який порядок слів, відмінний від SVO: постпозиція підмета, топікалізація, фокусування й інверсія в португальській можуть бути регулярними синтаксичними моделями. Риторичну фігуру варто фіксувати лише тоді, коли перестановка помітно маркована в конкретному жанрі або контексті.",
        examples: [
          ex("Chegou ontem a encomenda.", "Учора прибула посилка.", { note: "Постпозиція підмета можлива в нейтральному контексті; сама собою не доводить наявності риторичної фігури." }),
          ex("Contra o tão raro em gente Lusitano.", "Проти настільки рідкісного серед людей Лузитанця.", { register: "literary", note: "Літературний приклад із традиційного обговорення гіпербатона; порядок виразно маркований." })
        ]
      },
      {
        title: "Анаколуф: зміна синтаксичного плану",
        body: "Anacoluto — конструкційний розрив: початий компонент не отримує очікуваної синтаксичної функції в продовженні, бо мовець переходить до іншої побудови. Відрізняйте його від регулярної лівої дислокації, де винесена тема має зрозумілий корелят у клаузі, часто резумптивний клітик.",
        examples: [
          ex("As pernas parecia que tinham desaprendido de andar.", "Здавалося, ноги розучилися ходити.", { note: "Класичний розбір як анаколуф: початкове As pernas не узгоджується з parecer; нейтральна перебудова — Parecia que as pernas tinham desaprendido de andar." }),
          ex("A Maria, ninguém a viu.", "Марію ніхто не бачив.", { note: "Регулярна ліва дислокація з корелятом a; не анаколуф." })
        ]
      },
      {
        title: "Асиндетон і полісиндетон: відсутність або повтор сполучників",
        body: "Assíndeto — поєднання однорідних компонентів без очікуваного координатора; polissíndeto — навмисне повторення координатора між кількома компонентами. Обидва прийоми можуть впливати на темп, ритм і наголос, але ефект не автоматичний. Не плутайте асиндетон із паратаксисом: паратаксис — ширше синтаксичне відношення між незалежними або рівноправними структурами, яке може бути оформлене по-різному.",
        examples: [
          ex("Entrou, sentou-se, abriu a carta e começou a ler.", "Увійшов, сів, відкрив листа й почав читати.", { note: "Асиндетичне нанизування перших компонентів; останній координатор зберігається." }),
          ex("Entrou e sentou-se e abriu a carta e começou a ler.", "І увійшов, і сів, і відкрив листа, і почав читати.", { note: "Полісиндетон: повторення e між координованими подіями." })
        ]
      },
      {
        title: "Синтаксична конструкція чи стилістична фігура?",
        body: "Застосовуйте послідовно чотири кроки: (1) визначте синтаксичні зв'язки й функції без риторичних ярликів; (2) перевірте, чи є структура звичайною для різновиду та регістру; (3) встановіть, чи повтор, пропуск, перестановка або розрив є помітним і навмисним; (4) назвіть можливий ефект лише з опорою на контекст — підсилення, ритм, темп, контраст або розмовну спонтанність. Одна форма може бути граматично регулярною в одному різновиді й стилістично маркованою в іншому.",
        examples: [
          ex("Esse livro, eu já o li.", "Цю книжку я вже прочитав/прочитала.", { note: "Ліва дислокація з резумптивним клітиком; описуйте її синтаксично, не оголошуйте автоматично плеоназмом чи анаколуфом." })
        ]
      }
    ],
    mistakes: [
      mistake("називати будь-яке відхилення від SVO гіпербатоном", "спершу визначати тип інверсії, топікалізації або фокусування", "Регулярний порядок слів не стає риторичною фігурою лише через відмінність від базової схеми."),
      mistake("вважати кожен плеоназм помилкою", "розрізняти підсилювальний, конструкційний і невмотивовано надлишковий повтор", "Оцінка залежить від значення, різновиду, регістру та контексту."),
      mistake("плутати анаколуф із лівою дислокацією", "перевіряти, чи має винесена тема синтаксичний корелят у клаузі", "Резумптивний клітик може сигналізувати регулярну конструкцію, а не розрив."),
      mistake("ототожнювати асиндетон із паратаксисом", "розрізняти риторичний пропуск координатора й ширше синтаксичне відношення", "Паратаксис не вимагає саме асиндетичного оформлення.")
    ],
    ukrainian: "Українська також використовує інверсію, повтор, безсполучникове нанизування й конструкційні розриви. Проте не переносіть риторичний ярлик без перевірки португальської синтаксичної структури: особливо це важливо для топікалізації з клітиком і для різниць між PT-PT та PT-BR.",
    brPt: "Базові риторичні терміни спільні, але оцінка дублювання займенників і порядку слів залежить від різновиду та регістру. Не подавайте одну модель як універсальну для всіх варіантів португальської.",
    sources: [
      { label: "Ciberdúvidas — Figuras sintáticas/semânticas/fonológicas (taxonomy and traditional grouping)", url: "https://ciberduvidas.iscte-iul.pt/consultorio/perguntas/figuras-sintaticassemanticasfonologicas/7037" },
      { label: "Ciberdúvidas — Dúvida sobre anacoluto e hipérbato (construction break vs displacement)", url: "https://ciberduvidas.iscte-iul.pt/consultorio/perguntas/duvida-sobre-anacoluto-e-hiperbato/29436" },
      { label: "Ciberdúvidas — Assíndeto / polissíndeto", url: "https://ciberduvidas-ql.iscte-iul.pt/consultorio/perguntas/assindeto--polissindeto/15745" },
      { label: "Museu da Língua Portuguesa — Figuras de linguagem", url: "https://museulinguaportuguesa.org.br/figuras-de-linguagem/" }
    ]
  },
];
