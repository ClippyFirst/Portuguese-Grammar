import type { GrammarPage } from "../types";
import { ex, mistake } from "../helpers";

export const pages: GrammarPage[] = [
  {
    id: "coordinating",
    slug: "coordinating",
    category: "conjunctions",
    titleUk: "Сурядні сполучники",
    titlePt: "Conjunções coordenativas",
    titleEn: "Coordinating conjunctions",
    summary:
      "e, nem, ou, mas з'єднують рівноправні частини; porém, contudo, portanto та por isso потребують окремого аналізу як зв'язкові елементи.",
    aliases: ["сурядні", "e", "mas", "ou", "nem", "porém", "coordenativas"],
    related: ["coordinating", "coordination", "subordinating", "negation-nao", "connective-adverbs", "discourse-markers"],
    intro:
      "Сурядні сполучники (conjunções coordenativas) з'єднують рівноправні члени або речення: слова зі словами, групи з групами, речення з реченнями. Вони не відкривають залежного підрядного речення й самі по собі не керують вибором кон'юнктива.\n\nТрадиційна граматика групує їх за значенням: єднальні (e, nem), протиставні (mas), розділові (ou, ora… ora, quer… quer), пояснювальні (pois, que, porque у відповідному сурядному вжитку) та висновкові. Але семантична група не гарантує однакового синтаксичного статусу: porém, contudo, todavia, portanto зазвичай поводяться як зв'язкові прислівники, а por isso — як зв'язкова сполука. Не виводьте категорію лише з українського перекладу «але / проте / отже / тому».\n\nДля українця nem — важливий пункт: це не просто «і не», а єднальний елемент із заперечним значенням; у nem… nem… він часто утворює корелятивну негативну координацію.",
    formulas: [
      {
        label: "Сурядність",
        pattern: "P1 + Conj + P2",
        note: "P1 і P2 рівноправні. Спосіб дієслова в P2 не змінюється лише через сполучник.",
      },
    ],
    uses: [
      {
        title: "Єднання: e / nem",
        body: "e додає. nem єднає заперечні елементи: Não comeu nem bebeu. Повтор nem… nem… = «ні… ні…».",
        examples: [
          ex("Comprou pão e queijo.", "Купив хліб і сир."),
          ex("Não comeu nem bebeu.", "Не їв і не пив."),
          ex("Nem comeu nem bebeu.", "Ні їв, ні пив."),
        ],
      },
      {
        title: "Протиставлення: mas та зв'язкові прислівники",
        body: "mas — прототиповий протиставний сурядний сполучник: він безпосередньо з'єднує два координовані компоненти. porém, contudo, todavia зазвичай є зв'язковими прислівниками: вони можуть стояти на початку або всередині другої частини й відокремлюватися комами. Порівняйте: Queria ir, mas estava cansado; Queria ir; contudo, estava cansado; Queria ir; estava, contudo, cansado. Це близькі за функцією, але не тотожні синтаксичні моделі.",
        examples: [
          ex("Queria ir, mas estava cansado.", "Хотів піти, але був утомлений."),
          ex("Queria ir; contudo, estava cansado.", "Хотів піти; проте був утомлений."),
          ex("Queria ir; estava, contudo, cansado.", "Хотів піти; був, однак, утомлений."),
          ex("Queria ir; não tinha, porém, tempo.", "Хотів піти; однак, не мав часу."),
          ex("A proposta parece simples; todavia, exige cuidado.", "Пропозиція здається простою; однак, вона потребує уваги."),
        ],
      },
      {
        title: "Розділові: ou",
        body: "ou — альтернатива. ou… ou… підкреслює альтернативу; quer… quer… і seja… seja… означають «чи то… чи то…». Не кожна альтернатива обов'язково є взаємовиключною: це визначає контекст.",
        examples: [
          ex("Podes vir de comboio ou de autocarro.", "Можеш приїхати поїздом або автобусом.", { variety: "PT" }),
          ex("Ou estudas agora, ou estudas amanhã.", "Або вчишся зараз, або завтра."),
        ],
      },
      {
        title: "Висновок і пояснення: logo / portanto / por isso / pois",
        body: "Традиційна класифікація називає частину цих форм висновковими або пояснювальними сполучниками, але вони не утворюють одного однорідного синтаксичного класу. portanto і logo часто функціонують як зв'язкові прислівники; por isso — як зв'язкова сполука; pois змінює функцію та позиційні властивості залежно від ужитку. Порівняйте пояснювальне Leva um casaco, pois está frio з висновковим, формальнішим Estava doente; não veio, pois, à reunião.",
        examples: [
          ex("Estava doente; logo, ficou em casa.", "Він захворів; отже, залишився вдома.", { variety: "PT", register: "formal" }),
          ex("Estava doente; portanto, ficou em casa.", "Він захворів; отже, залишився вдома."),
          ex("Estava doente; por isso, ficou em casa.", "Він захворів, тому залишився вдома."),
          ex("Leva um casaco, pois está frio.", "Візьми пальто, бо холодно."),
          ex("Estava doente; não veio, pois, à reunião.", "Він хворів; отже, на зустріч не прийшов.", { variety: "PT", register: "formal" }),
        ],
      },
      {
        title: "Діагностика: сполучник чи зв'язковий прислівник?",
        body: "Перевіряйте не лише значення, а й синтаксис: чи елемент має фіксоване місце між координованими частинами; чи може переміщатися всередині другої частини; чи відокремлюється комами; чи з'єднує члени одного речення або організує зв'язок між самостійними висловленнями. Мобільність і парне комове виділення — сильні ознаки зв'язкового прислівника, але аналіз завжди залежить від конкретної конструкції.",
      },
    ],
    examples: [
      ex("Abriu a janela e deixou entrar o ar.", "Відчинив вікно й впустив повітря."),
      ex("Quer ficar, mas tem de sair.", "Хоче лишитися, але мусить вийти."),
      ex("Podes vir de comboio ou de autocarro.", "Можеш приїхати поїздом або автобусом.", { variety: "PT" }),
      ex("Não ligou nem mandou mensagem.", "Не подзвонив і не надіслав повідомлення."),
      ex("Estava cansado; contudo, acabou o trabalho.", "Був утомлений; проте роботу закінчив."),
      ex("Estava doente; por isso, ficou em casa.", "Він захворів, тому залишився вдома."),
      ex("Leva um casaco, pois está frio.", "Візьми пальто, бо холодно."),
    ],
    markers: ["e", "nem", "ou", "mas", "porém", "contudo", "todavia", "logo", "portanto", "por isso", "pois"],
    exceptions:
      "pois має кілька функцій. У пояснювальному вжитку воно вводить підставу (Leva um casaco, pois está frio); у формальнішому висновковому вжитку може стояти після дієслова й виділятися комами (Estava doente; não veio, pois, à reunião). У PT-PT pois також функціонує як дискурсивний маркер відповіді або реакції. Не плутайте пояснювальне сурядне pois із причинним підрядним реченням: синтаксична структура й пунктуація залежать від конкретного вжитку.",
    mistakes: [
      mistake(
        "Não comeu e bebeu. (якщо мали на увазі «не їв і не пив»)",
        "Não comeu nem bebeu. / Não comeu e não bebeu.",
        "e не переносить заперечення автоматично на другий дієслівний член. Для «і не» ставте nem або повторіть não.",
      ),
      mistake(
        "Mas porém ele veio.",
        "Mas ele veio. / Porém, ele veio.",
        "Два протиставні зв'язкові елементи поспіль — надлишок у цій конструкції.",
      ),
    ],
    ukrainian:
      "Українські і / та / а / але / або / ні… ні добре лягають на e / mas / ou / nem… nem. Пастки: українське а то протиставне, то єднальне — португальською протиставлення часто потребує mas, не e; ні на початку (Ні прийшов, ні подзвонив) = Nem veio nem ligou, часто без окремого não перед дієсловом.",
    brPt:
      "Набір основних сполучників спільний. У PT-PT pois може бути помітним дискурсивним маркером відповіді; у PT-BR então широко функціонує як маркер висновку або переходу. Це не означає, що всі ці форми належать до одного синтаксичного класу.",
    tables: [
      {
        caption: "Традиційні семантичні класи та синтаксичні застереження",
        headers: ["Клас", "Форми", "Значення / примітка"],
        rows: [
          ["aditivas", "e, nem, não só… mas também", "додавання; nem має заперечне значення"],
          ["adversativas", "mas (сурядний сполучник); porém, contudo, todavia (переважно зв'язкові прислівники)", "протиставлення"],
          ["alternativas", "ou, ou… ou, quer… quer", "альтернатива"],
          ["conclusivas", "традиційно: logo, portanto, pois; por isso — зв'язкова сполука; синтаксичний статус не однорідний", "висновок"],
          ["explicativas", "pois, que, porque (у сурядному вжитку)", "пояснення; відрізняйте від підрядної причини"],
        ],
        scroll: true,
      },
    ],
    sources: [
      {
        label: "Ciberdúvidas — Conjunções e advérbios conectivos",
        url: "https://ciberduvidas.iscte-iul.pt/consultorio/perguntas/conjuncoes-correlativas-conjuncoes-subordinativas-e-adverbios-conectivos/38273",
        note: "Діагностика сполучників, корелятивних конструкцій і зв'язкових прислівників.",
      },
      {
        label: "Universidade Nova de Lisboa — Gramática Textual do Português, p. 8",
        url: "https://cadeiras.fcsh.unl.pt/texto/Organizadores%20textuais.pdf",
        note: "Мобільність і пунктуаційне виділення зв'язкових прислівників проти фіксованішого mas.",
      },
      {
        label: "Ciberdúvidas — Coordenadas conclusivas e subordinadas consecutivas",
        url: "https://ciberduvidas.iscte-iul.pt/consultorio/perguntas/coordenadas-explicativas-e-subordinadas-consecutivas/35035",
      },
      {
        label: "Ciberdúvidas — Coordenação correlativa: nem... nem...",
        url: "https://ciberduvidas.iscte-iul.pt/consultorio/perguntas/coordenacao-correlativa-nem-nem/38821",
      },
    ],
  },
  {
    id: "subordinating",
    slug: "subordinating",
    category: "conjunctions",
    titleUk: "Підрядні сполучники",
    titlePt: "Conjunções subordinativas",
    titleEn: "Subordinating conjunctions",
    summary:
      "Огляд класів підрядних сполучників і того, як вони вибирають індикатив чи кон'юнктив.",
    aliases: ["підрядні сполучники", "subordinativas", "embora", "porque", "se", "quando"],
    related: [
      "subjunctive-triggers",
      "conditional-clauses",
      "purpose-clauses",
      "temporal-clauses",
      "indicative-vs-subjunctive",
    ],
    intro:
      "Підрядні сполучники (`conjunções subordinativas`) відкривають залежне речення. Важливо не запам'ятати «список слів», а зрозуміти **клас**: причина, час, умова, мета, допустовість, порівняння, наслідок, комплемент.\n\nВід класу залежить спосіб дієслова. Причина з `porque` про факт — індикатив. Мета з `para que` — кон'юнктив, бо ситуація ще не факт. Допустове `embora` — кон'юнктив майже завжди. Часове `quando` про майбутнє — **майбутній кон'юнктив**, візитівка португальської.\n\nСполучник може бути простим (`que`, `se`, `quando`) або складеним (`locução conjuncional`: `ainda que`, `apesar de que`, `assim que`, `já que`).",
    formulas: [
      {
        label: "Підрядність",
        pattern: "P_головне + Conj + P_залежне (спосіб за семантикою)",
        note: "Не сполучник «магічно» ставить кон'юнктив, а значення: факт vs не-факт, мета, оцінка, ірреальність.",
      },
    ],
    uses: [
      {
        title: "Комплемент: que",
        body: "`Digo que…`, `Acho que…` — індикатив, якщо мовець подає зміст як судження/факт. `Quero que…`, `Duvido que…` — кон'юнктив. Див. [[complement-clauses]] і [[subjunctive-triggers]].",
      },
      {
        title: "Час і умова",
        body: "`quando`, `assim que`, `logo que` + майбутня дія: futuro do conjuntivo (`quando chegares`). `se` реальної умови в майбутньому — теж futuro do conjuntivo (`se chover`). Контрфакт: `se` + imperfeito do conjuntivo.",
      },
      {
        title: "Мета, допуст, причина",
        body: "`para que`, `a fim de que` — кон'юнктив. `embora`, `mesmo que`, `ainda que` — кон'юнктив. `porque`, `já que`, `como` (причина на початку) — індикатив, коли причина подана як факт.",
      },
    ],
    examples: [
      ex("Acho que ele vem.", "Думаю, що він прийде. (індикатив: судження як зміст думки)"),
      ex("Quero que ele venha.", "Хочу, щоб він прийшов. (кон'юнктив: бажання)"),
      ex("Quando chegares, liga.", "Як приїдеш, зателефонуй.", { variety: "PT" }),
      ex("Quando você chegar, liga.", "Як приїдеш, зателефонуй.", { variety: "BR", note: "Розмовне змішане узгодження, поширене в PT-BR: займенник você поєднано з формою наказового способу liga (формально узгоджена модель із você — ligue). Це не приклад узгодження tu." }),
      ex("Embora esteja cansada, continua.", "Хоч вона втомилася, продовжує."),
      ex("Falo devagar para que entendas.", "Говорю повільно, щоб ти зрозумів.", { variety: "PT" }),
      ex("Como estava frio, ficámos em casa.", "Оскільки було холодно, ми лишилися вдома.", { variety: "PT" }),
    ],
    markers: [
      "que",
      "se",
      "quando",
      "porque",
      "embora",
      "para que",
      "ainda que",
      "assim que",
      "já que",
      "como",
    ],
    exceptions:
      "Той самий ланцюжок може бути прийменником, а не сполучником: `apesar de` + інфінітив / іменник vs `apesar de que` + особове речення. `como` буває порівняльним, причинним і відносним. `que` — найбагатофункціональніше слово мови: сполучник, відносний займенник, експлетив.",
    mistakes: [
      mistake(
        "Quando você vai chegar, me liga. (як нейтральне майбутнє в підрядному)",
        "Quando você chegar, ligue. (нейтральне узгодження з você) / Quando você chegar, liga. (розмовне змішане узгодження PT-BR) / Quando chegares, liga. (tu, PT-PT)",
        "У часовому підрядному про майбутнє потрібен futuro do conjuntivo. У головному наказовому реченні узгоджуйте форму з обраним звертанням: `você — ligue`; `tu — liga`. У розмовному PT-BR поширене змішане `você — liga`, але його слід позначати як регістр/варіант, а не подавати як єдину нейтральну модель.",
      ),
      mistake(
        "Embora ela está cansada…",
        "Embora ela esteja cansada…",
        "`embora` відкриває кон'юнктив. Індикатив тут — типова калька з української *хоч вона втомлена* як факт.",
      ),
    ],
    ukrainian:
      "Українські *що / щоб / якщо / коли / хоч / бо* частково відповідають, але **спосіб** інший. Українське *щоб* уже маркує мету/бажання морфологією; португальське `que` саме по собі цього не робить — спосіб на дієслові (`vem` vs `venha`) несе різницю. *Коли приїдеш* у майбутньому — український майбутній час; португальською це кон'юнктив, не `quando chegarás`.",
    brPt:
      "Сполучники спільні. Різниця — у формі дієслова після них: PT-PT `quando chegares` (`tu`), PT-BR `quando você chegar`. `Se` + futuro do conjuntivo живе в обох стандартах (`se chover`, `se você puder`). У розмовному PT-BR інколи чути індиктив замість кон'юнктива після `embora` — у писемній нормі це не зразок.",
    tables: [
      {
        caption: "Клас → типовий спосіб",
        headers: ["Клас", "Сполучники", "Типовий спосіб"],
        rows: [
          ["completivas", "que, se", "залежить від головного дієслова"],
          ["causais", "porque, já que, como", "indicativo (факт)"],
          ["temporais", "quando, assim que, enquanto", "futuro do conjuntivo, якщо майбутнє"],
          ["condicionais", "se, caso, desde que", "futuro / imperfeito do conjuntivo"],
          ["finais", "para que, a fim de que", "conjuntivo"],
          ["concessivas", "embora, mesmo que, ainda que", "conjuntivo"],
        ],
        scroll: true,
      },
    ],
  },
  {
    id: "que-de-que",
    slug: "que-de-que",
    category: "conjunctions",
    titleUk: "que / de que",
    titlePt: "que e de que",
    titleEn: "que vs de que",
    summary:
      "Гніздо дієслова й іменника: tenho certeza de que, gosto que vs gosto de que — коли de обов'язкове.",
    aliases: ["de que", "que", "regência", "certeza de que"],
    related: ["complement-clauses", "verb-preposition", "gostar", "subordinating"],
    intro:
      "Багато іменників, прикметників і дієслів вимагають прийменника `de` перед комплементом. Коли комплемент — речення з `que`, прийменник **не зникає**: `tenho certeza de que…`, `gosto de que…` (якщо взагалі беруть речення), `preciso de que…`.\n\nПропуск `de` — одна з найчастотніших рис розмовної мови і водночас типова помилка в формальному тексті: `tenho certeza que` чути постійно, норма писемності — `tenho certeza de que`.\n\nЦе не «два сполучники `que` і `de que`». Сполучник завжди `que`; `de` належить **керування** головного слова. Є зворотний випадок — *queísmo* навпаки не стоїть у фокусі: зайве `de` там, де дієслово його не хоче (`penso de que` замість `penso que`).",
    formulas: [
      {
        label: "керування зберігається",
        pattern: "V/N/Adj + de + que + P",
        note: "Якщо без речення було б de + іменник, з реченням буде de que.",
      },
      {
        label: "Прямий комплемент",
        pattern: "V + que + P",
        note: "dizer que, achar que, pensar que — без de.",
      },
    ],
    formation:
      "Тест простий: замініть підрядне на іменник. `certeza de isso` → `certeza disso` → `certeza de que`. `penso isso` → `penso que`. `gosto de música` → якщо берете речення, логічно `gosto de que…`, хоча частіше перебудовують: `gosto que` у мовленні, або `gosto de` + інфінітив.\n\n`precisar`: PT-BR часто `preciso que` + кон'юнктив; PT-PT `preciso de que` або, природніше, `preciso que` теж зустрічається. Перевіряйте керування конкретного слова.",
    uses: [
      {
        title: "Іменники й прикметники з de",
        body: "`certeza`, `ideia`, `dúvida`, `medo`, `esperança`, `convencido`, `consciente` — майже завжди `de que`.",
        examples: [
          ex("Tenho certeza de que ele vem.", "Я впевнений, що він прийде."),
          ex("Estou convencido de que é verdade.", "Я переконаний, що це правда."),
        ],
      },
      {
        title: "Дієслова без de",
        body: "`dizer`, `achar`, `pensar`, `acreditar` (у значенні «вважати»), `afirmar` — прямий `que`.",
        examples: [
          ex("Penso que vai chover.", "Думаю, що буде дощ."),
          ex("Acho que não.", "Гадаю, що ні."),
        ],
      },
    ],
    examples: [
      ex("Gosto que venhas.", "Мені приємно, що ти приходиш.", {
        note: "Модель gostar que + conjuntivo вживається; не переносіть автоматично de з gostar de + іменник." ,
      }),
      ex("Lembro-me de que o disse.", "Пам'ятаю, що він це сказав."),
      ex("Preciso de que me ajudes.", "Мені потрібно, щоб ти допоміг.", { variety: "PT" }),
      ex("Preciso que você me ajude.", "Мені потрібно, щоб ти допоміг.", { variety: "BR" }),
      ex("A ideia de que isso resolve tudo é ingénua.", "Ідея, ніби це все вирішує, наївна.", {
        variety: "PT",
      }),
      ex("Não há dúvida de que funcionou.", "Немає сумніву, що спрацювало."),
    ],
    markers: ["de que", "que", "certeza de", "lembrar-se de", "gostar de", "pensar que"],
    exceptions:
      "`acreditar em` vs `acreditar que`: віра в щось — `em`; зміст думки — `que` без `de`. `insistir em que`, `concordar em que` / `concordar que`. Деякі слова вагаються між нормами — тоді дивіться словник керування, а не інтуїцію з української.",
    mistakes: [
      mistake(
        "Penso de que vai chover.",
        "Penso que vai chover.",
        "Зайве `de` (dequeísmo). `pensar` бере прямий комплемент.",
      ),
      mistake(
        "Tenho certeza que é verdade. (у формальному тексті)",
        "Tenho certeza de que é verdade.",
        "Іменник `certeza` вимагає `de`. У мовленні пропуск частий; у тексті ставте `de`.",
      ),
      mistake(
        "Lembro que (якщо мають на увазі «пам'ятаю, що», з pronominal)",
        "Lembro-me de que… / Lembro que… (непрономінальне, PT-BR)",
        "`lembrar-se` бере `de`. Непрономінальне `lembrar` (часто PT-BR) може брати прямий комплемент.",
      ),
    ],
    ukrainian:
      "Українське *впевнений, що* не вимагає прийменника перед *що*. Португальське `certo` / `certeza` тримає `de`, бо конструкція та сама, що `certeza de uma coisa`. Думайте «іменник + de + зміст», а не «сполучник *що* = `que` завжди без прийменника».",
    brPt:
      "Пропуск `de` перед `que` частотніший у PT-BR, зокрема після `certeza`, `dúvida`, `precisar`. Писемні редакції Бразилії все одно часто вимагають `de que` там, де є керування. PT-PT у нормі консервативніший. `lembrar` vs `lembrar-se de` — окрема регіональна керування: PT-PT майже завжди прономінальне з `de`.",
    tables: [
      {
        caption: "Швидкий тест",
        headers: ["Головне слово", "З іменником", "З реченням"],
        rows: [
          ["pensar", "pensar isso", "pensar que"],
          ["dizer", "dizer a verdade", "dizer que"],
          ["certeza", "certeza disso", "certeza de que"],
          ["lembrar-se", "lembrar-se disso", "lembrar-se de que"],
          ["gostar", "gostar de música", "часто gostar de + inf / gosto que"],
          ["insistir", "insistir nisso", "insistir em que"],
        ],
        scroll: true,
      },
    ],
  },


  {
    id:"specialized-conjunctions",slug:"specialized-conjunctions",category:"conjunctions",titleUk:"Спеціалізовані сполучники й зв’язувальні конструкції",titlePt:"Conjunções e conectores especializados",titleEn:"Specialized conjunctions and linkers",
    summary:"Conformative, proportional, modal і locative linkers та українсько-португальські пастки.",aliases:["conformative conjunctions","proportional conjunctions","modal conjunctions","locative linkers","хибні відповідники сполучників"],
    related:["coordinating","subordinating","relative-pronouns","false-friends"],depth:"high",status:"draft",
    intro:"Підрядні зв’язки можна класифікувати за семантичним відношенням, але не кожен зв’язувальний елемент є сполучником у вузькому синтаксичному сенсі. Conforme, segundo та como podem вводити відповідність/спосіб; à medida que й quanto mais… mais виражають пропорцію; como se — гіпотетичне порівняння; onde/aonde/de onde — локативні відносні або питальні прислівники, а не прототипові сполучники. У довіднику важливо відрізняти функцію зв’язку від частини мови.",
    formulas:[{label:"Відповідність",pattern:"conforme / segundo / como + clause or NP",note:"Conforme previsto; segundo o regulamento."},{label:"Пропорція",pattern:"à medida que + clause; quanto mais X, mais Y",note:"À medida que cresce, melhora; quanto mais estudas, mais aprendes."},{label:"Спосіб / гіпотетичне порівняння",pattern:"como / como se + clause",note:"Fez como lhe ensinaram; fala como se soubesse tudo."},{label:"Локативний зв’язок",pattern:"onde / aonde / de onde + clause",note:"A cidade onde nasci; o lugar aonde fomos; a casa de onde saí."}],
    examples:[ex("Conforme combinado, enviarei o documento hoje.","Як і домовлялися, сьогодні надішлю документ.",{note:"Відповідність домовленості."}),ex("À medida que a cidade cresce, aumentam as necessidades.","У міру зростання міста потреби збільшуються.",{note:"Пропорційна залежність."}),ex("Quanto mais praticas, melhor falas.","Що більше практикуєшся, то краще говориш.",{note:"Корелятивна пропорційна модель."}),ex("Ele fala como se conhecesse toda a gente.","Він говорить так, ніби знає всіх.",{note:"Гіпотетичне порівняння з conjuntivo."}),ex("A cidade onde nasci mudou muito.","Місто, де я народився, дуже змінилося.",{note:"Onde — відносний прислівник місця, не звичайний сполучник."})],
    markers:["conforme","segundo","consoante","à medida que","à proporção que","quanto mais… mais","como se","onde","aonde","de onde"],
    mistakes:[mistake("Calling onde a conjunction in every context","Identify it as a relative/interrogative locative adverb where appropriate","Функція зв’язку не доводить, що елемент є сполучником."),mistake("Confusing como (manner/cause/comparison) with one fixed meaning","Use the clause meaning and syntax to classify it","Como має кілька функцій; потрібен контекст."),mistake("Translating Ukrainian conjunctions one-to-one","Compare clause type, mood and semantic relation","Одна українська сполучна одиниця може мати кілька португальських відповідників.")],
    ukrainian:"Українські «відповідно до», «у міру того як», «чим більше…, тим більше…», «так, ніби» мають різні португальські моделі. Для локативних «де/куди/звідки» часто потрібні onde/aonde/de onde, але їхній синтаксичний статус відрізняється від сполучника.",
    brPt:"Conforme, segundo, à medida que та como se функціонують у двох великих різновидах, хоча частотність і стиль можуть різнитися. Перевіряйте приклади за жанром і не подавайте locative onde як «сполучник» без теоретичного застереження.",
    tables:[{caption:"Типи зв’язку",headers:["Функція","Форма","Застереження"],rows:[["відповідність","conforme, segundo","може вводити іменну групу або клаузу"],["пропорція","à medida que; quanto mais… mais","корелятивна структура"],["гіпотетичний спосіб","como se","зазвичай conjuntivo"],["місце","onde, aonde, de onde","відносні/питальні прислівники, не прототипові сполучники"]]}]
  },
];
