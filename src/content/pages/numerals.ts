import type { GrammarPage } from "../types";
import { ex, mistake } from "../helpers";

export const pages: GrammarPage[] = [
  {
    id: "cardinals",
    slug: "cardinals",
    category: "numerals",
    titleUk: "Кількісні числівники",
    titlePt: "Cardinais",
    titleEn: "Cardinal numbers",
    summary:
      "um/uma, dois/duas, milhão: узгодження роду й різниця між mil milhões і bilhões.",
    aliases: ["числівники", "números", "milhão", "cardinais", "кількісні"],
    related: ["ordinals", "dates-time", "adjective-agreement", "gender-number-person"],
    intro:
      "Кількісні числівники (`numerais cardinais`) відповідають на «скільки?». Більшість незмінні (`três`, `quatro`, `vinte`), але найчастотніші **узгоджуються в роді**: `um` / `uma`, `dois` / `duas`. Це місце, де українці часто ставлять `dois` перед жіночим іменником.\n\n`Mil` незмінне: `dois mil`, `duas mil` (рід бере `duas`, не `mil`). Починаючи з `milhão`, числівник поводиться як **іменник**: `um milhão de pessoas`, `dois milhões de euros`. Перед ним — артикль або інший числівник, після — `de` + іменник.\n\nОкремо стоїть шкала великих чисел. **PT-PT** традиційно тримає довгу шкалу: `mil milhões` = 10⁹, `bilião` = 10¹². **PT-BR** у пресі й фінансах часто короткошкальний: `bilhão` = 10⁹. Не змішуйте ці системи в одному тексті.",
    formulas: [
      {
        label: "Узгодження 1 і 2",
        pattern: "um / uma + N    dois / duas + N",
        note: "Рід числівника = рід іменника: uma casa, duas casas, dois livros.",
      },
      {
        label: "Мільйон і вище",
        pattern: "Num + milhão(ões) + de + N",
        note: "um milhão de habitantes; dois milhões de euros. Не: um milhão habitantes.",
      },
    ],
    formation:
      "0–15 мають окремі слова (`zero`, `um`, `dois` … `quinze`). 16–19 — `dezasseis` (PT-PT) / `dezesseis` (PT-BR), `dezassete`/`dezessete`, `dezoito`, `dezanove`/`dezenove`. Десятки: `vinte`, `trinta`, `quarenta`… Зв'язок одиниці через `e`: `vinte e um`, `trinta e duas`.\n\nСотні: `cem` (рівно 100), `cento e…` (101+), `duzentos`/`duzentas`, `trezentos`/`trezentas` — рід узгоджується. `Mil` зазвичай уживається без `um`: `mil pessoas`. Форма `um mil` теж трапляється в певних контекстах, зокрема в бразильському юридичному й фінансовому письмі; це не варто зводити лише до розмовної мови.",
    uses: [
      {
        title: "Лічба й кількість",
        body: "Числівник стоїть перед іменником. Артикль з'являється, коли кількість означена: `os dois irmãos` «обоє братів / ті двоє братів». Без артикля — гола кількість: `dois irmãos`.",
      },
      {
        title: "Приблизна кількість",
        body: "`uns` / `umas` перед числівником дає «десь»: `umas vinte pessoas`. `cerca de`, `mais ou menos` — ті самі значення аналітично.",
      },
    ],
    examples: [
      ex("Um copo e uma chávena.", "Одна склянка й одна чашка."),
      ex("Dois irmãos e duas irmãs.", "Двоє братів і дві сестри."),
      ex("Cento e uma páginas.", "Сто одна сторінка. (`cento e uma`, не `cem e uma`)"),
      ex("Duzentos euros. / Duzentas pessoas.", "Двісті євро. / Двісті людей."),
      ex("Um milhão de habitantes.", "Мільйон мешканців."),
      ex("Dois milhões de euros.", "Два мільйони євро."),
      ex(
        "Mil milhões de pessoas.",
        "Мільярд людей (10⁹).",
        { variety: "PT", note: "У PT-PT 10⁹ — mil milhões; bilião зазвичай 10¹²." },
      ),
      ex(
        "Um bilhão de pessoas.",
        "Мільярд людей (10⁹, коротка шкала).",
        { variety: "BR", note: "У PT-BR bilhão часто = 10⁹. Уточнюйте шкалу в технічних текстах." },
      ),
    ],
    markers: ["um", "uma", "dois", "duas", "cem", "cento", "mil", "milhão", "mil milhões", "bilhão", "bilião"],
    exceptions:
      "`ambos` / `ambas` «обидва» узгоджується й часто бере артикль: `ambos os irmãos`. Після прийменника `entre` числівник звичайний. У часі `uma` обов'язкове: `é uma hora`, не `é um hora`. Телефонні номери й роки читають групами, не як «мільйони».",
    mistakes: [
      mistake(
        "dois casas, dois horas",
        "duas casas, duas horas",
        "`dois` — чоловічий, `duas` — жіночий. `casa` і `hora` жіночі.",
      ),
      mistake(
        "um milhão pessoas",
        "um milhão de pessoas",
        "Від `milhão` іменник іде з `de`. `Mil` навпаки: `mil pessoas` без `de`.",
      ),
      mistake(
        "cem e um livros",
        "cento e um livros",
        "`cem` уживається для 100 без наступної числової частини; перед подальшим числом — `cento e…`: `cento e um`, `cento e vinte`.",
      ),
    ],
    ukrainian:
      "Українське *два/дві/двоє* частково paralleлить `dois`/`duas`, але португальська не має окремої збірної форми на кшталт *двоє*. `dois irmãos` покриває і «два брати», і «двоє братів». Середнього роду немає: українське *одне вікно* буде `uma janela` або `um quarto`, залежно від роду іменника, не від «речовості».\n\nСлово *мільярд* — головна пастка. Український мільярд = 10⁹. У Португалії це `mil milhões` (а `bilião` часто 10¹²). У Бразилії `bilhão` у ЗМІ зазвичай 10⁹. Якщо сума важлива, пишіть цифру.",
    brPt:
      "Орфографія 16–19 і `cinquenta`/`cinqüenta` (після угоди — `cinquenta`): `dezasseis` (PT-PT) vs `dezesseis` (PT-BR), `dezanove` vs `dezenove`. Великі числа: PT-PT `mil milhões` / `bilião` (довга шкала в традиційній нормі); PT-BR `bilhão` / `trilhão` (коротка шкала в звичайному вжитку). `Um mil` частотніше в PT-BR; PT-PT віддає перевагу голому `mil`.",
    regional:
      "В африканських різновидах писемна норма ближча до PT-PT (`dezasseis`, `mil milhões`). У мовленні можуть з'являтися місцеві назви великих чисел — у формальному тексті тримайте європейську або явно бразильську шкалу.",
    tables: [
      {
        caption: "Форми, що змінюються",
        headers: ["Ч. р.", "Ж. р.", "Приклад"],
        rows: [
          ["um", "uma", "um livro / uma casa"],
          ["dois", "duas", "dois dias / duas noites"],
          ["duzentos", "duzentas", "duzentos euros / duzentas páginas"],
          ["trezentos", "trezentas", "так само до 900"],
          ["ambos", "ambas", "ambos os lados / ambas as mãos"],
        ],
      },
      {
        caption: "10⁹ і 10¹²",
        headers: ["Значення", "PT-PT (типово)", "PT-BR (типово)"],
        rows: [
          ["10⁶", "milhão", "milhão"],
          ["10⁹", "mil milhões", "bilhão (коротка шкала)"],
          ["10¹²", "bilião", "trilhão"],
        ],
        note: "У юридичних і фінансових текстах доцільно дублювати словами цифрою: `1 000 000 000`, якщо шкала може бути неоднозначною.",
        scroll: true,
      },
    ],
  },
  {
    id: "ordinals",
    slug: "ordinals",
    category: "numerals",
    titleUk: "Порядкові числівники",
    titlePt: "Ordinais",
    titleEn: "Ordinals",
    summary:
      "primeiro, segundo, décimo: порядкові узгоджуються в роді й числі, як прикметники.",
    aliases: ["порядкові", "primeiro", "décimo", "ordinais"],
    related: ["cardinals", "dates-time", "adjective-agreement"],
    intro:
      "Порядкові (`numerais ordinais`) відповідають на «котрий за чергою?». Вони поводяться як **прикметники**: `o primeiro dia`, `a primeira vez`, `os primeiros passos`, `as primeiras linhas`.\n\nУ датах порядковий числівник типовий для **першого** числа місяця: `no dia 1.º de maio` / `no primeiro de maio`. Для решти днів уживають кількісні: `no dia 2 de maio`. Форми можуть залежати від жанру й локальної практики.\n\nНа письмі скорочення: `1.º`, `1.ª`, `2.º`, `2.ª` (крапка + підкреслений º/ª в традиції; у Unicode часто `1.º`).",
    formulas: [
      {
        label: "Узгодження",
        pattern: "ART + ordinal (рід/число) + N",
        note: "a terceira casa; os décimos lugares.",
      },
    ],
    formation:
      "`primeiro`, `segundo`, `terceiro`, `quarto`, `quinto`, `sexto`, `sétimo`, `oitavo`, `nono`, `décimo`. Далі — складені: `décimo primeiro`, `vigésimo`, `trigésimo`, `centésimo`, `milésimo`.\n\nЖіночий рід: `-o` → `-a` (`primeiro` / `primeira`). Множина: `primeiros` / `primeiras`. У складених узгоджуються **обидві** частини або принаймні останній елемент за нормою: `a vigésima primeira página`.",
    examples: [
      ex("É a primeira vez.", "Це вперше."),
      ex("Mora no segundo andar.", "Живе на другому поверсі."),
      ex("Os primeiros capítulos são lentos.", "Перші розділи повільні."),
      ex("A vigésima primeira página.", "Двадцять перша сторінка."),
      ex("1.º de janeiro / primeiro de janeiro", "Перше січня."),
      ex("Dia 3 de janeiro", "Третє січня. (кількісний, не terceiro)"),
    ],
    markers: ["primeiro", "segundo", "terceiro", "décimo", "1.º", "1.ª"],
    exceptions:
      "У змаганнях і класифікаціях часто `o primeiro`, `a segunda`. Королі й папи: `D. João VI` читається `Dom João Sexto`. Поверхи: PT-PT `rés do chão` (перший = рівень вулиці), `primeiro andar` — поверх вище; PT-BR `térreo` / `primeiro andar` — перевірте місцеву нумерацію.",
    mistakes: [
      mistake(
        "no segundo de maio (про дату 2 травня)",
        "no dia 2 de maio / em 2 de maio",
        "Порядковий у даті — майже лише для 1-го числа місяця.",
      ),
      mistake(
        "o primeiro vez",
        "a primeira vez",
        "Порядковий узгоджується з іменником: `vez` жіночий.",
      ),
    ],
    ukrainian:
      "Українське *перше травня*, *друге травня* всі порядкові. У стандартній даті типовою є модель `primeiro` для 1-го числа, а для наступних дат — кількісні числівники. Це стосується усталеної практики дат, хоча окремі жанри й варіанти можуть мати інші формули.",
    brPt:
      "Форми спільні (`primeiro`, `décimo`). Відрізняється нумерація поверхів і деякі скорочення в офіційних бланках. У PT-BR у розмові дати часто `dois de maio`; у PT-PT те саме, з варіантом `dois de Maio` у старій капіталізації місяців (після угоди місяці зазвичай з малої).",
    tables: [
      {
        caption: "1–10",
        headers: ["Ч. р. одн.", "Ж. р. одн.", "Ч. р. мн.", "Ж. р. мн."],
        rows: [
          ["primeiro", "primeira", "primeiros", "primeiras"],
          ["segundo", "segunda", "segundos", "segundas"],
          ["terceiro", "terceira", "terceiros", "terceiras"],
          ["quarto", "quarta", "quartos", "quartas"],
          ["quinto", "quinta", "quintos", "quintas"],
          ["décimo", "décima", "décimos", "décimas"],
        ],
      },
    ],
  },
  {
    id: "dates-time",
    slug: "dates-time",
    category: "numerals",
    titleUk: "Дати й час",
    titlePt: "Datas e horas",
    titleEn: "Dates and time",
    summary:
      "São duas horas, no dia 3, em 2024: артиклі, прийменники й узгодження в годиннику та календарі.",
    aliases: ["час", "дата", "horas", "dias", "datas", "години"],
    related: ["cardinals", "ordinals", "prep-em", "prep-a", "articles-definite"],
    intro:
      "Години в португальській — іменник `hora` у потрібному числі, узгоджений з дієсловом: `É uma hora.` `São duas horas.` Це не калька українського *зараз дві години* з середнім родом.\n\nДати будуються з прийменником `em` (скорочено `no dia`, `em 2024`) і кількісним числівником, окрім першого дня місяця. Рік зазвичай без артикля: `em 2024`. День тижня з артиклем може позначати конкретний день/період: `no sábado`; без артикля можливе обставинне вживання. Регулярність має окремі моделі, зокрема `ao sábado` у PT-PT.\n\nPT-BR і PT-PT розходяться в дрібницях на кшталт `quinze para as três` vs `três menos quinze` і в `às 18h` як 6-годинний чи 24-годинний циферблат.",
    formulas: [
      {
        label: "Години",
        pattern: "é + uma hora     são + Num + horas",
        negative: "não é uma hora ainda",
        question: "Que horas são?",
        note: "Найтиповіше питання про поточний час — `Que horas são?`; форма `Que hora é?` теж засвідчена, зокрема в розмовному вжитку й у контекстах, де `hora` мислиться як одиничний момент.",
      },
      {
        label: "Дата",
        pattern: "em + (ART) + dia + Num + de + mês + de + ano",
        note: "no dia 3 de setembro de 2024; em setembro; em 2024.",
      },
    ],
    uses: [
      {
        title: "Которая година",
        body: "`Que horas são?` — `São três e quinze.` `É uma hora.` Хвилини: `e` додає, `menos` / `para as` віднімає. `em ponto` — рівно.",
        examples: [
          ex("São duas em ponto.", "Друга рівно."),
          ex("São três e dez.", "Третя десять / 3:10."),
        ],
      },
      {
        title: "О котрій (напрямок у часі)",
        body: "Прийменник `a` + артикль: `às duas`, `à uma`. Це crase / контракція `a + as` / `a + a`.",
        examples: [
          ex("O comboio chega às sete.", "Поїзд прибуває о сьомій.", { variety: "PT" }),
          ex("O trem chega às sete.", "Поїзд прибуває о сьомій.", { variety: "BR" }),
        ],
      },
    ],
    examples: [
      ex("Que horas são? — São quatro e meia.", "Котра година? — Пів на п'яту (4:30)."),
      ex("É uma e vinte.", "Перша двадцять."),
      ex("Chego às nove da manhã.", "Прийду о дев'ятій ранку."),
      ex("No dia 3 de setembro de 2024.", "3 вересня 2024 року."),
      ex("1.º de maio é feriado.", "Перше травня — вихідний."),
      ex("Em 2024 mudámos de casa.", "2024 року ми переїхали.", { variety: "PT" }),
      ex("São quinze para as três.", "За п'ятнадцять третя.", { variety: "BR" }),
      ex("São três menos um quarto.", "За чверть третя.", { variety: "PT" }),
    ],
    markers: ["Que horas são?", "é uma", "são duas", "às", "à uma", "em ponto", "no dia", "de manhã"],
    exceptions:
      "`Meio-dia` і `meia-noite` — однина: `É meio-dia.` `É meia-noite.` Ранок/вечір: `da manhã`, `da tarde`, `da noite`. PT-BR часто 12-годинний циферблат із цими маркерами; офіційний розклад — 24h (`às 18h`). `Às tantas` — «о такій-то годині / колись тоді», не літеральна година.",
    mistakes: [
      mistake(
        "É duas horas.",
        "São duas horas.",
        "Від двох годин типовою є множина: `São duas horas`. Однина вживається з `uma hora`, `meio-dia`, `meia-noite` та в інших конструкціях, де граматичний центр — однина.",
      ),
      mistake(
        "a duas horas (про «о другій»)",
        "às duas horas / às duas",
        "Потрібна контракція `a + as` → `às`. Це той самий механізм, що crase в `à uma`.",
      ),
      mistake(
        "no segundo de maio",
        "no dia 2 de maio",
        "Після першого числа місяця в датах зазвичай уживають кількісні числівники.",
      ),
    ],
    ukrainian:
      "Українське *зараз друга* / *о другій* розрізняє називний і знахідний/місцевий. Португальська розрізняє **назву години** (`são duas`) і **момент** (`às duas`). Калька *є дві години* як `é duas` ламає узгодження. *Пів на п'яту* = `quatro e meia`, не `cinco e meia` (це 5:30).",
    brPt:
      "Способи називати хвилини (`quinze para as três`, `três menos quinze`, `um quarto para as três`) варіюють за різновидом, регіоном і стилем; не варто приписувати кожну формулу лише BR або лише PT. `comboio` (PT) / `trem` (BR) — лексична, а не граматична відмінність. Обидва різновиди вживають `às 8h`.",
    regional:
      "В офіційному письмі в африканських різновидах можуть траплятися формати, близькі до європейської канцелярської практики; конкретні норми варто прив'язувати до країни та жанру. Усне позначення часу варіює між моделями `para as` і `menos`.",
    tables: [
      {
        caption: "Годинник",
        headers: ["Час", "Типова формула", "Українською"],
        rows: [
          ["1:00", "É uma hora.", "Перша."],
          ["2:00", "São duas horas.", "Друга."],
          ["2:15", "São duas e quinze. / duas e um quarto", "П'ятнадцята хвилина другої."],
          ["2:30", "São duas e meia.", "Пів на третю."],
          ["2:45", "São quinze para as três. / três menos um quarto", "За чверть третя."],
          ["12:00", "É meio-dia.", "Полудень."],
          ["00:00", "É meia-noite.", "Північ."],
        ],
        scroll: true,
      },
    ],
  },
,

  {
    id: "multiplicative-numerals", slug: "multiplicative-numerals", category: "numerals",
    titleUk: "Мультиплікативні числівники", titlePt: "Numerais multiplicativos", titleEn: "Multiplicative numerals",
    summary: "dobro, triplo, quádruplo та конструкції з vezes для кратності.",
    aliases: ["мультиплікативні числівники", "dobro", "triplo", "multiplicativos"],
    related: ["cardinals", "fractional-numerals", "numerals-as-noun-phrases"], depth: "high", status: "draft",
    intro: "Мультиплікативні числівники показують, у скільки разів величина або кількість більша. Португальська має спеціальні форми dobro, duplo, triplo, quádruplo та продуктивну конструкцію vezes. O dobro do preço означає «подвійна ціна», а duas vezes por semana — «двічі на тиждень». Для точного порівняння називайте базову величину, бо конструкції з mais можуть бути неоднозначними.",
    formulas: [
      { label: "Іменна кратність", pattern: "ART + dobro/triplo + de + N", note: "o dobro do salário; o triplo da quantidade." },
      { label: "Кратність через vezes", pattern: "Num + vez/vezes + (mais/menos)", note: "duas vezes por semana; três vezes o valor." },
    ],
    examples: [
      ex("O dobro de oito é dezasseis.", "Подвоєне вісім — шістнадцять.", { variety: "PT" }),
      ex("Este modelo custa o dobro do outro.", "Ця модель коштує вдвічі дорожче за іншу."),
      ex("Faço exercício três vezes por semana.", "Я тренуюся тричі на тиждень."),
      ex("A capacidade é o triplo da anterior.", "Місткість утричі більша за попередню."),
    ],
    markers: ["dobro", "duplo", "triplo", "tríplice", "quádruplo", "vez", "vezes"],
    mistakes: [
      mistake("o dobro que o preço", "o dobro do preço", "Типова іменна модель — dobro de + означена група."),
      mistake("duas vez por semana", "duas vezes por semana", "vez узгоджується в числі: uma vez, duas vezes."),
    ],
    ukrainian: "Українські подвійний, потрійний, удвічі, тричі розподіляються між прикметниковими/іменниковими формами та прислівниковими конструкціями. Португальське dobro — іменник чоловічого роду, а duas vezes — група з іменником жіночого роду.",
    tables: [{ caption: "Основні моделі", headers: ["Значення", "Португальська", "Приклад"], rows: [["удвічі", "dobro / duplo", "o dobro do custo"], ["утричі", "triplo / tríplice", "o triplo da dose"], ["двічі", "duas vezes", "duas vezes por mês"]] }],
  },
  {
    id: "fractional-numerals", slug: "fractional-numerals", category: "numerals",
    titleUk: "Дробові числівники", titlePt: "Numerais fracionários", titleEn: "Fractional numerals",
    summary: "meio, metade, um terço, dois quartos: частини цілого та узгодження.",
    aliases: ["дробові числівники", "frações", "meio", "metade", "terço"],
    related: ["cardinals", "multiplicative-numerals", "decimals-and-percentages", "measurements-units"], depth: "high", status: "draft",
    intro: "Дробові числівники називають частину цілого. Найуживаніші моделі — meio/meia, metade та числівник із назвою знаменника: um terço, dois terços, um quarto. Meio узгоджується з іменником, коли означає половину як означення: meio litro, meia hora. Metade — іменник жіночого роду й часто керує de: metade do bolo.",
    formulas: [
      { label: "Половина перед іменником", pattern: "meio (m.) / meia (f.) + N", note: "meio litro; meia hora." },
      { label: "Половина як іменник", pattern: "a metade de + ART/N", note: "a metade do percurso; metade das pessoas." },
      { label: "Інші дроби", pattern: "cardinal + denominator", note: "um terço; dois terços; três quartos." },
    ],
    examples: [
      ex("Bebi meio litro de água.", "Я випив пів літра води."),
      ex("A reunião durou meia hora.", "Зустріч тривала пів години."),
      ex("Comi metade do bolo.", "Я з’їв половину пирога."),
      ex("Dois terços dos alunos chegaram.", "Дві третини учнів прийшли."),
      ex("A receita leva três quartos de chávena de açúcar.", "Для рецепта потрібно три чверті чашки цукру."),
    ],
    markers: ["meio", "meia", "metade", "terço", "quarto", "quinto", "décimo"],
    mistakes: [
      mistake("meio hora", "meia hora", "hora — жіночого роду, тому meia."),
      mistake("metade bolo", "metade do bolo", "Для конкретного цілого вживайте de з відповідним артиклем."),
      mistake("dois terço", "dois terços", "Назва знаменника має множину після числівника більше одного."),
    ],
    ukrainian: "Українські пів години, половина пирога, дві третини мають прямі відповідники. Стежте за родом meio/meia та множиною знаменника: dois terços, três quartos.",
    tables: [{ caption: "Поширені дроби", headers: ["Дріб", "Португальська", "Приклад"], rows: [["1/2", "meio / metade", "meia hora; metade do livro"], ["1/3", "um terço", "um terço da turma"], ["2/3", "dois terços", "dois terços do total"], ["1/4", "um quarto", "um quarto de hora"], ["3/4", "três quartos", "três quartos da população"]] }],
  },
  {
    id: "collective-numerals", slug: "collective-numerals", category: "numerals",
    titleUk: "Збірні числівникові назви", titlePt: "Numerais e nomes coletivos", titleEn: "Collective numerals",
    summary: "dúzia, dezena, centena, milhar, par: групи та кількості як іменники.",
    aliases: ["збірні числівники", "числівникові іменники", "dúzia", "centena", "milhar"],
    related: ["cardinals", "quantifiers-overview", "numerals-as-noun-phrases"], depth: "high", status: "draft",
    intro: "Португальська часто називає групи іменниками кількості: dúzia (дюжина), dezena (десяток), centena (сотня), milhar (тисяча), par (пара). Вони мають рід і число як іменники, а конкретні предмети зазвичай вводяться через de: uma dúzia de ovos, centenas de pessoas. У множині dezenas, centenas, milhares часто мають приблизне, а не точне значення.",
    formulas: [
      { label: "Одна група", pattern: "ART + collective noun + de + N(pl.)", note: "uma dúzia de ovos; um par de sapatos." },
      { label: "Кілька груп", pattern: "Num + collective noun(pl.) + de + N(pl.)", note: "duas dezenas de livros; centenas de pessoas." },
    ],
    examples: [
      ex("Comprei uma dúzia de ovos.", "Я купив дюжину яєць."),
      ex("Havia dezenas de pessoas à espera.", "Десятки людей чекали."),
      ex("Um par de sapatos está à porta.", "Пара взуття стоїть біля дверей."),
      ex("Foram publicados milhares de livros.", "Було опубліковано тисячі книжок."),
    ],
    markers: ["par", "dúzia", "dezena", "centena", "milhar", "milhares"],
    mistakes: [
      mistake("uma dúzia ovos", "uma dúzia de ovos", "Після назви групи типова конструкція de + іменник."),
      mistake("duas dúzia de ovos", "duas dúzias de ovos", "Назва групи узгоджується в числі."),
    ],
    ukrainian: "Українські дюжина, десяток, сотня, тисяча, пара теж є іменниками кількості. Португальська модель N coletivo + de + plural особливо важлива: uma centena de pessoas, milhares de pessoas.",
    tables: [{ caption: "Назви груп", headers: ["Форма", "Значення", "Приклад"], rows: [["um par", "пара", "um par de meias"], ["uma dúzia", "12", "uma dúzia de ovos"], ["uma dezena", "10 / приблизно десяток", "uma dezena de livros"], ["uma centena", "100 / приблизно сотня", "uma centena de participantes"], ["um milhar / milhares", "1000 / тисячі", "milhares de pessoas"]] }],
  },
  {
    id: "decimals-and-percentages", slug: "decimals-and-percentages", category: "numerals",
    titleUk: "Десяткові дроби й відсотки", titlePt: "Números decimais e percentagens", titleEn: "Decimals and percentages",
    summary: "vírgula, por cento, формат чисел і узгодження відсоткових конструкцій.",
    aliases: ["десяткові числа", "відсотки", "percentagens", "por cento", "decimais"],
    related: ["cardinals", "fractional-numerals", "money-amounts", "measurements-units"], depth: "high", status: "draft",
    intro: "У португальському письмі десяткову частину стандартно відокремлює кома: 2,5; читають vírgula: dois vírgula cinco. Відсоток називають конструкцією por cento, а знак % ставлять після числа: 25%. Не змішуйте десятковий роздільник і роздільник розрядів; у міжнародних і технічних документах дотримуйтеся стилю установи.",
    formulas: [
      { label: "Десятковий дріб", pattern: "integer + vírgula + decimal digits", note: "2,5 = dois vírgula cinco; 0,75 = zero vírgula setenta e cinco." },
      { label: "Відсоток", pattern: "Num + por cento / Num%", note: "vinte por cento; 20%." },
    ],
    examples: [
      ex("A temperatura é de 2,5 graus.", "Температура становить 2,5 градуса."),
      ex("O desconto é de 15 por cento.", "Знижка становить 15 відсотків."),
      ex("A taxa subiu 0,8%.", "Показник зріс на 0,8%."),
      ex("Cerca de 30% dos inquiridos responderam.", "Близько 30% опитаних відповіли.", { variety: "PT" }),
      ex("Apenas 1% dos participantes respondeu.", "Лише 1% учасників відповів.", { note: "За числівника 1 присудок зазвичай в однині; за більших часток часто узгоджується з назвою множини після de." }),
    ],
    markers: ["vírgula", "por cento", "%", "percentagem", "porcentagem", "percentual"],
    mistakes: [
      mistake("2.5 (у звичайному португальському тексті)", "2,5", "Десятковий роздільник у португальському письмі — кома."),
      mistake("vinte porcento", "vinte por cento", "У словесному записі це дві окремі частини."),
    ],
    ukrainian: "Українська також використовує десяткову кому, тому пряме перенесення допомагає. Назву роздільника вимовляють vírgula. Українське «відсотків опитаних відповіли» відповідає por cento dos inquiridos responderam.",
    brPt: "У PT-PT поширена назва percentagem, у PT-BR — porcentagem; прикметник percentual. Це лексична різниця, а не різниця в математичній конструкції.",
    tables: [{ caption: "Запис і читання", headers: ["Запис", "Читання", "Значення"], rows: [["0,5", "zero vírgula cinco", "п’ять десятих"], ["1,25", "um vírgula vinte e cinco", "одна ціла двадцять п’ять сотих"], ["10%", "dez por cento", "десять відсотків"], ["0,75%", "zero vírgula setenta e cinco por cento", "0,75 відсотка"]] }],
  },
  {
    id: "durations", slug: "durations", category: "numerals",
    titleUk: "Тривалість і часові проміжки", titlePt: "Duração e intervalos de tempo", titleEn: "Durations and elapsed time",
    summary: "durante, por, há, faz, levar, demorar: як вимірювати тривалість.",
    aliases: ["тривалість", "часові проміжки", "duração", "durante", "há", "faz"],
    related: ["dates-time", "duration-adverbs", "tense-aspect", "cardinals"], depth: "high", status: "draft",
    intro: "Годинник відповідає на питання «котра година?», а тривалість — «скільки часу триває/тривала дія?». Durante + період позначає проміжок; há або faz — час від певної точки до тепер; demorar/levar + період — скільки часу займає дія. Не перекладайте всі українські «протягом», «уже» й «тому» одним прийменником.",
    formulas: [
      { label: "Тривалість події", pattern: "durante + Num + unidade", note: "durante duas horas; durante três dias." },
      { label: "Від минулого до тепер", pattern: "há/faz + Num + unidade", note: "Moro aqui há dois anos. / Faz dois anos que moro aqui." },
      { label: "Час на виконання", pattern: "demorar/levar + Num + unidade + a/para + infinitive", note: "Levei uma hora a chegar (PT); Demorei uma hora para chegar (часто BR)." },
    ],
    examples: [
      ex("Esperei durante meia hora.", "Я чекав пів години."),
      ex("Moro aqui há cinco anos.", "Я живу тут уже п’ять років."),
      ex("Faz dois meses que não chove.", "Уже два місяці не було дощу.", { variety: "BR" }),
      ex("A viagem demora três horas.", "Подорож триває три години."),
      ex("Levei vinte minutos a preparar o jantar.", "Мені знадобилося двадцять хвилин, щоб приготувати вечерю.", { variety: "PT" }),
    ],
    markers: ["durante", "por", "há", "faz", "demorar", "levar", "durar"],
    mistakes: [
      mistake("Moro aqui desde cinco anos.", "Moro aqui há cinco anos.", "há + тривалість означає, скільки часу минуло/триває стан; desde вводить початкову точку."),
      mistake("A viagem dura por três horas (як нейтральна базова модель)", "A viagem dura três horas.", "З durar/demorar тривалість часто подається без por; durante окреслює проміжок."),
    ],
    ukrainian: "Há cinco anos може означати «п’ять років тому» з подією в минулому (Vim há cinco anos) або «вже п’ять років» зі станом, що триває (Moro aqui há cinco anos). Час дієслова й контекст знімають неоднозначність.",
    brPt: "Levar + період + a + infinitivo особливо характерне для PT-PT; у PT-BR дуже звична модель demorar + період + para + infinitivo. Обидва різновиди використовують há та faz у часових конструкціях.",
    tables: [{ caption: "Часові моделі", headers: ["Модель", "Функція", "Приклад"], rows: [["durante + період", "протягом", "durante duas horas"], ["há + період", "від минулого до тепер / тому", "há dois anos"], ["desde + точка", "від конкретного моменту", "desde 2020"], ["demorar/durar + період", "тривалість", "demora meia hora"], ["levar + період", "витрачений час", "levei dez minutos"]] }],
  },
  {
    id: "money-amounts", slug: "money-amounts", category: "numerals",
    titleUk: "Грошові суми й валюти", titlePt: "Quantias e valores monetários", titleEn: "Money amounts and currencies",
    summary: "Суми, валюти, десяткові частини та написання грошових значень.",
    aliases: ["грошові суми", "валюта", "quantias", "euros", "reais"],
    related: ["cardinals", "decimals-and-percentages", "measurements-units"], depth: "high", status: "draft",
    intro: "Грошова сума будується як числівник + назва валюти: vinte euros, cem reais. Дробову частину можна назвати десятковим записом або через cêntimos/centavos: 12,50 € — doze euros e cinquenta cêntimos; R$ 12,50 — doze reais e cinquenta centavos. Валютний знак і його позиція залежать від валюти та редакційного стандарту.",
    formulas: [
      { label: "Сума + валюта", pattern: "Num + currency noun", note: "vinte euros; cinquenta reais; cem dólares." },
      { label: "Євро й центи", pattern: "Num euros + e + Num cêntimos", note: "doze euros e cinquenta cêntimos." },
      { label: "Реали й сентаво", pattern: "Num reais + e + Num centavos", note: "doze reais e cinquenta centavos." },
    ],
    examples: [
      ex("O bilhete custa 3,50 euros.", "Квиток коштує 3,50 євро.", { variety: "PT" }),
      ex("Paguei R$ 12,50.", "Я заплатив 12,50 реала.", { variety: "BR" }),
      ex("São vinte euros e dez cêntimos.", "Це двадцять євро і десять центів.", { variety: "PT" }),
      ex("O produto custa cem reais.", "Товар коштує сто реалів.", { variety: "BR" }),
    ],
    markers: ["euro", "cêntimo", "real", "centavo", "dólar", "R$", "€"],
    mistakes: [
      mistake("12.50 € (у звичайному португальському записі)", "12,50 €", "Десятковий роздільник у португальському числовому записі — кома."),
      mistake("doze euros cinquenta cêntimos", "doze euros e cinquenta cêntimos", "У словесному записі частини суми зазвичай з’єднуються e."),
    ],
    ukrainian: "Українське «12 гривень 50 копійок» структурно близьке до doze euros e cinquenta cêntimos. PT використовує cêntimo, BR — centavo; не переносіть назви підрозділів валюти між різновидами без перевірки.",
    brPt: "PT: euro(s), cêntimo(s), символ зазвичай після суми (12,50 €). BR: real/reais, centavo(s), символ R$ перед сумою (R$ 12,50). У міжнародному документі дотримуйтеся стандарту організації та однозначно називайте валюту.",
    tables: [{ caption: "Грошові суми", headers: ["Запис", "Читання", "Різновид"], rows: [["12,50 €", "doze euros e cinquenta cêntimos", "PT"], ["R$ 12,50", "doze reais e cinquenta centavos", "BR"], ["US$ 100", "cem dólares", "міжнародний контекст"]] }],
  },
  {
    id: "measurements-units", slug: "measurements-units", category: "numerals",
    titleUk: "Вимірювання та одиниці", titlePt: "Medidas e unidades", titleEn: "Measurements and units",
    summary: "Числівник + одиниця, назви величин, скорочення та конструкції з de.",
    aliases: ["одиниці виміру", "вимірювання", "medidas", "unidades"],
    related: ["cardinals", "fractional-numerals", "decimals-and-percentages", "money-amounts"], depth: "high", status: "draft",
    intro: "Вимірювання найчастіше оформлюється як числівник + назва одиниці: dois metros, três quilómetros, cinco litros. Назва одиниці зазвичай має множину після числівника більше одного. Коли одиниця задає параметр предмета, вживається de: uma garrafa de dois litros, um percurso de cinco quilómetros. Символи одиниць незмінні й відділяються пробілом від числа.",
    formulas: [
      { label: "Кількість + одиниця", pattern: "Num + unit(pl.)", note: "dois metros; três litros; 20 quilómetros." },
      { label: "Предмет із параметром", pattern: "N + de + Num + unit", note: "uma garrafa de dois litros." },
      { label: "Символ одиниці", pattern: "number + space + unit symbol", note: "5 km; 2 kg; 20 °C. Символ не отримує множини." },
    ],
    examples: [
      ex("A mesa tem dois metros de comprimento.", "Стіл має два метри завдовжки."),
      ex("Comprei três litros de leite.", "Я купив три літри молока."),
      ex("A aldeia fica a 12 km daqui.", "Село розташоване за 12 км звідси."),
      ex("A temperatura chegou aos 30 °C.", "Температура сягнула 30 °C."),
      ex("É uma garrafa de 1,5 litro.", "Це пляшка об’ємом 1,5 літра."),
    ],
    markers: ["metro", "quilómetro", "quilômetro", "litro", "quilo", "grama", "grau", "km", "kg", "°C"],
    mistakes: [
      mistake("dois metro", "dois metros", "Назва одиниці зазвичай має множину після числівника більше одного."),
      mistake("5kms", "5 km", "Символ одиниці незмінний: без s і з пробілом після числа."),
      mistake("uma garrafa dois litros", "uma garrafa de dois litros", "Для параметра предмета використовуйте зв’язку de."),
    ],
    ukrainian: "Українська теж використовує конструкцію «число + одиниця», але відмінкова форма після числівника відрізняється. У португальській орієнтуйтеся на узгодження числа: um metro, dois metros, três horas.",
    tables: [{ caption: "Поширені одиниці", headers: ["Величина", "Одиниця", "Приклад"], rows: [["довжина", "metro (m), quilómetro (km)", "dois metros; 5 km"], ["маса", "grama (g), quilograma (kg)", "500 gramas; 2 kg"], ["об’єм", "litro (l)", "três litros"], ["температура", "grau Celsius (°C)", "20 °C"], ["час", "segundo, minuto, hora", "trinta minutos"]] }],
  },
  {
    id: "ranges-intervals", slug: "ranges-intervals", category: "numerals",
    titleUk: "Числові діапазони та інтервали", titlePt: "Intervalos numéricos", titleEn: "Numerical ranges and intervals",
    summary: "de… a…, entre… e…, межі діапазонів у числах, датах і часі.",
    aliases: ["діапазони", "інтервали", "de a", "entre e", "intervalos"],
    related: ["cardinals", "dates-time", "durations", "prepositions-overview"], depth: "high", status: "draft",
    intro: "Діапазон має дві межі й спосіб їх поєднання. Найтиповіші моделі — de X a Y та entre X e Y. Не змішуйте їх: після entre потрібне e, а не a. У часових межах прийменники можуть скорочуватися з артиклями: das nove às cinco. Чи включені кінцеві межі, визначає контекст або спеціальна домовленість, а не сама конструкція автоматично.",
    formulas: [
      { label: "Від… до…", pattern: "de + X + a + Y", note: "de segunda a sexta; de 10 a 20 euros." },
      { label: "Між… і…", pattern: "entre + X + e + Y", note: "entre 10 e 20 pessoas; entre março e junho." },
      { label: "Години з артиклями", pattern: "das + hora + às + hora", note: "das nove às cinco." },
    ],
    examples: [
      ex("O preço varia de 10 a 20 euros.", "Ціна коливається від 10 до 20 євро."),
      ex("Entre 10 e 20 pessoas participaram.", "Взяли участь від 10 до 20 людей."),
      ex("Trabalho das nove às cinco.", "Я працюю з дев’ятої до п’ятої."),
      ex("A loja está aberta de segunda a sábado.", "Магазин відчинений з понеділка до суботи."),
      ex("O prazo é de 3 a 5 dias úteis.", "Строк становить від 3 до 5 робочих днів."),
    ],
    markers: ["de… a…", "entre… e…", "das… às…", "até", "intervalo", "varia"],
    mistakes: [
      mistake("entre 10 a 20 euros", "entre 10 e 20 euros", "Пара entre вимагає e; модель із a — de 10 a 20."),
      mistake("de segunda e sexta", "de segunda a sexta", "У парній конструкції de… a… використовуйте a."),
    ],
    ukrainian: "Українські «від… до…» і «між… і…» відповідають двом різним португальським схемам. Запам’ятайте парність: de… a…, але entre… e…",
    tables: [{ caption: "Пари прийменників", headers: ["Модель", "Правильно", "Не змішувати"], rows: [["від — до", "de 5 a 10", "de 5 e 10"], ["між — і", "entre 5 e 10", "entre 5 a 10"], ["часовий проміжок", "das 9h às 17h", "das 9h a 17h"]] }],
  },
  {
    id: "numerals-as-noun-phrases", slug: "numerals-as-noun-phrases", category: "numerals",
    titleUk: "Числівники як іменникові групи", titlePt: "Numerais com valor nominal", titleEn: "Numerals as noun phrases",
    summary: "os três, dois chegaram, o primeiro: числівник без названого іменника.",
    aliases: ["числівники як іменники", "substantivação dos numerais", "os três", "o primeiro"],
    related: ["cardinals", "ordinals", "quantifiers-overview", "pronouns-overview"], depth: "high", status: "draft",
    intro: "Числівник може сам утворювати іменникову групу, коли названий предмет або людина зрозумілі з контексту. У Dois chegaram кількісний числівник є підметом; у Os três chegaram артикль робить групу означеною; у O primeiro chegou порядковий числівник заміщує назву учасника або предмета. Числівник зберігає числове значення та залежить від контексту.",
    formulas: [
      { label: "Неозначена група", pattern: "Num + predicate", note: "Dois chegaram; Três faltaram." },
      { label: "Означена група", pattern: "ART + numeral", note: "Os três chegaram; A primeira já saiu." },
      { label: "Частина множини", pattern: "Num + de + ART + plural", note: "dois dos alunos; três das propostas." },
    ],
    examples: [
      ex("Dois chegaram antes da reunião.", "Двоє прийшли до початку зустрічі."),
      ex("Os três foram aprovados.", "Усі троє склали іспит."),
      ex("A primeira já foi enviada; a segunda ainda não.", "Першу вже надіслали, другу — ще ні."),
      ex("Dois dos candidatos desistiram.", "Двоє кандидатів відмовилися."),
      ex("Entre os cinco, escolhemos o terceiro.", "З-поміж п’ятьох ми обрали третього."),
    ],
    markers: ["os dois", "as três", "o primeiro", "a segunda", "dois dos", "três das"],
    mistakes: [
      mistake("dois de alunos chegaram", "dois alunos chegaram / dois dos alunos chegaram", "Без артикля числівник безпосередньо модифікує іменник; із dos виділяємо частину відомої множини."),
      mistake("a primeiro chegou", "a primeira chegou", "Порядковий числівник зберігає узгодження роду й числа навіть без названого іменника."),
    ],
    ukrainian: "Українська теж допускає «двоє прийшли», «перший уже відповів». Португальський артикль важливий: os três зазвичай відсилає до конкретної відомої групи, тоді як três може вводити невизначену кількість.",
    tables: [{ caption: "З іменником і без нього", headers: ["З іменником", "Без іменника", "Функція"], rows: [["dois alunos", "dois chegaram", "кількісний підмет"], ["os três alunos", "os três chegaram", "означена група"], ["a primeira proposta", "a primeira foi aceite", "порядковий заміщує назву"], ["três dos alunos", "três deles", "частина відомої множини"]] }],
  },
];
