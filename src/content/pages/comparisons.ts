import type { GrammarPage } from "../types";
import { ex, mistake } from "../helpers";

export const pages: GrammarPage[] = [
  {
    id: "articles-ukrainian",
    slug: "articles-ukrainian",
    category: "comparisons",
    titleUk: "Артиклі vs українська",
    titlePt: "Artigos e o ucraniano",
    titleEn: "Articles vs Ukrainian",
    summary: "Як думати про артиклі, якщо в рідній мові їх немає: ідентифікованість, а не переклад слів the / a / «цей».",
    aliases: [
      "артикіль українська",
      "немає артиклів",
      "як ставити артиклі",
      "означеність",
    ],
    related: [
      "articles-definite",
      "articles-indefinite",
      "zero-article",
      "articles-proper-names",
      "articles-possessives",
      "generic-reference",
      "articles-regional",
      "gender-vs-ukrainian",
    ],
    intro: "В українській **немає граматичного артикля**. Це не дрібниця лексики, а відсутність обов'язкової категорії означеності / ідентифікованості на іменниковій групі. Речення «Чоловік відчинив двері» граматично повне. Португальською треба вибрати: `Um homem abriu a porta` (введення людини, двері ситуативно унікальні) чи `O homem abriu a porta` (чоловік уже в дискурсі).\n\nПоки ця категорія не стала автоматичною, дві симетричні помилки: (1) нуль скрізь, бо «по-українськи і так зрозуміло»; (2) `o` або `um` скрізь, бо «в португальській є артиклі». Обидві стратегії ігнорують **логіку вибору**.\n\nНе вчіть артиклі через англійську. Англійська теж має the/a, але дистрибуція інша: `I'm a doctor` vs `Sou médico`; `my book` vs PT-PT `o meu livro`; `Dogs are loyal` vs `Os cães são fiéis`. Англійська — третя система, не місток.",
    formulas: [
      {
        label: "Рішення, якого українська не вимагає",
        pattern: "Øукр + N  →  { o / a | um / uma | Øpt } + N",
        note: "Один український голий іменник розкладається на три португальські можливості.",
      },
    ],
    formation: "Португальський артикль — детермінатив. Він займає позицію в лівому краї іменникової групи й узгоджується з іменником: рід, число. Українські вказівні (`цей`, `той`) і неозначені (`якийсь`, `один`) — **близькі за смислом інструменти**, але вони не обов'язкові в кожній групі й мають власне вказівне / кількісне значення.\n\n`Цей` ≈ сильніше за типове `o` (демонстративність). `Один` у «сидить один чоловік» ≈ близьке до `um`, але українське `один` легко лишається числівником. Не ставте `este` щоразу, коли португальською стоїть `o`: перевантажите текст вказівністю, якої немає в оригіналі.",
    uses: [
      {
        title: "Питання, яке треба ставити собі",
        body:  "Не «чи є в українському реченні слово *the*?», а: чи слухач може ідентифікувати референт як унікальний / уже введений / єдиний у ситуації? Якщо так — типово означений. Якщо мовець уводить новий екземпляр класу — типово `um/uma`. Якщо конструкція лексикалізована з нулем (`ser`+професія, `ter fome`, `falar português`, `em Lisboa`) — нуль, навіть якщо «і так зрозуміло».",
        examples: [
          ex("Fecha a porta.", "Зачини двері. — двері в ситуації єдині / відомі."),
          ex("Abre uma porta qualquer.", "Відчини будь-які двері. — екземпляр не ідентифікований."),
          ex("Ele é médico.", "Він лікар. — роль, не введення людини з вулиці."),
        ],
      },
      {
        title: "Що українська робить замість артикля",
        body:  "Порядок слів (`На столі лежала книжка` vs `Книжка лежала на столі`), тема-рема, вказівні, інтонація, контекст, інколи вид дієслова в ширшому дискурсі. Португальська частина цього навантаження знімає артиклем, але не все: порядок слів і клітики живуть окремо. Артикль не замінює український називний/знахідний.",
        examples: [
          ex(
            "O livro está na mesa.",
            "Книжка на столі. / На столі — (та) книжка.",
            { note: "o livro уже ідентифікований; українською артикля немає, визначеність у контексті." },
          ),
          ex(
            "Há um livro na mesa.",
            "На столі (є) книжка. / На столі лежить книжка.",
            { note: "Введення: há + um. Українське «є книжка» часто саме так і читається." },
          ),
        ],
      },
      {
        title: "Фальшиві еквіваленти",
        body:  "`o` ≠ `цей`. `um` ≠ завжди `один`. Нуль ≠ «як в українській». `os` у `os ucranianos` ≠ «оті українці» — часто просто «українці як клас». Переклад має бути природним українським реченням, а граматичний коментар — окремо.",
        examples: [
          ex("Os cães precisam de exercício.", "Собакам потрібні вправи. — не «отим собакам»."),
          ex("O sol nasceu.", "Сонце зійшло. — не «це сонце»."),
          ex("Um dia destes ligo.", "Якось цими днями зателефоную. — не «один день»."),
        ],
      },
      {
        title: "Де українська інтуїція випадково збігається з PT-BR",
        body:  "Голе особове ім'я (`Марія прийшла` ≈ BR `Maria chegou`) і голий присвійний (`моя книжка` ≈ BR `meu livro`). Це збіг дистрибуції, не доказ, що «бразильська португальська без артиклів». `Fecha a porta` і `vivo no Brasil` однаково вимагають артикля в Бразилії.",
        examples: [
          ex("Maria chegou.", "Марія прийшла.", { variety: "BR" }),
          ex("A Maria chegou.", "Марія прийшла.", { variety: "PT", note: "Нейтрально; українською все одно без «ота»." }),
          ex("Minha chave está na mala.", "Мій ключ у валізі.", { variety: "BR" }),
          ex("A minha chave está na mala.", "Мій ключ у валізі.", { variety: "PT" }),
        ],
      },
    ],
    examples: [
      ex("Entrou um homem.", "Увійшов чоловік. / Увійшов якийсь чоловік."),
      ex("O homem sentou-se.", "Чоловік сів. (той самий)"),
      ex("A chave, por favor.", "Ключ, будь ласка. (той, що в ситуації)"),
      ex("Sou tradutora.", "Я перекладачка. — нуль після ser, хоч українською теж голо."),
      ex("Gosto de café.", "Люблю каву. — речовина; не do café, якщо немає конкретної кави."),
      ex("A Ucrânia fica a leste da Polónia.", "Україна лежить на схід від Польщі."),
      ex("Vivo em Portugal.", "Живу в Португалії. — топонім без артикля, не «пропуск помилково»."),
      ex("Vivo no Brasil.", "Живу в Бразилії. — топонім з артиклем; українською різниці не видно."),
    ],
    markers: [
      "ідентифікованість",
      "уведення vs анафора",
      "o ≠ цей",
      "um ≠ один",
      "Øpt ≠ Øукр",
    ],
    exceptions: "Є зони, де навіть після «правильного» питання про ідентифікованість відповідь дає **конструкція**, не логіка з нуля: професії після `ser`, `ter fome`, мови як уміння, `em casa`, лексикалізовані топоніми, PT-PT артикль перед ім'ям і присвійним. Тут треба вчити рамки, а не виводити з української семантики.\n\nЄ зони, де португальська ставить означений артикль, а українська не відчуває «означності»: унікальні природні об'єкти (`o sol`), частини дня в деяких рамкax (`à noite`), суперлатив (`o mais…`), субстантивація (`o importante é…`).",
    mistakes: [
      mistake(
        "Porta está fechada.",
        "A porta está fechada.",
        "Найчастотніша інтерференція: голий іменник у ситуації, де референт ідентифікований. Українське речення вже повне.",
      ),
      mistake(
        "Sou uma engenheira. (нейтральне «я інженерка»)",
        "Sou engenheira.",
        "Друга інтерференція після правила «ставте артикль»: um/uma перед професією за зразком I'm an engineer. Португальська тут має нуль.",
      ),
      mistake(
        "Este sol está quente.",
        "O sol está quente.",
        "Калька «це сонце» як спроба відтворити артикль через вказівний. o не дорівнює este.",
      ),
      mistake(
        "Gosto café.",
        "Gosto de café.",
        "Інша система (керування gostar de) накладається на артиклеву. Нуль тут після de, але прийменник обов'язковий. Не достатньо прибрати артикль і лишити українську валентність «любити + знахідний».",
      ),
      mistake(
        "O João — завжди «той Жуан» українською.",
        "Жуан (нейтральний переклад PT-PT).",
        "Перекладацька гіпертрофія. Артикль перед ім'ям у Португалії не дорівнює українському вказівному.",
      ),
    ],
    ukrainian: "Корисна ментальна таблиця: український голий іменник — це не значення, а **невиражена** означеність. Португальська змушує виразити її або свідомо вибрати рамку з нулем.\n\nПрактичний алгоритм для україномовного: (1) Чи це ідіома / рамка з відомим нулем? (2) Чи це власна назва і який різновид (PT-PT/PT-BR) я пишу? (3) Референт новий чи вже відомий / унікальний? (4) Чи це клас (генерика)? Не починайте з (3), забувши (1) і (2) — саме так з'являються `sou um médico` і `vivo em Brasil`.\n\nРід артикля — окрема пастка, пов'язана не з відсутністю артиклів, а з розбіжністю родів: `o mapa`, `o problema`, `a foto` можуть не збігатися з українським родом. Див. рід vs українська.",
    brPt: "Для україномовного PT-BR здається «легшим» у зоні імен і присвійних, бо дистрибуція випадково ближча. Не робіть з цього педагогічний висновок, що «починати треба з бразильської, бо без артиклів». Решта системи однаково нова. Вивчайте обидві дистрибуції як регіональні норми однієї категорії.\n\nPT-PT додає два обов'язкові шари, яких українська не підказує: `o João`, `o meu livro`. Їх треба просто прийняти як граматику різновиду, не шукати українського еквівалента.",
    regional: "Українці, що вчать португальську в Африці, зустрічають ще й контакт з мовами без артиклів (кімбунду, умбунду, макуа тощо). Усне опущення артикля там може підкріплювати українську інтерференцію. Писемний стандарт Анголи й Мозамбіку орієнтований на європейську модель — не копіюйте вільне усне опущення в офіційний текст.",
    tables: [
      {
        caption: "Один український іменник — три португальські вибори",
        headers: ["Українська", "Португальська", "Що закодовано"],
        rows: [
          ["Чоловік увійшов (новий)", "Entrou um homem", "уведення"],
          ["Чоловік увійшов (той самий)", "O homem entrou", "анафора / відомість"],
          ["Він лікар", "Ele é médico", "нуль: роль після ser"],
          ["Зачини двері", "Fecha a porta", "ситуативна унікальність"],
          ["Люблю каву", "Gosto de café", "речовина, нуль після de"],
          ["Кава смачна (ця)", "O café está bom", "ідентифікована порція / ця кава"],
          ["Марія прийшла", "A Maria chegou / Maria chegou", "PT-PT vs PT-BR"],
          ["Моя книжка", "O meu livro / Meu livro", "PT-PT vs PT-BR"],
        ],
      },
    ],
  },

  {
    id: "comparative-markers", slug: "comparative-markers", category: "comparisons",
    titleUk: "Порівняльні конструкції та їхні маркери",
    titlePt: "Construções comparativas e conectores",
    titleEn: "Comparative constructions and markers",
    summary: "Порівняння рівності, вищого й нижчого ступеня; синтаксичний статус como, quanto, que, do que та de.",
    aliases: ["порівняльні конструкції", "comparative constructions", "comparativo de igualdade", "mais do que", "tão como"],
    related: ["specialized-conjunctions", "coordination", "prepositions-overview", "preposition-meaning-contrasts"],
    status: "draft", depth: "high",
    intro: "Не кожен елемент, що стоїть між двома членами порівняння, є прийменником. Порівняльні конструкції мають корелят (mais, menos, tão, tanto) і маркер другого члена (que/do que, como/quanto, de); його синтаксичний статус залежить від конструкції та аналізу. Окремо існує прийменникова locução em comparação com. Порівняння ступеня (grammatical comparative) не тотожне стилістичній аналогії на зразок olhos como esmeraldas.",
    definition: "Порівняльна конструкція встановлює відношення рівності або нерівності між двома величинами, властивостями, діями чи множинами. Вона може містити еліптичну або повну підрядну частину; порівняльний маркер не слід класифікувати поза його конструкційним оточенням.",
    formulas: [
      { label: "Рівність із прикметником/прислівником", pattern: "tão + ADJ/ADV + como / quanto + segundo termo", note: "tão alto como/quanto o pai; tão depressa como/quanto o irmão." },
      { label: "Рівність із іменником/дієсловом", pattern: "tanto(a/os/as) + N / tanto + V + como / quanto", note: "tantos livros como/quantos; trabalha tanto como/quanto." },
      { label: "Вищий / нижчий ступінь", pattern: "mais / menos + ADJ/ADV + do que / que + segundo termo", note: "mais alto do que eu; menos caro que o outro." },
      { label: "Відносний суперлатив", pattern: "o/a mais / menos + ADJ + de + conjunto", note: "o mais alto da turma; a menos cara das opções." },
      { label: "Прийменникове порівняння", pattern: "em comparação com + NP; comparado com/a + NP", note: "Ці рамки вводять іменну групу; не ототожнюйте їх із підрядним do que." }
    ],
    uses: [
      { title: "Порівняння рівності: tão... como/quanto", body: "Для прикметників і прислівників tão передує ознаці, а como або quanto вводить другий член. Обидва маркери засвідчені в цій конструкції; у відповідних описах їх класифікують як порівняльні сполучники/конектори, а не як прийменник quanto a («щодо»).", examples: [
        ex("A Maria é tão alta como o pai.", "Марія така ж висока, як батько."),
        ex("O exercício foi tão difícil quanto o anterior.", "Вправа була такою ж складною, як попередня.")
      ] },
      { title: "Порівняння нерівності: mais/menos... do que/que", body: "Для вищого й нижчого ступеня mais/menos пов'язуються з другим членом через do que або que. У PT-PT описано обмеження розподілу: do que можливе ширше, тоді як que не вживається в тих самих умовах, коли друга частина містить фонетично виражене особове дієслово. Тому не оголошуйте ці форми вільно взаємозамінними в усіх типах речень.", examples: [
        ex("A Ana é mais alta do que o Rui.", "Ана вища за Руї."),
        ex("A Ana é mais alta do que eu sou.", "Ана вища за мене."),
        ex("Este caminho é menos longo que o outro.", "Цей шлях менш довгий, ніж інший.")
      ] },
      { title: "De у відносному суперлативі", body: "У конструкції o mais... de + група de вводить множину/набір, усередині якого визначається найвищий або найнижчий ступінь. Це прийменникове de, але воно не виконує ту саму функцію, що порівняльне do que у підрядній конструкції.", examples: [
        ex("É o edifício mais alto da cidade.", "Це найвища будівля міста."),
        ex("Foi a opção menos cara de todas.", "Це був найдешевший з усіх варіантів.")
      ] },
      { title: "Em comparação com: прийменникова рамка", body: "Em comparação com вводить іменну групу, з якою зіставляють предмет. Це справжня багатослівна прийменникова сполука. Не змішуйте її з порівняльним do que, яке може вводити клаузу або еліптичну клаузу.", examples: [
        ex("Em comparação com o ano passado, os preços subiram.", "Порівняно з минулим роком ціни зросли."),
        ex("O modelo é mais leve do que o anterior.", "Модель легша, ніж попередня.")
      ] },
      { title: "Como має кілька синтаксичних ролей", body: "У tão... como воно є порівняльним маркером; у trabalha como médico — вводить роль/функцію; у como chegou tarde, perdeu o comboio — може бути причинним сполучником. Визначайте клас за структурою, а не за самим словом.", examples: [
        ex("Ela trabalha como médica.", "Вона працює лікаркою."),
        ex("Ela é tão paciente como a irmã.", "Вона така ж терпляча, як сестра."),
        ex("Como estava cansado, foi dormir.", "Оскільки він був стомлений, то пішов спати.")
      ] },
      { title: "Порівняння ступеня і стилістична аналогія", body: "Граматичний ступінь порівнює значення властивості або кількості (mais alto do que; tão alto como). Риторична аналогія може зіставляти предмети без ступеневого корелята (olhos como esmeraldas). Не називайте будь-яке como автоматично маркером ступеня.", examples: [
        ex("O Rui é mais rápido do que a Ana.", "Руї швидший за Ану."),
        ex("Os olhos brilhavam como esmeraldas.", "Очі сяяли, мов смарагди.")
      ] }
    ],
    examples: [
      ex("O livro é mais interessante do que o filme.", "Книжка цікавіша за фільм."),
      ex("A sala é tão ampla quanto a outra.", "Зала така ж простора, як інша."),
      ex("Em comparação com ontem, hoje está mais frio.", "Порівняно з учора, сьогодні холодніше.")
    ],
    mistakes: [
      mistake("classificar todo como como preposição", "determinar a função de como na construção", "Como pode ser conector comparativo, elemento de função/qualidade ou conector causal, conforme a estrutura."),
      mistake("tratar que e do que como livremente intercambiáveis em todas as comparativas", "considerar o tipo de segundo termo e a presença de verbo finito", "A distribuição das formas varia conforme a estrutura da oração comparativa."),
      mistake("confundir em comparação com com do que", "distinguir a locução prepositiva do conector comparativo", "A primeira introduz um grupo nominal; o segundo pode introduzir uma oração comparativa."),
      mistake("chamar quanto a em relação a de comparativo quanto", "distinguir quanto conjunção de quanto a locução prepositiva", "O contexto sintático e a presença do a determinam a análise.")
    ],
    ukrainian: "Українські «ніж», «як», «порівняно з» можуть відповідати різним португальським структурам. Спочатку знайдіть корелят (mais, menos, tão, tanto), потім визначте, чи другий член — іменна група, еліптична або повна клауза, і лише тоді класифікуйте маркер.",
    brPt: "Основні моделі рівності та нерівності поширені в обох стандартах. Синтаксичні терміни й допустимість окремих еліптичних варіантів можуть відрізнятися між граматичними традиціями; приклади не є повною картою всіх розмовних варіантів.",
    regional: "Твердження про розподіл que/do que сформульовано обережно й стосується описаних канонічних порівняльних конструкцій PT-PT. Для конкретної редакційної норми перевіряйте граматику відповідного різновиду.",
    sources: [
      { label: "Portuguese Syntactic Annotation — Comparative clauses (Tycho Brahe/UNICAMP)", url: "https://www.tycho.iel.unicamp.br/manual/13-clauses/13-2-subordinate-clauses/13-2-9-comparative-clauses-cp-cmp.html", note: "Порівняльні конструкції аналізуються як клаузальні структури, а не просто прийменникові групи." },
      { label: "Pereira, Pinto & Pratas (2014) — Construções comparativas em português", url: "https://repositorio.ul.pt/entities/publication/faaa9986-aeea-4e07-b9c4-760a605c28b9", note: "Розподіл do que і que та аналіз еліпсису в порівняльних конструкціях PT-PT." },
      { label: "Ciberdúvidas — Tão... como = tão... quanto", url: "https://ciberduvidas.iscte-iul.pt/consultorio/perguntas/tao-como--tao-quanto/31742", note: "Рівність і взаємозамінність como/quanto у відповідній конструкції." },
      { label: "Ciberdúvidas — Comparação e grau comparativo", url: "https://ciberduvidas.iscte-iul.pt/consultorio/perguntas/comparacao-e-grau-comparativo/38064", note: "Розрізнення граматичного ступеня й риторичного порівняння." },
      { label: "Eckhard Bick — Portuguese Syntax, Comparatives", url: "https://www.linguateca.pt/Repositorio/Bick_Portuguese_Syntax3.pdf#page=89", note: "Таксономія рівності, нерівності, суперлатива та маркерів порівняння." }
    ]
  },
];
