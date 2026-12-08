import type { GrammarPage } from "../types";
import { ex, mistake } from "../helpers";

export const pages: GrammarPage[] = [
  {
    id: "word-order",
    slug: "word-order",
    category: "syntax",
    titleUk: "Порядок слів",
    titlePt: "Ordem das palavras",
    titleEn: "Word order",
    summary: "SVO, пропуск підмета, клітики, топік.",
    aliases: ["порядок слів", "SVO"],
    related: ["subject-placement", "topicalization", "clitic-placement", "clefts", "questions-yesno"],
    intro:
      "Базовий порядок португальського розповідного речення — **S + V + (додаток)**. Це зручна точка відліку, а не залізне правило.\n\nПортугальська — мова з пропуском підмета: особа часто вже закодована в дієслові, тому `Cheguei.` цілком нормальне речення. Явний займенник з'являється для контрасту, зміни референта або емфази.\n\nКлитики, заперечення, питальні слова й топік змінюють поверхневий порядок. PT-BR і PT-PT тут розходяться сильніше, ніж у «звичайному» SVO.",
    formulas: [
      {
        label: "Нейтральне розповідне",
        pattern: "S + V + дод.",
        negative: "S + NEG + V + дод.",
        question: "V + S ?  /  S + V ?",
        note: "Питальна інверсія частотніша в PT-PT; у розмовному PT-BR частіше той самий порядок, що й у розповіді, плюс інтонація.",
      },
    ],
    uses: [
      {
        title: "Нейтральний SVO",
        body: "Нова інформація тяжіє праворуч. Підмет, якщо він відомий і неконтрастивний, часто опускається.",
        examples: [
          { pt: "A Maria comprou o livro.", uk: "Марія купила книжку." },
          { pt: "Comprou o livro.", uk: "Купила книжку. (підмет зрозумілий з контексту)" },
        ],
      },
      {
        title: "Клитики ламають «вільний» порядок додатка",
        body: "Ненаголошений займенник не стоїть там, де стоїть повна іменникова група. Його місце — próclise / ênclise / mesóclise, а не «після дієслова, бо це додаток».",
        examples: [
          { pt: "A Maria comprou-o.", uk: "Марія купила її/його.", variety: "PT" },
          { pt: "A Maria o comprou.", uk: "Марія купила її/його.", variety: "BR", note: "У розмовному PT-BR прокліза майже за замовчуванням." },
        ],
      },
    ],
    examples: [
      { pt: "Ontem o João chegou tarde.", uk: "Учора Жуан прийшов пізно." },
      { pt: "Chegou tarde o João.", uk: "Пізно прийшов Жуан.", note: "Можлива інверсія, особливо з дієсловами появи / руху." },
      { pt: "Isso eu não sei.", uk: "Ось цього я не знаю.", note: "Топік ліворуч, далі нейтральне речення." },
      { pt: "Não o vi.", uk: "Я його не бачив/бачила.", variety: "PT" },
    ],
    mistakes: [
      {
        wrong: "Eu o livro comprei.",
        right: "Eu comprei o livro. / Comprei o livro.",
        why: "Українська допускає вільніший порядок з відмінками. У нейтральному порядку португальська типово ставить прямий додаток після дієслова; інші порядки можливі через інформаційну структуру, фокус і тип конструкції.",
      },
      {
        wrong: "Comprou-o a Maria. (як єдиний нейтральний варіант)",
        right: "A Maria comprou-o. / A Maria o comprou.",
        why: "Повна іменникова група-підмет на кінці — стилістична інверсія, не базовий порядок.",
      },
    ],
    ukrainian:
      "В українській відмінки дозволяють рухати додаток майже вільно. У португальській цю роботу частково виконують інтонація, клітики й конструкції на кшталт `é que`. Калька «спочатку все важливе, потім дієслово» дає неграматичні речення.",
    brPt:
      "PT-PT частіше зберігає енклізу в головному стверджувальному реченні й інверсію в питанні. Розмовний PT-BR тримається ближче до SVO + прокліза + питальна інтонація без інверсії.",

  },
  {
    id: "subject-placement",
    slug: "subject-placement",
    category: "syntax",
    titleUk: "Позиція підмета",
    titlePt: "Posição do sujeito",
    titleEn: "Subject placement",
    summary: "Інверсія з unaccusatives, цитати, емфаза.",
    aliases: ["інверсія підмета"],
    related: ["word-order", "inversion", "null-subject", "existential", "clefts"],
    intro:
      "Підмет часто стоїть перед дієсловом у нейтральній розповіді. Після дієслова він також можливий у конструкціях із дієсловами появи та руху, у цитатах і за певної інформаційної структури; це не одна універсальна схема інверсії.\n\nПропуск підмета — не «інверсія», а нульовий підмет. Це різні явища.",
    formulas: [{ pattern: "V + S", note: "Інверсія, не базовий порядок." }],
    examples: [
      { pt: "Chegou o comboio / o trem.", uk: "Прибув потяг." },
      { pt: "Existem várias hipóteses.", uk: "Існує кілька гіпотез." },
      { pt: "— Chego já — disse ela.", uk: "— Я зараз буду, — сказала вона." },
      { pt: "Fui eu que abri a porta.", uk: "Це я відчинив/відчинила двері." },
    ],
    mistakes: [
      {
        wrong: "Haviam muitas pessoas.",
        right: "Havia muitas pessoas.",
        why: "Екзистенційне `haver` у конструкціях типу `há problemas` вживається безособово; іменна група після нього не є звичайним підметом, з яким `haver` узгоджується.",
      },
    ],
    ukrainian: "Українське «прийшов потяг» калькується добре. Пастка — вважати `há/havia` звичайним дієсловом із підметом.",

  },
  {
    id: "topicalization",
    slug: "topicalization",
    category: "syntax",
    titleUk: "Топікалізація",
    titlePt: "Topicalização",
    titleEn: "Topicalization",
    summary: "Ліва дислокація, повтор займенника та межа з prolepse.",
    aliases: ["топік", "dislocation", "quanto a", "prolepse"],
    related: ["clefts", "emphasis-focus", "word-order", "direct-object", "syntactic-rhetorical-figures", "right-dislocation"],
    intro: "Топік — те, про що речення. Його можна винести ліворуч: Quanto ao dinheiro, eu não sei. Часто топік дублюється займенником.\n\nЦе не те саме, що фокус. Фокус відповідає на питання «саме хто / саме що?»; топік задає рамку.\n\nТермін prolepse неоднозначний у риториці й граматичних описах. У частині навчальних класифікацій ним називають випереджальне винесення компонента, але в португальських джерелах він також позначає наративне випередження майбутньої події. Тому для синтаксичної конструкції точніше називати спостережувану структуру: topicalização, deslocação à esquerda або tópico pendente; не виводьте її назву лише з терміна prolepse.",
    uses: [
      { title: "Ліва дислокація з резумптивним займенником", body: "Винесена іменна група задає тему, а клитик усередині клаузи відновлює її синтаксичну функцію. Це регулярна конструкція інформаційної структури, а не автоматично анаколуф.", examples: [{ pt: "A Maria, ninguém a viu.", uk: "Марію ніхто не бачив.", variety: "PT" }, { pt: "Esse livro, eu já o li.", uk: "Цю книжку я вже прочитав/прочитала." }] },
      { title: "Топік без синтаксичного дублювання", body: "Деякі винесені теми не мають усередині клаузи займенникового корелята. Аналіз залежить від того, чи є елемент аргументом, рамковою темою або tópico pendente.", examples: [{ pt: "Quanto ao dinheiro, ainda não sei.", uk: "Щодо грошей, я ще не знаю." }] },
      { title: "Не плутайте з prolepse", body: "У наратології prolepse — це випередження подій оповіді. Це не те саме, що синтаксичне винесення теми. У різних підручниках термін може мати інше риторичне значення, тому перевіряйте визначення конкретного джерела.", examples: [{ pt: "Esse livro, eu já li.", uk: "Цю книжку я вже прочитав/прочитала.", note: "Синтаксична топікалізація; не наративна prolepse." }] }
    ],
    examples: [
      { pt: "Esse livro, eu já li.", uk: "Цю книжку я вже читав/читала." },
      { pt: "A Maria, ninguém a viu.", uk: "Марію ніхто не бачив.", variety: "PT" },
      { pt: "Quanto a isso, estamos de acordo.", uk: "Щодо цього ми згодні." },
      { pt: "Café, eu não bebo.", uk: "Каву я не п'ю." },
    ],
    mistakes: [
      { wrong: "O livro eu li ele.", right: "Esse livro, eu já o li. / Esse livro eu já li.", why: "Повтор можливий клитиком (o), а не наголошеним ele в нейтральному стилі." }
    ],
    ukrainian: "Українське винесення теми («От книжку цю я вже читав») близьке. У португальській часто потрібен клитик-повтор, особливо в PT-PT.",
    sources: [
      { label: "Ciberdúvidas — As figuras de estilo em A Cidade e as Serras", url: "https://ciberduvidas.iscte-iul.pt/consultorio/perguntas/as-figuras-de-estilo-em-a-cidade-e-as-serras/31090" },
      { label: "Ciberdúvidas — Redundância e reforço de pronomes pessoais", url: "https://ciberduvidas.iscte-iul.pt/consultorio/perguntas/redundancia-e-reforco-de-pronomes-pessoais/32338" }
    ]
  },
  {
    id: "right-dislocation",
    slug: "right-dislocation",
    category: "syntax",
    titleUk: "Права дислокація (antitópico)",
    titlePt: "Deslocação à direita (antitópico)",
    titleEn: "Right dislocation",
    summary: "Винесення вже доступного референта в праву периферію речення та його зв'язок із внутрішнім корелятом.",
    aliases: ["права дислокація", "right dislocation", "deslocação à direita", "deslocamento à direita", "antitópico", "contratópico", "tópico tardio"],
    related: ["topicalization", "information-structure", "word-order", "subject-placement", "clitic-placement", "ellipsis"],
    status: "draft",
    depth: "high",
    register: "spoken",
    variety: ["PT", "BR"],
    intro: "Права дислокація (deslocação à direita; у частині португаломовної літератури — antitópico або contratópico) — це конструкція, у якій іменна чи прийменникова група з'являється після основної клаузи, але має референційний зв'язок із компонентом усередині неї. Вона не просто додає новий додаток наприкінці: внутрішній корелят уже забезпечує синтаксичну позицію, а периферійна група уточнює, відновлює або підтверджує референт.\n\nДля розпізнавання важливі разом три ознаки: правопериферійне положення (periferia direita / right periphery), зв'язок із внутрішнім корелятом (вираженим займенником або нульовим підметом) і окрема просодична межа. Кома може передавати цю межу на письмі, але сама по собі не доводить наявності конструкції.",
    formulas: [
      { label: "Корелят у клаузі + antitópico", pattern: "clause [pronoun / null subject] + prosodic boundary + definite NP / PP", note: "Права група ідентифікує референт, уже представлений внутрішнім корелятом." },
      { label: "Порівняння периферій", pattern: "left dislocation: NP, clause + correlate  /  right dislocation: clause + correlate, NP", note: "Ліва й права дислокації не є дзеркальними операціями: вони мають різні інформаційні та просодичні профілі." }
    ],
    uses: [
      {
        title: "Права дислокація підмета в PT-PT",
        body: "У європейській португальській праворуч може з'являтися означена група, пов'язана з підметом усередині клаузи. Корелят може бути вираженим займенником або нульовим (що типово для pro-drop мови). У дослідженні Abalada приклад подано як «(Ela) conhece bem a região de Tomar, essa tua amiga»: кінцева група уточнює, хто саме добре знає регіон.",
        examples: [ex("(Ela) conhece bem a região de Tomar, essa tua amiga.", "Твоя подруга добре знає регіон Томара.", { variety: "PT", note: "Приклад у дослідженні Abalada (2011); ela може бути вираженим корелятом або не реалізуватися. Це не звичайна інверсія підмета без просодичного відокремлення." })]
      },
      {
        title: "Кореляція з додатком у прикладах PT-BR",
        body: "Опис antitópico у De Rosa (2021) наводить групи, пов'язані з прямим додатком (objeto direto), непрямим додатком (complemento indireto) і прийменниковим додатком (complemento preposicionado). У цих ілюстраціях займенник у клаузі встановлює кореференційний зв'язок із кінцевою означеною групою. Приклади показують можливу будову, але не є доказом високої частотності: у письмовому корпусі носіїв мови спадщини, проаналізованому в цій статті, випадків antitópico не було.",
        examples: [
          ex("A Maria já o conhece bem, o teu irmão.", "Марія добре його знає — твого брата.", { variety: "BR", note: "Ілюстративний приклад antitópico у De Rosa (2021): o корелює з кінцевою іменною групою." }),
          ex("Ainda não lhe telefonei, aquele teu amigo.", "Я ще не телефонував/телефонувала йому — тому твоєму другові.", { variety: "BR", note: "Ілюстративний приклад у De Rosa (2021): lhe пов'язане з кінцевою групою aquele teu amigo." }),
          ex("O João gosta dela desesperadamente, da tua prima.", "Жуан її шалено любить — твою двоюрідну сестру.", { variety: "BR", note: "Прийменниковий корелят dela пов'язаний із кінцевою групою da tua prima." })
        ]
      },
      {
        title: "Інформаційний статус і просодія",
        body: "Для правої периферії в описах PT-PT характерний уже доступний, означений референт, який підтримує тяглість теми, а не вводить цілком новий контрастивний фокус. У дослідженні Abalada обговорено низьку або спадну просодичну реалізацію правого матеріалу та його відмінність від більш помітного лівого винесення. Це узагальнення описаної конструкції, а не універсальне правило для кожного різновиду чи кожного аналізу.",
        examples: [ex("Conhece bem a região de Tomar, essa tua amiga.", "Твоя подруга добре знає регіон Томара.", { variety: "PT", note: "Правий компонент уточнює вже доступний референт; у мовленні межа перед ним є частиною діагностики." })]
      }
    ],
    examples: [
      ex("(Ela) conhece bem a região de Tomar, essa tua amiga.", "Твоя подруга добре знає регіон Томара.", { variety: "PT" }),
      ex("A Maria já o conhece bem, o teu irmão.", "Марія добре його знає — твого брата.", { variety: "BR" }),
      ex("Ainda não lhe telefonei, aquele teu amigo.", "Я ще не телефонував/телефонувала йому — тому твоєму другові.", { variety: "BR" })
    ],
    mistakes: [
      mistake("Treating every postverbal subject as right dislocation", "Check for a clause-peripheral prosodic break and an already represented correlate", "Звичайна інверсія підмета не стає antitópico лише через позицію після дієслова."),
      mistake("Adding a final NP without a resumptive or referential link", "Identify the pronoun, clitic or null subject that the final phrase specifies", "Кінцева група має бути пов'язана з референтом усередині клаузи; проста післямова не обов'язково є дислокацією."),
      mistake("Assuming every comma-final NP is right dislocation", "Check syntax, coreference, information status and prosody together", "Кома лише позначає можливу межу; вона не замінює синтаксичної та дискурсивної діагностики."),
      mistake("Confusing right dislocation with heavy-NP shift", "Look for a resumptive correlate and an independent prosodic unit", "Heavy-NP shift переміщує повну аргументну групу без займенникового дублювання; права дислокація має окрему периферійну групу та корелят.")
    ],
    ukrainian: "Українська також дозволяє післямовне уточнення референта, але не переносіть механічно португальські моделі клитикового дублювання. Для перекладу важливіше зберегти інформаційну функцію — уточнення вже активного референта — ніж копіювати позицію кожного компонента.",
    regional: "Для PT-PT використано дослідження Abalada (2011), де описано antitópicos/contratópicos, зокрема правопериферійні підмети. Для PT-BR наведено типологічні приклади De Rosa (2021), але його письмовий корпус мовців спадщини не містив засвідчених antitópicos. Тому сторінка не робить висновку про однакову частотність конструкції в PT-PT і PT-BR або про її типовість для всіх регістрів.",
    sources: [
      { label: "Silvana Inês da Silva Abalada (2011) — Aquisição de Estruturas com Constituintes nas Periferias Esquerda e Direita da Frase em Português Europeu", url: "https://www.academia.edu/92777892/Aquisi%C3%A7%C3%A3o_de_Estruturas_com_Constituintes_nas_Periferias_Esquerda_e_Direita_da_Frase_em_Portugu%C3%AAs_Europeu", note: "Дисертація Universidade de Lisboa: antitópicos/contratópicos, означеність, кореференція, правопериферійні підмети та просодія." },
      { label: "Gian Luigi De Rosa (2021) — Construções de tópico marcado na escrita de falantes de herança de português brasileiro", url: "https://iris.uniroma3.it/retrieve/e397d80e-f269-b0de-e053-6605fe0a1c76/DE%20ROSA%20Construc%CC%A7o%CC%83es%20de%20to%CC%81pico%20marcado%20no%20PBLH.pdf", note: "Типологічно розрізняє topicalização, deslocamento à esquerda та antitópico; подає приклади правої дислокації, але в дослідженому письмовому корпусі antitópico не трапився." },
      { label: "Davide Garassino (2024) — Dislocation in the Romance Languages: Syntax, Semantics, Discourse, Acquisition", url: "https://doi.org/10.1093/acrefore/9780199384655.013.651", note: "Рецензований огляд правої/лівої дислокації в романських мовах; підкреслює варіативність синтаксичних і прагматичних властивостей." },
      { label: "Evani de Carvalho Viotti (2005) — O Caso default no português do Brasil: revisitando o Caso dos inacusativos", url: "https://doi.org/10.17851/2237-2083.13.2.53-71", note: "Додаткове джерело щодо BP; права дислокація згадується в межах аналізу форм відмінка, не як основна тема статті." }
    ]
  },

  {
    id: "inversion",
    slug: "inversion",
    category: "syntax",
    titleUk: "Інверсія",
    titlePt: "Inversão",
    titleEn: "Inversion",
    summary: "Стилістична й граматична інверсія.",
    aliases: ["інверсія"],
    related: ["subject-placement", "questions-yesno", "questions-br-pt", "word-order"],
    intro:
      "Інверсія V–S в португальській не є загальним питальним правилом на кшталт англійської. Вона стилістична, жанрова (новини, оповідь) або лексично обмежена (дієслова появи).\n\nУ питаннях PT-PT інверсія живіша: `Chegou o Paulo?` Розмовний PT-BR часто обходиться інтонацією: `O Paulo chegou?`",
    examples: [
      { pt: "Abriu-se a porta.", uk: "Двері відчинилися." },
      { pt: "Vai o João também?", uk: "Жуан теж іде?", variety: "PT" },
      { pt: "O João vai também?", uk: "Жуан теж іде?", variety: "BR" },
    ],
    mistakes: [
      {
        wrong: "Comprou João o pão? як обов'язкова схема",
        right: "O João comprou o pão? / Comprou o João o pão?",
        why: "Інверсія не обов'язкова для питання, особливо в PT-BR.",
      },
    ],

  },
  {
    id: "clefts",
    slug: "clefts",
    category: "syntax",
    titleUk: "Cleft: é que",
    titlePt: "Frases clivadas",
    titleEn: "Cleft sentences",
    summary: "É o João que... / O que ele quer é...",
    aliases: ["é que", "clivada", "cleft"],
    related: ["emphasis-focus", "sim-nao-emphasis", "word-order", "relative-que"],
    intro:
      "Клівти (frases clivadas) виділяють один складник як фокус: «саме X, а не щось інше».\n\nНайчастотніші схеми: `é X que ...`, `é X quem ...`, `o que ... é ...`. Окрема розмовна частка — `é que` як пояснення: `É que eu não sabia.`\n\nЦе не «зайве ser». Без клівта речення нейтральне; з клівтом воно відповідає на корекцію або приховане питання.",
    formulas: [
      { label: "Cleft", pattern: "é + X + que + ..." },
      { label: "Pseudo-cleft", pattern: "o que + ... + é + X" },
      { label: "Пояснювальне é que", pattern: "é que + речення", note: "Часто виправдання або пояснення, не контрастний фокус." },
    ],
    uses: [
      {
        title: "Контрастний фокус",
        body: "Відповідає: «саме цей елемент, не інший».",
        examples: [
          { pt: "Foi a Ana que ligou, não o Pedro.", uk: "Це Анна зателефонувала, не Педру." },
          { pt: "É o João que ouve isso.", uk: "Саме Жуан це чує." },
        ],
      },
      {
        title: "Псевдоклівт",
        body: "`O que ele quer é silêncio.` Рамка «те, що...» + ідентифікація.",
        examples: [
          { pt: "O que ele sabe é que não pode falhar.", uk: "Він знає одне: не можна зірватися." },
          { pt: "O que importa é chegar a tempo.", uk: "Важливо — встигнути." },
        ],
      },
      {
        title: "Пояснювальне é que",
        body: "Не виділяє іменну групу, а вводить пояснення. Близьке до «річ у тім, що».",
        examples: [
          { pt: "Não fui. É que estava doente.", uk: "Я не пішов/пішла. Річ у тім, що я хворів/хворіла." },
        ],
      },
    ],
    examples: [
      { pt: "Não é que eu não queira.", uk: "Не те щоб я не хотів/хотіла." },
      { pt: "É X quem decide.", uk: "Саме X вирішує." },
    ],
    mistakes: [
      {
        wrong: "É que o João ouve isso. (коли мали на увазі «саме Жуан»)",
        right: "É o João que ouve isso.",
        why: "`É que` + речення пояснює ситуацію. Для фокусу на підметі потрібне `é + NP + que`.",
      },
    ],
    ukrainian:
      "Українські «це саме», «ось хто», «річ у тім що» покривають різні португальські схеми. Не зводьте все до одного `é que`.",

  },
  {
    id: "emphasis-focus",
    slug: "emphasis",
    category: "syntax",
    titleUk: "Емфаза та фокус",
    titlePt: "Ênfase e foco",
    titleEn: "Emphasis and focus",
    summary: "Контраст, корекція, інформаційна структура.",
    aliases: ["фокус", "емфаза", "contrast"],
    related: ["clefts", "sim-nao-emphasis", "word-order", "null-subject", "topicalization"],
    intro:
      "Інформаційна структура відповідає на питання: що вже відоме (тема), що нове (рема), що контрастивне (фокус).\n\nПортугальська кодує це порядком слів, клівтами, емфатичними `sim` / `não`, наголошеними займенниками й інтонацією. Писаний текст без маркерів часто виглядає «пласким», хоча в мовленні фокус був очевидний.",
    uses: [
      {
        title: "Емфатичний займенник",
        body: "Явний `eu`, `tu`, `ele` часто не ідентифікує підмет (він і так відомий), а протиставляє.",
        examples: [{ pt: "Eu não disse isso. Ele é que disse.", uk: "Це не я сказав/сказала. Це він." }],
      },
      {
        title: "Емфатичне sim",
        body: "`Ele sim veio.` — «він-то якраз прийшов» (на відміну від інших).",
        examples: [{ pt: "Café eu não bebo. Chá sim.", uk: "Каву не п'ю. Чай — так." }],
      },
      {
        title: "Підсилене ствердження у відповідь на заперечення",
        body: "У PT-PT емфатичне ствердження може виражатися синтаксичним повтором особової форми дієслова наприкінці тієї самої інтонаційної фрази: O João vai vir, vai. Це не звичайне повторення двох речень: конструкція заперечує попереднє заперечення або негативне очікування. Така модель не є граматичною стратегією PT-BR; у бразильському різновиді використовуються інші способи підсилення, зокрема контрастивне sim.",
        examples: [
          { pt: "O João vai vir, vai.", uk: "Жуан таки прийде / Жуан точно прийде.", variety: "PT", note: "Емфатичне повторення дієслова після попереднього заперечення; не копіюйте цю конструкцію в PT-BR." },
          { pt: "Ele sim veio.", uk: "Він-то якраз прийшов.", variety: "BR", note: "Контрастивне підсилення sim; не тотожне повторенню дієслова." }
        ],
      },
    ],
    examples: [
      { pt: "Isso não. Aquilo sim.", uk: "Ось це — ні. А те — так." },
      { pt: "Até tu?", uk: "Навіть ти?" },
      { pt: "Mesmo cansada, ela veio.", uk: "Навіть утомлена, вона прийшла." },
    ],
    mistakes: [
      {
        wrong: "ставити eu в кожне речення «для ясності»",
        right: "опускати підмет, доки немає контрасту",
        why: "Надлишковий `eu` може робити контраст із підметом помітнішим або стилістично змінювати фокус. У нейтральному контексті підмет часто можна опустити, якщо його легко відновити з форми дієслова та дискурсу.",
      },
    ],
    ukrainian: "Українські частки «ж», «таки», «саме», «от» часто відповідають не окремому слову, а клівту чи `sim`.",
    regional: "Емфатичне повторення дієслова є окремо засвідченою стратегією PT-PT, але не PT-BR. Не змішуйте його з нейтральною відповіддю sim, звичайним повторенням репліки або контрастивним фокусом. Вибір стратегії залежить від того, чи мовець погоджується, чи заперечує попереднє висловлення.",
    sources: [
      { label: "Mary A. Kato, Ana Maria Martins & Jairo Nunes — The Syntax of Portuguese, Chapter 7: Affirmation, Negation, and yes/no Questions and Answers", url: "https://www.cambridge.org/core/books/abs/syntax-of-portuguese/affirmation-negation-and-yesno-questions-and-answers/61259157C530EA23AD2B4869C1A8A044" },
      { label: "Ana Maria Martins — Emphatic Verb Reduplication in European Portuguese", url: "https://www.meertens.knaw.nl/projecten/edisyn/Online_proceedings/Paper_Martins.pdf" }
    ],

  },
  {
    id: "reported-speech",
    slug: "reported-speech",
    category: "syntax",
    titleUk: "Непряма мова",
    titlePt: "Discurso indireto",
    titleEn: "Reported speech",
    summary: "Зміна часів, займенників, прислівників.",
    aliases: ["непряма мова", "discurso indireto"],
    related: ["sequence-of-tenses", "wh-questions", "complement-clauses", "imperative-affirmative"],
    intro:
      "У непрямій мові португальська зсуває часи, якщо головне дієслово в минулому: `disse que vinha`, `perguntou se eu tinha visto`.\n\nПитання вводиться через `se` (так/ні) або питальне слово. Наказ часто стає інфінітивом або кон'юнктивом: `disse-me para sair` / `disse que eu saísse`.",
    formulas: [
      { pattern: "V + que + indicativo/conjuntivo" },
      { pattern: "perguntar + se / o que / quem ..." },
    ],
    examples: [
      { pt: "«Venho amanhã.» → Disse que vinha no dia seguinte.", uk: "Сказав/сказала, що прийде наступного дня." },
      { pt: "«Já chegaste?» → Perguntou se eu já tinha chegado.", uk: "Запитав/запитала, чи я вже прибув/прибула." },
      { pt: "«Sai daqui!» → Disse-me para sair. / Disse que eu saísse.", uk: "Велів/веліла мені вийти." },
    ],
    mistakes: [
      {
        wrong: "Disse que venho amanhã. (коли передаємо минулу репліку)",
        right: "Disse que vinha no dia seguinte. / Disse que viria.",
        why: "Після минулого мовлення звичайний зсув часу. Збереження теперішнього можливе, якщо пропозиція все ще чинна, але це вже свідомий вибір.",
      },
    ],

  },
  {
    id: "coordination",
    slug: "coordination",
    category: "syntax",
    titleUk: "Сурядність і підрядність",
    titlePt: "Coordenação e subordinação",
    titleEn: "Coordination and subordination",
    summary: "Як збирається складне речення.",
    aliases: ["сурядність", "підрядність"],
    related: ["coordinating", "subordinating", "complement-clauses", "indicative-vs-subjunctive"],
    intro:
      "Сурядність з'єднує рівноправні одиниці на одному синтаксичному рівні; це можуть бути окремі слова, групи (синтагми) або цілі клаузи. Підрядність вбудовує одну клаузу в іншу (`que`, `se`, `quando`, `embora`).\n\nТому не кожне `e` з'єднує два речення: у `O João e o Pedro` координуються групи іменників, а в `O João saiu agora e o Rui está a descansar` — дві клаузи.\n\nСам по собі тип зв'язку не визначає спосіб дієслова механічно: вибір indicativo / conjuntivo залежить від семантики, лексичного предиката, заперечення, часової та модальної інтерпретації й конкретної конструкції. Підрядні конструкції справді часто створюють середовище для conjuntivo, але це не універсальне правило.",
    uses: [
      { title: "Координація груп", body: "Сполучник може поєднувати два компоненти всередині однієї синтаксичної функції: наприклад, два підмети, додатки або прикметникові частини присудка. Утворена група займає одну позицію в більшій конструкції.", examples: [{ pt: "O João e o Pedro foram ao cinema.", uk: "Жуан і Педру пішли в кіно." }, { pt: "O livro é interessante e completo.", uk: "Книжка цікава й повна." }] },
      { title: "Координація клауз", body: "Коли координуються клаузи, кожен член має власну предикативну структуру; вони стоять на одному рівні й не є аргументом або модифікатором один одного, на відміну від підрядності.", examples: [{ pt: "O João saiu agora e o Rui está a descansar.", uk: "Жуан щойно вийшов, а Руй відпочиває." }] },
      { title: "Як визначити рівень", body: "Знайдіть, які саме одиниці стоять по обидва боки сполучника, і перевірте їхню функцію в цілому. Якщо обидва іменникові компоненти разом утворюють один підмет чи додаток, це координація груп; якщо кожен член має власну клаузальну предикацію, це координація клауз." }
    ],
    examples: [
      { pt: "Cheguei e sentei-me.", uk: "Я прийшов/прийшла й сів/сіла." },
      { pt: "O João e o Pedro foram ao cinema.", uk: "Жуан і Педру пішли в кіно." },
      { pt: "O livro é interessante e completo.", uk: "Книжка цікава й повна." },
      { pt: "O João saiu agora e o Rui está a descansar.", uk: "Жуан щойно вийшов, а Руй відпочиває." },
      { pt: "Quero que tu venhas.", uk: "Хочу, щоб ти прийшов/прийшла." },
      { pt: "Nem comeu nem bebeu.", uk: "Не їв/їла і не пив/пила." },
    ],
    sources: [
      { label: "Ciberdúvidas — Conjunções e coordenação de constituintes", url: "https://ciberduvidas.iscte-iul.pt/consultorio/perguntas/null/35392" },
      { label: "Ciberdúvidas — A repetição da conjunção e numa frase", url: "https://ciberduvidas.iscte-iul.pt/consultorio/perguntas/a-repeticao-da-conjuncao-e-numa-frase/35331" },
      { label: "Eckhard Bick — Portuguese Syntax, chapter on coordination", url: "https://www.linguateca.pt/Repositorio/Bick_Portuguese_Syntax3.pdf#page=82" }
    ],
    mistakes: [
      {
        wrong: "Quero que tu vens.",
        right: "Quero que tu venhas.",
        why: "Воля + `que` відкриває підрядне з кон'юнктивом, не сурядне з індикативом.",
      },
    ],

  },

  {
    id: "phrase-internal-structure",
    slug: "phrase-internal-structure",
    category: "syntax",
    titleUk: "Внутрішня будова прикметникових, прислівникових та іменникових груп",
    titlePt: "Estrutura interna dos grupos adjetivais, adverbiais e nominais",
    titleEn: "Internal structure of adjective, adverb and noun phrases",
    summary: "Вершина AdjP/AdvP, комплементи іменника та прикметника, модифікатори й апозиція.",
    aliases: ["прикметникова група", "прислівникова група", "complemento do nome", "complemento do adjetivo", "modificador do nome", "aposto", "AdjP", "AdvP"],
    related: ["phrase-constituents", "noun-phrase", "adjective-position", "adjective-government", "adverbs-overview", "adverbs-degree", "prepositional-phrase", "syntactic-rhetorical-figures"],
    status: "draft",
    origin: "handwritten",
    depth: "high",
    ukrainianContrast: "high",
    intro: "Групу визначає її вершина (head): у прикметниковій групі (adjective phrase, AdjP) це прикметник, у прислівниковій (adverb phrase, AdvP) — прислівник, а в іменниковій (noun phrase, NP) — іменник або займенник. Залежні компоненти можуть уточнювати ступінь, добиратися вершиною як комплемент або додавати необов'язкову характеристику. Не визначайте функцію лише за прийменником чи можливістю пропуску: спершу встановіть, яке слово ліцензує залежний компонент і яку роль він виконує.",
    definition: "Внутрішня структура групи описує відношення вершини та залежних компонентів. Комплемент (complement) пов'язаний із лексичним або граматичним добором вершини; модифікатор (modifier) додає характеристику, обмеження чи обставинну інформацію. Апозиція (apposition / apositive modifier) є окремим способом пояснити або перейменувати іменниковий референт. У різних граматичних моделях назви функцій і межі груп можуть відрізнятися.",
    uses: [
      {
        title: "Прикметникова група (AdjP): прикметник як вершина",
        body: "Прикметник є вершиною; прислівник або інший інтенсифікатор може стояти перед ним чи після нього. Комплемент прикметника заповнює змістову позицію, яку відкриває прикметник, часто у формі прийменникової групи або інфінітивної/фінітної клаузи. Не плутайте інтенсифікатор ступеня з комплементом: у muito orgulhoso do filho muito модифікує ступінь, а do filho залежить від orgulhoso.",
        examples: [
          { pt: "muito inteligente", uk: "дуже розумний/розумна", note: "AdjP: вершина inteligente, модифікатор ступеня muito." },
          { pt: "difícil de resolver", uk: "важкий для розв'язання", note: "AdjP із комплементом de resolver." },
          { pt: "orgulhoso do filho", uk: "гордий сином", note: "Прийменниковий комплемент прикметника orgulhoso." },
          { pt: "contente por teres vindo", uk: "радий/рада, що ти прийшов/прийшла", note: "Клауза з por як комплемент прикметника." }
        ]
      },
      {
        title: "Прислівникова група (AdvP): прислівник як вершина",
        body: "Прислівник є вершиною, а інтенсифікатори й оператори можуть модифікувати його зліва або справа. Порівняйте muito devagar і devagar demais. У конструкціях на кшталт perto de casa залежна прийменникова група уточнює просторову шкалу або заповнює залежну позицію; конкретний аналіз залежить від значення прислівника та граматичної моделі. Не кожне слово з обставинною функцією автоматично є прислівником.",
        examples: [
          { pt: "muito devagar", uk: "дуже повільно", note: "AdvP: прислівник devagar із лівим модифікатором muito." },
          { pt: "cedo demais", uk: "надто рано", note: "AdvP із правим модифікатором demais." },
          { pt: "bem perto", uk: "зовсім близько", note: "Інтенсифікатор bem перед вершиною perto." }
        ]
      },
      {
        title: "Комплемент іменника (complement of the noun)",
        body: "Комплемент іменника добирається іменником або завершує його аргументну рамку. Особливо наочні віддієслівні імена: destruição зберігає рольову структуру дієслова destruir, тому da ponte називає об'єкт руйнування. Комплемент може бути прийменниковою групою або клаузою. Його іноді можна опустити, якщо зміст відновлюється з контексту, тому тест на обов'язковість не є абсолютним.",
        examples: [
          { pt: "a destruição da ponte", uk: "руйнування мосту", note: "da ponte — комплемент іменника destruição." },
          { pt: "a decisão de partir", uk: "рішення поїхати", note: "de partir — клаузальний комплемент іменника decisão." },
          { pt: "a garantia de que vinha hoje", uk: "гарантія, що він/вона сьогодні прийде", note: "Клауза конкретизує зміст іменника garantia." }
        ]
      },
      {
        title: "Модифікатор іменника (modifier of the noun)",
        body: "Модифікатор характеризує іменник, але не заповнює його аргументну позицію. Рестриктивний модифікатор (modificador restritivo) звужує множину референтів; апозитивний модифікатор (modificador apositivo) додає побічну інформацію про вже визначений референт. Модифікатором може бути прикметник, прийменникова група або відносна клауза. У частині описів окремі PP трактують як класифікатори, а не як комплементи, тому для спірних випадків зазначайте модель аналізу.",
        examples: [
          { pt: "os alunos atentos compreenderam a aula", uk: "уважні учні зрозуміли урок", note: "atentos — рестриктивний модифікатор: ідеться про уважних учнів, а не про всіх." },
          { pt: "os alunos, atentos, compreenderam a aula", uk: "учні, будучи уважними, зрозуміли урок", note: "Відокремлений апозитивний/пояснювальний модифікатор: характеристика не звужує групу." },
          { pt: "o livro que comprei", uk: "книжка, яку я купив/купила", note: "Відносна клауза модифікує іменник livro." }
        ]
      },
      {
        title: "Апозиція (apposition / aposto)",
        body: "Апозиційна група перейменовує іменник або додає до нього пояснювальну назву: Lisboa, capital de Portugal. У традиційній граматиці це часто називають aposto; у функційному описі апозитивний модифікатор може бути ширшою категорією. Відрізняйте апозицію від комплемента: capital de Portugal не є аргументом, який вимагає власна назва Lisboa. Пунктуація допомагає показати відокремленість, але сама кома не замінює синтаксичного аналізу.",
        examples: [
          { pt: "Lisboa, capital de Portugal, recebe muitos visitantes.", uk: "Лісабон, столиця Португалії, приймає багато відвідувачів.", note: "capital de Portugal — апозиційне пояснення назви Lisboa." },
          { pt: "O meu irmão, médico no Porto, chega amanhã.", uk: "Мій брат, лікар у Порту, приїде завтра.", note: "Відокремлена апозиційна група додає пояснення." }
        ]
      },
      {
        title: "Комплемент прикметника (complement of the adjective)",
        body: "Комплемент прикметника добирається прикметником, а не іменником: у difícil de resolver залежність іде від difícil; у orgulhoso do filho — від orgulhoso. Він часто необов'язковий у поверхневому реченні, але може бути потрібним для повного уточнення змісту. Визначайте комплемент за вершиною, яка його ліцензує, а не за тим, чи можна механічно вилучити групу.",
        examples: [
          { pt: "Este problema é difícil de resolver.", uk: "Цю проблему важко розв'язати.", note: "de resolver — комплемент прикметника difícil." },
          { pt: "Estou contente por teres ganho o prémio.", uk: "Я радий/рада, що ти виграв/виграла приз.", note: "por teres ganho o prémio залежить від contente." },
          { pt: "Ela está receosa de falhar.", uk: "Вона боїться зазнати невдачі.", note: "de falhar — комплемент прикметника receosa." }
        ]
      }
    ],
    examples: [
      { pt: "muito inteligente", uk: "дуже розумний/розумна", note: "AdjP із модифікатором ступеня." },
      { pt: "muito devagar", uk: "дуже повільно", note: "AdvP із модифікатором ступеня." },
      { pt: "a destruição da ponte", uk: "руйнування мосту", note: "Комплемент віддієслівного іменника." },
      { pt: "os alunos atentos", uk: "уважні учні", note: "Рестриктивний модифікатор іменника." },
      { pt: "os alunos, atentos, compreenderam a aula", uk: "учні, будучи уважними, зрозуміли урок", note: "Апозитивний/пояснювальний модифікатор." },
      { pt: "difícil de resolver", uk: "важкий для розв'язання", note: "Комплемент прикметника." }
    ],
    mistakes: [
      { wrong: "вважати кожну прийменникову групу після іменника комплементом", right: "перевіряти, чи іменник добирає цю групу, чи вона лише модифікує його", why: "У casa de pedra група de pedra може класифікувати/характеризувати, тоді як у a destruição da ponte група da ponte заповнює рольову позицію віддієслівного іменника." },
      { wrong: "визначати комплемент лише за неможливістю його вилучити", right: "враховувати лексичний добір, рольову структуру та контекст", why: "Комплемент іноді можна не виражати, якщо його зміст відновлюється; модифікатор також може бути інформаційно важливим." },
      { wrong: "ототожнювати рестриктивний модифікатор, апозицію й комплемент", right: "розрізняти добір вершиною, звуження референції та пояснювальне перейменування", why: "Ці залежності виконують різні функції навіть тоді, коли формально виражені групами одного типу." }
    ],
    ukrainian: "В українській також розрізняють залежні компоненти іменника та прикметника, означення й прикладку. Проте відповідники не завжди збігаються один-до-одного: португальська граматика може класифікувати ту саму PP як комплемент, класифікатор або модифікатор залежно від теоретичної моделі. Перекладайте функцію, а не лише прийменник.",
    regional: "Наведені базові приклади не є контрастами PT-PT/PT-BR. Джерела з португальської шкільної граматики переважно описують європейську норму, тоді як синтаксичні корпусні моделі мають власні правила анотації. Не переносіть одну термінологічну систему на всі різновиди без перевірки.",
    sources: [
      { label: "Eckhard Bick — Portuguese Syntax, §6.2, pp. 47–48 (AdjP/AdvP)", url: "https://www.linguateca.pt/Repositorio/Bick_Portuguese_Syntax3.pdf#page=47" },
      { label: "Eckhard Bick — Portuguese Syntax, group-level functions and apposition, p. 58", url: "https://www.linguateca.pt/Repositorio/Bick_Portuguese_Syntax3.pdf#page=58" },
      { label: "Ciberdúvidas — Complemento do nome e complemento do adjetivo (2024)", url: "https://ciberduvidas.iscte-iul.pt/consultorio/perguntas/null/38016" },
      { label: "Ciberdúvidas — Complemento do nome vs. modificador", url: "https://ciberduvidas.iscte-iul.pt/consultorio/perguntas/complemento-do-nome-vs-modificador/35316" },
      { label: "Tycho Brahe — Written and Spoken Portuguese Parsing Scheme, AdjP/AdvP", url: "https://www.tycho.iel.unicamp.br/corpus/manual/syntax.html" }
    ]
  },
  {
    id: "syntactic-rhetorical-figures",
    slug: "syntactic-rhetorical-figures",
    category: "syntax",
    titleUk: "Синтаксичні фігури та стилістичні конструкції",
    titlePt: "Figuras de construção e recursos sintáticos",
    titleEn: "Syntactic figures and stylistic constructions",
    summary: "Плеоназм, гіпербатон, анаколуф, асиндетон, полісиндетон, а також різні значення терміна prolepse.",
    aliases: ["синтаксичні фігури", "figuras de construção", "figuras sintáticas", "pleonasmo", "hipérbato", "anacoluto", "assíndeto", "polissíndeto", "prolepse", "antecipação"],
    related: ["word-order", "topicalization", "emphasis-focus", "coordination", "ellipsis", "cohesion-reference", "agreement-special"],
    status: "draft",
    origin: "handwritten",
    depth: "high",
    ukrainianContrast: "high",
    intro: "Синтаксичні фігури (figuras de construção) використовують порядок, повтор, пропуск, розрив або узгодження для створення виразного ефекту. Це не окрема система обов'язкових граматичних правил: той самий поверхневий шаблон може бути нейтральною конструкцією, розмовним прийомом або літературною фігурою — залежно від структури, контексту, регістру та інтонації. Класифікації в довідниках можуть різнитися, тому важливіше пояснити механізм і ефект, ніж механічно наклеїти назву.",
    definition: "Figuras de construção — широка риторико-граматична група прийомів, що впливають на синтаксичну організацію висловлення. Вони можуть використовувати повтор, пропуск, інверсію, розрив конструкції або смислове узгодження. Не кожне відхилення від нейтрального порядку є помилкою, і не кожна повторювана форма є стилістичним плеоназмом.",
    uses: [
      { title: "Плеоназм: повтор значення та прагматичне підсилення", body: "Плеоназм повторює вже виражену або передбачувану інформацію. Він може бути уникненною надмірністю, але також легітимним засобом підсилення, уточнення або контрасту. Не ототожнюйте його автоматично з помилкою: оцінюйте, чи повтор додає прагматичну або інформаційну функцію.", examples: [{ pt: "Vi com os meus próprios olhos.", uk: "Я бачив/бачила це на власні очі.", note: "Підсилювальний плеоназм; не обов'язково помилка." }, { pt: "Subiu para cima.", uk: "Він піднявся вгору.", note: "Невмотивоване дублювання напряму в нейтральному контексті; у стилістичному аналізі враховуйте можливий ефект і ситуацію." }, { pt: "A mim ninguém me fala.", uk: "Зі мною ніхто не говорить.", note: "Топікалізація та redobro de clítico; це граматично мотивоване дублювання, а не просто «зайве слово»." }] },
      { title: "Гіпербатон і анастрофа: маркована інверсія", body: "Гіпербатон у вузькому описі може розривати компоненти одного синтагматичного комплексу; у ширшому вжитку назва охоплює виразну зміну прямого порядку. Anástrofe (анастрофу) часто описують як окремий тип інверсії, зокрема винесення прийменникової групи перед означуваним компонентом. Межі термінів залежать від граматичної традиції. Не називайте гіпербатоном кожну звичайну інверсію підмета й дієслова: постпозиція підмета може бути нейтральною, як у Chegou ontem a encomenda.", examples: [{ pt: "Chegou ontem a encomenda.", uk: "Учора прибула посилка.", note: "Нейтральна постпозиція підмета в придатному контексті; сама собою не є гіпербатоном." }, { pt: "Contra o tão raro em gente Lusitano", uk: "Літературний приклад інверсії з «Os Lusíadas».", note: "Приклад гіпербатону, який наводить Ciberdúvidas; це поетична, не нейтральна модель." }] },
      { title: "Анаколуф: зміна синтаксичного плану", body: "Анаколуф виникає, коли мовець починає фразу за однією синтаксичною схемою, а продовжує за іншою; початковий компонент залишається без очікуваного зв'язку з продовженням. Відрізняйте це від звичайної лівої дислокації з резумптивним займенником, де зв'язок можна структурно описати.", examples: [{ pt: "As pernas parecia que tinham desaprendido de andar.", uk: "Здавалося, ноги розучилися ходити.", note: "Ciberdúvidas аналізує початкове As pernas як незавершену синтаксичну рамку; нейтральний перефраз: Parecia que as pernas tinham desaprendido de andar." }] },
      { title: "Асиндетон і полісиндетон", body: "Асиндетон поєднує координовані елементи без очікуваного сполучника; полісиндетон навмисно повторює сполучник. Обидва можуть стосуватися слів, груп або клауз. Асиндетон не тотожний будь-якому переліку: важливо, чи саме відсутність координатора створює ритмічний або стилістичний ефект. Не ототожнюйте його й із паратаксисом: паратаксис — ширше синтаксичне відношення між рівноправними структурами, яке може мати і сполучникове, і безсполучникове оформлення.", examples: [{ pt: "Cheguei, observei, registei.", uk: "Прийшов, оглянув, зафіксував.", note: "Сконструйований приклад асиндетону." }, { pt: "Cheguei e observei e registei.", uk: "І прийшов, і оглянув, і зафіксував.", note: "Сконструйований приклад полісиндетону." }] },
      { title: "Prolepse: синтаксична, наративна й риторична антиципація", body: "Термін prolepse / antecipação полісемічний і залежить від традиції. У традиційній португальській граматиці ним можуть називати винесення компонента залежної клаузи на початок попередньої: наприклад, підмет клаузи з parecer передує матричному дієслову. Сучасний синтаксичний опис часто розглядає такі приклади як tópico-comentário або topicalização, а не як окреме універсальне правило. У наратології prolepse — завчасне оповідання про пізнішу подію; у риториці — попереднє висунення й спростування можливого заперечення. Не змішуйте ці три значення й не плутайте синтаксичну антиципацію з анаколуфом: у першій зберігається структурний зв'язок топіка з коментарем, у другому план конструкції переривається.", examples: [{ pt: "Essas frutas parece que não prestam.", uk: "Ці фрукти, здається, не годяться.", note: "Сконструйований приклад синтаксичної антиципації: топік відповідає підмету залежної клаузи; у традиційній термінології це може називатися prolepse/antecipação." }, { pt: "Só muitos anos depois descobriria a verdade.", uk: "Лише багато років потому він дізнався б правду.", note: "Наративна prolepse: оповідач завчасно повідомляє про пізнішу подію." }, { pt: "Alguém poderia objetar que a medida é cara; essa objeção, porém, ignora os benefícios a longo prazo.", uk: "Хтось міг би заперечити, що захід дорогий; однак це заперечення ігнорує довгострокові переваги.", note: "Риторична prolepse: очікуване заперечення висувається й одразу спростовується." }] },
      { title: "Як відрізнити фігуру від звичайної граматики", body: "Спочатку визначте синтаксичну структуру: хто з чим узгоджується, що саме координується, чи має винесений компонент резумптивний корелят, чи є пропущений елемент відновлюваним. Потім перевірте, чи типова структура для різновиду й регістру; визначте, чи є вона помітно маркованою; лише тоді виводьте стилістичний ефект із контексту. Класифікація як «фігури» не робить конструкцію автоматично неграматичною, а стилістична допустимість не робить її нейтральною для будь-якого жанру." }
    ],
    examples: [
      { pt: "A mim ninguém me fala.", uk: "Зі мною ніхто не говорить.", note: "Дублювання клитика та винесення теми." },
      { pt: "Cheguei, observei, registei.", uk: "Прийшов, оглянув, зафіксував.", note: "Асиндетон." },
      { pt: "Cheguei e observei e registei.", uk: "І прийшов, і оглянув, і зафіксував.", note: "Полісиндетон." },
      { pt: "As pernas parecia que tinham desaprendido de andar.", uk: "Здавалося, ноги розучилися ходити.", note: "Анаколуф; зіставте з нейтральним Parecia que as pernas tinham desaprendido de andar." }
    ],
    mistakes: [
      { wrong: "вважати кожен плеоназм помилкою", right: "розрізняти вичерпну надмірність, уточнення та стилістичне підсилення", why: "Ciberdúvidas прямо розмежовує redundancy, tautologia і pleonasmo; оцінка залежить від функції повтору." },
      { wrong: "називати будь-який порядок не SVO гіпербатоном", right: "спершу перевіряти тип інверсії та її контекст", why: "Порядок слів може бути зумовлений інформаційною структурою або граматичною конструкцією без риторичного відхилення." },
      { wrong: "плутати анаколуф із лівою дислокацією", right: "перевіряти, чи має винесена тема синтаксичний корелят", why: "Резумптивний клитик може забезпечувати регулярний зв'язок теми з клаузою." }
    ],
    ukrainian: "Українська також використовує плеоназм, інверсію, асиндетон, полісиндетон та анаколуф. Однак назви й межі фігур у різних шкільних і академічних традиціях не завжди збігаються. Перекладайте не лише слова, а й ефект: темп, наполегливість, контраст, уривчастість або поетичну інверсію.",
    regional: "Базові риторичні механізми можливі і в PT-PT, і в PT-BR. Приклади з літератури або навчальних матеріалів не слід автоматично переносити на нейтральне повсякденне мовлення; для кожної конструкції важливі жанр, регістр і конкретний авторський контекст.",
    sources: [
      { label: "Ciberdúvidas — Redundância, tautologia e pleonasmo", url: "https://ciberduvidas.iscte-iul.pt/consultorio/perguntas/tautologia--pleonasmos/13150" },
      { label: "Ciberdúvidas — Assíndeto / polissíndeto", url: "https://ciberduvidas-ql.iscte-iul.pt/consultorio/perguntas/assindeto--polissindeto/15745" },
      { label: "Ciberdúvidas — Dúvida sobre anacoluto e hipérbato", url: "https://ciberduvidas.iscte-iul.pt/consultorio/perguntas/duvida-sobre-anacoluto-e-hiperbato/29436" },
      { label: "Ciberdúvidas — O hipérbato em versos de R. Reis", url: "https://ciberduvidas.iscte-iul.pt/consultorio/perguntas/o-hiperbato-em-versos-de-r-reis/31785" },
      { label: "Ciberdúvidas — Figuras: sintáticas/semânticas/fonológicas", url: "https://ciberduvidas.iscte-iul.pt/consultorio/perguntas/figuras-sintaticassemanticasfonologicas/7037" },
      { label: "Lou-Ann Kleppa (2020) — Topic-comment constructions in Jornal Nacional, Cadernos de Linguística", url: "https://cadernos.abralin.org/index.php/cadernos/article/view/23" },
      { label: "Blažka Müller (2024) — Prolepse: O funcionamento referencial e discursivo de alguns paradigmas verbais em português europeu", url: "https://doi.org/10.4312/linguistica.64.2.47-59" },
      { label: "Infopédia — prolepse (anticipation, rhetorical pre-emption and narrative prolepsis)", url: "https://www.infopedia.pt/dicionarios/lingua-portuguesa/prolepse" }
    ]
  },


  {
    id: "noun-phrase", slug: "noun-phrase", category: "syntax",
    titleUk: "Іменникова група (NP)", titlePt: "Grupo nominal (GN)", titleEn: "Noun phrase",
    summary: "Будова групи навколо іменника: детермінативи, числівники, прикметники, PP та відносні клаузи.",
    aliases: ["іменникова група","noun phrase","NP","grupo nominal","sintagma nominal","GN"],
    related: ["phrase-constituents","determiners-overview","noun-number","adjective-agreement","possessives","relative-que","prepositions-overview","nominalization"],
    intro: "Іменникова група (NP; також grupo/sintagma nominal, GN) організована навколо іменникової вершини. Залежні компоненти уточнюють референцію, кількість, властивість, належність або зв'язок з іншою подією. Типова навчальна схема: Det/Quant + (Num) + (AdjP) + N + (PP/relative clause), але це не жорсткий шаблон: залежні компоненти можуть бути до- й післяіменниковими.\n\nУ as duas casas muito antigas вершина — casas; as і duas передують їй, а muito antigas утворює вкладену прикметникову групу. У o livro de história PP de história залежить від іменника. Ціла NP може бути підметом, додатком або комплементом прийменника: це функції в більшій конструкції, а не типи NP.",
    formulas: [
      { label: "Типова NP", pattern: "[Det/Quant] + [Num] + [N] + [AdjP / PP / relative clause]", note: "Дужки означають необов'язкові компоненти; реальна позиція залежить від детермінатива, прикметника й конструкції." },
      { label: "NP та зовнішня функція", pattern: "NP → sujeito / objeto / complemento de preposição", note: "Категорія групи не визначає її синтаксичної функції." },
    ],
    formation: "Починайте з іменника-вершини, потім визначайте залежні компоненти й рівень їхнього приєднання. У a proposta de recomeçarmos інфінітивна частина пов'язана з віддієслівним іменником proposta й успадковує аргументну структуру propor; у o relatório que recebemos ontem відносна клауза характеризує референт NP. Не називайте кожен післяіменниковий компонент «означенням»: PP може бути аргументом іменника або вільнішим модифікатором.",
    uses: [
      { title: "Детермінативи, кількість і вершина", body: "Артикль, вказівний, присвійний або квантор допомагає встановити референцію; числівник задає кількість. Не всі детермінативи вільно поєднуються між собою.", examples: [ex("Todos estes livros são caros.", "Усі ці книжки дорогі."), ex("As três primeiras páginas estão em falta.", "Трьох перших сторінок бракує."), ex("A minha irmã chegou.", "Моя сестра приїхала.")] },
      { title: "Позиція прикметника", body: "Прикметник після іменника часто має описове прочитання; перед іменником окремі прикметники набувають оцінного або суб'єктивнішого значення. Це тенденція, не механічне правило.", examples: [ex("um homem grande", "великий на зріст чоловік"), ex("um grande homem", "видатна людина"), ex("uma casa antiga", "старий будинок")] },
      { title: "PP та відносна клауза", body: "Післяіменникова PP може уточнювати іменник, а відносна клауза — обмежувати або додатково описувати референт. Пунктуація часто допомагає розрізнити restrictive та parenthetical прочитання.", examples: [ex("o livro de história", "книжка з історії"), ex("a pessoa que chegou ontem", "людина, яка приїхала вчора"), ex("A Ana, que mora no Porto, telefonou.", "Ана, яка живе в Порту, зателефонувала.")] },
      { title: "Аргументи віддієслівних іменників", body: "Іменники proposta, decisão, construção можуть зберігати частину валентності відповідного дієслова. Прийменник такого комплемента часто лексично закріплений.", examples: [ex("a proposta de mudar", "пропозиція змінити"), ex("a confiança em si próprio", "довіра до себе"), ex("a construção da ponte", "будівництво мосту")] },
      { title: "Узгодження всередині NP", body: "Артиклі, детермінативи й прикметники зазвичай узгоджуються з іменником у роді та числі. Це не означає, що всі залежні елементи є прикметниками.", examples: [ex("estas casas antigas", "ці старі будинки"), ex("o meu irmão mais novo", "мій молодший брат"), ex("as propostas apresentadas", "подані пропозиції")] },
    ],
    examples: [ex("As duas casas muito antigas foram vendidas.", "Два дуже старі будинки продали."), ex("O relatório que recebemos ontem está completo.", "Звіт, який ми отримали вчора, готовий."), ex("A decisão de sair surpreendeu todos.", "Рішення піти здивувало всіх.")],
    markers: ["grupo nominal","sintagma nominal","núcleo nominal","determinante","modificador","complemento do nome","NP","GN"],
    exceptions: "NP може мати займенник як вершину або складатися з одного слова в ширших моделях. Межа між детермінативом, займенником і прикметником у деяких описах є дискусійною. Позиція прикметника може змінювати значення; у складних власних назвах, апозиціях і віддієслівних іменниках можливі вкладені структури та аргументи.",
    mistakes: [
      mistake("Вважати будь-яке слово перед іменником прикметником.", "Розрізняти артикль, детермінатив, числівник, присвійний елемент і прикметник.", "Позиція перед іменником не визначає частину мови."),
      mistake("Перекладати um grande homem і um homem grande однаково.", "Ураховувати позицію прикметника та лексичне значення.", "Позиційний контраст може змінювати оцінне/розмірне прочитання."),
      mistake("Вважати кожну PP після іменника вільним означенням.", "Перевіряти, чи іменник вибирає PP як аргумент.", "Віддієслівні іменники можуть успадковувати керування вихідного дієслова."),
    ],
    ukrainian: "Українська іменникова група теж має вершину й залежні компоненти, але відмінкові форми прикметників і займенників виразно маркують узгодження та залежність. У португальській важливі артикль/детермінатив, порядок слів і прийменник.",
    brPt: "Основна структура NP спільна для PT-BR і PT-PT. Частотність артикля, окремі моделі присвійних і власних назв та розмовні варіанти можуть відрізнятися; не перетворюйте це на загальне правило про будову NP.",
    regional: "Для PALOP не додавайте регіональних узагальнень без корпусних прикладів. Базові приклади подані як загальнопортугальські.",
    tables: [
      { caption: "Типові рівні NP", headers: ["Рівень","Приклад","Роль"], rows: [["Детермінатив + вершина","as casas","референція + іменникове ядро"],["Кількість + вершина","duas casas","кількісне уточнення"],["Прикметникова група","casas muito antigas","вкладений модифікатор"],["Прийменникова група","livro de história","комплемент або модифікатор"],["Відносна клауза","o livro que comprei","обмеження/опис референта"]] },
      { caption: "Категорія NP та зовнішня функція", headers: ["Речення","Функція NP"], rows: [["A Ana chegou.","підмет"],["Vi a Ana.","прямий додаток"],["Falei com a Ana.","комплемент прийменника"]] },
    ],
    sources: [
      { label: "Eckhard Bick, Portuguese Syntax — 6.1 Noun phrases", url: "https://edu.visl.dk/visl/pt/info/syntaxmanual_6.html" },
      { label: "Portuguese Syntax (PDF), chapter 6", url: "https://www.linguateca.pt/Repositorio/Bick_Portuguese_Syntax3.pdf" },
    ],
  },
  {
    id: "verb-phrase", slug: "verb-phrase", category: "syntax",
    titleUk: "Дієслівна група (VP) і складений предикатор", titlePt: "Grupo verbal e predicador complexo", titleEn: "Verb phrase and complex predicate",
    summary: "Допоміжні дієслова, головне дієслово, інфінітив, герундій, дієприкметник, клітики й межі VP.",
    aliases: ["дієслівна група","verb phrase","VP","grupo verbal","predicador complexo","verb chain"],
    related: ["phrase-constituents","verb-system","complex-predicates","progressive-br-pt","object-pronouns","clitic-placement","personal-infinitive","valency-overview","causative-constructions"],
    intro: "Термін VP (verb phrase) описує дієслово разом із компонентами його предикатної структури. У португальській важливо відрізняти просту форму від складеного ланцюга: допоміжне дієслово (AUX) може поєднуватися з неособовою формою головного дієслова (MV) — інфінітивом, герундієм або дієприкметником. У деяких моделях це єдиний складений предикатор; в інших межа VP залежить від розташування аргументів і клітик.\n\nПорівняйте A Ana tem estudado (AUX + participle), vai comprar (AUX + infinitive), está a ler (PT-PT: estar + a + infinitive) і está lendo (PT-BR: estar + gerund). Вибір форми прогресиву — регіональна граматична відмінність, а не доказ різної базової структури. VP не слід автоматично ототожнювати з усім присудком: предикативні комплементи, деякі аргументи й клітики можуть аналізуватися як окремі складники клаузи.",
    formulas: [
      { label: "Складений предикатор", pattern: "AUX (+ SUBaux) + MV[infinitive / gerund / participle]", note: "Тип зв'язку й неособова форма залежать від конструкції: ter feito, estar fazendo, começar a fazer." },
      { label: "Зовнішня структура", pattern: "S + [VP / P] + ARGUMENTS + ADJUNCTS", note: "Схема для орієнтації, а не універсальна теорія меж VP." },
    ],
    formation: "Визначте лексичне головне дієслово, яке несе основне значення й зазвичай задає валентність; далі встановіть допоміжне, фазове або модальне дієслово та тип зв'язку з неособовою формою. У A Ana começou a ler o relatório começou вводить фазову конструкцію, a ler — інфінітивну частину, а o relatório є об'єктом ler. Не приписуйте об'єкт допоміжному дієслову лише тому, що він стоїть після всього ланцюга.",
    uses: [
      { title: "Допоміжне + дієприкметник", body: "ter/haver + participle утворює складні часово-аспектуальні форми; ser + participle може формувати пасив. Розрізняйте пасив дії та прикметниковий/результативний стан.", examples: [ex("A Ana tem estudado muito.", "Ана багато навчалася останнім часом."), ex("O relatório foi aprovado ontem.", "Звіт учора затвердили."), ex("A porta está fechada.", "Двері зачинені.")] },
      { title: "Фазові, модальні та інфінітивні ланцюги", body: "Після ir, poder, querer, começar, continuar, acabar та інших дієслів може стояти інфінітив із прийменником або без нього. Не всі такі дієслова є допоміжними в однаковому теоретичному сенсі.", examples: [ex("Vou comprar o bilhete.", "Я збираюся купити квиток."), ex("Ela começou a trabalhar.", "Вона почала працювати."), ex("Podemos resolver o problema.", "Ми можемо розв'язати проблему.")] },
      { title: "Прогресив: PT-PT та PT-BR", body: "Для нейтрального прогресивного значення PT-PT типово використовує estar a + infinitive, а PT-BR — estar + gerund. Не переносіть один шаблон на всі контексти.", examples: [ex("Estou a ler o livro.", "Я зараз читаю книжку.", { variety: "PT" }), ex("Estou lendo o livro.", "Я зараз читаю книжку.", { variety: "BR" })] },
      { title: "Клітики в ланцюгах", body: "Позиція займенникового клітика залежить від різновиду, регістру, тригерів проклізи та типу ланцюга. У PT-PT можливі прикріплення до інфінітива або підняття до скінченного дієслова за певних умов; у PT-BR розмовне розміщення часто відрізняється.", examples: [ex("Vou dizer-te a verdade.", "Я скажу тобі правду.", { variety: "PT" }), ex("Não te vou dizer nada.", "Я тобі нічого не скажу.", { variety: "PT" }), ex("Eu vou te dizer a verdade.", "Я скажу тобі правду.", { variety: "BR", register: "colloquial" })] },
      { title: "Аргументи головного дієслова", body: "У складеному предикаторі головне дієслово зазвичай визначає тип об'єкта або прийменникового комплемента: валентність не зникає через AUX.", examples: [ex("Ela quer comprar o livro.", "Вона хоче купити книжку."), ex("Ele gosta de ler à noite.", "Він любить читати ввечері.")] },
    ],
    examples: [ex("A Ana tem estudado português.", "Ана останнім часом вивчає португальську."), ex("O João vai entregar os documentos amanhã.", "Жуан завтра передасть документи."), ex("Não o devemos esquecer.", "Ми не повинні його забувати.", { variety: "PT" })],
    markers: ["grupo verbal","predicador","auxiliar","verbo principal","infinitivo","gerúndio","particípio","VP"],
    exceptions: "Статус VP залежить від моделі синтаксичного опису. Деякі граматики розглядають складений предикатор як єдиний VP; залежнісні моделі можуть описувати головне дієслово як аргумент допоміжного; плоска функційна розмітка може позначати AUX, MV та клітики окремо. Фазові, модальні й каузативні дієслова не завжди є «чистими» допоміжними. Результативний стан із estar + participle не автоматично тотожний пасиву дії.",
    mistakes: [
      mistake("Вважати estar a ler і estar lendo різними типами синтаксичної групи.", "Розрізняти регіональну форму прогресиву й загальну структуру предикатора.", "PT-PT і PT-BR використовують різні типові форми прогресиву."),
      mistake("Вважати, що AUX сам визначає всі додатки.", "Перевіряти валентність лексичного головного дієслова.", "У vai comprar o bilhete об'єкт пов'язаний із comprar."),
      mistake("Вважати позицію клітика однаковою в PT-PT і PT-BR.", "Позначати різновид, регістр і тригер проклізи.", "Клітичне розміщення чутливе до конструкції та різновиду."),
    ],
    ukrainian: "Українська також утворює складені дієслівні конструкції з фазовими, модальними та допоміжними дієсловами, але не має такого самого набору прогресивних форм і правил клітичного розміщення. Португальське дієслово може вимагати конкретного прийменника або форми інфінітива, які не слід калькувати з української.",
    brPt: "PT-PT зазвичай має estar a + infinitive, PT-BR — estar + gerund у прогресивному значенні. Позиція клітиків, особливо в ланцюгах AUX + infinitive, також відрізняється; регістр і синтаксичний тригер треба вказувати разом із прикладом.",
    regional: "Для африканських різновидів не узагальнюйте позицію клітика чи форму прогресиву за аналогією з PT-PT/PT-BR; потрібні локальні корпусні дані.",
    tables: [
      { caption: "Поширені типи дієслівного ланцюга", headers: ["Тип","Схема","Приклад"], rows: [["Перфект / складна форма","ter + participle","tem estudado"],["Прогресив PT-PT","estar a + infinitive","está a ler"],["Прогресив PT-BR","estar + gerund","está lendo"],["Фазова конструкція","começar a + infinitive","começou a trabalhar"],["Модальна конструкція","poder + infinitive","pode sair"]] },
      { caption: "Клітик: типові ілюстрації", headers: ["Різновид/контекст","Приклад","Примітка"], rows: [["PT-PT, енкліза до інфінітива","Vou dizer-te a verdade.","Позиція після інфінітива."],["PT-PT, тригер проклізи","Não te vou dizer nada.","Клітик перед скінченним AUX."],["PT-BR, розмовне","Eu vou te dizer a verdade.","Не переносити як універсальну письмову норму."]] },
    ],
    sources: [
      { label: "Eckhard Bick, Portuguese Syntax — 5. The function of verbal constituents", url: "https://www.linguateca.pt/Repositorio/Bick_Portuguese_Syntax3.pdf" },
      { label: "Linguagem.pt — Clitic placement and verb phrases", url: "https://linguagem.pt/en/gramatica/colocacao-pronominal/" },
      { label: "Barreiro et al. — Portuguese verbal compounds and clitic placement", url: "https://www.inf.pucrs.br/linatural/wordpress/wp-content/uploads/2018/09/123450050.pdf" },
    ],
  },
  {
    id: "prepositional-phrase", slug: "prepositional-phrase", category: "syntax",
    titleUk: "Прийменникова група (PP)", titlePt: "Grupo preposicional (GP)", titleEn: "Prepositional phrase",
    summary: "Прийменник і його комплемент: NP, займенник, інфінітивна чи підрядна клауза; аргументна та обставинна функції PP.",
    aliases: ["прийменникова група","prepositional phrase","PP","grupo preposicional","sintagma preposicional","GP"],
    related: ["phrase-constituents","prepositions-overview","government-overview","argument-vs-adjunct","noun-phrase","verb-phrase","adjective-government"],
    intro: "Прийменникова група (PP; grupo/sintagma preposicional, GP) організована навколо прийменника, який вводить комплемент. Найчастіше це NP (com a minha irmã), але можливі займенник (sobre você), інфінітивна конструкція (de ler na cama) і в окремих випадках скінченна клауза (sem que o soubesse).\n\nPP — категорія форми, а не одна синтаксична функція. Вона може бути аргументом, вибраним дієсловом (gostar de música), іменником (discussão sobre política) або прикметником (orgulhoso do filho); може бути вільною обставиною (trabalhou em Lisboa) або модифікувати іменник (o livro de história).\n\nУ деяких залежнісних моделях прийменник вважають вершиною PP, а його комплемент — залежним аргументом. Інші граматики інакше визначають головний елемент або трактують частину прийменникових маркерів як підрядники. Тут використовується практична схема P + complement із застереженням щодо теорії.",
    formulas: [
      { label: "Внутрішня будова PP", pattern: "PP → P + COMPLEMENT", note: "Комплементом може бути NP, займенник, інфінітивна/скінченна клауза або інший дозволений клас." },
      { label: "Зовнішні функції", pattern: "PP → ARGUMENT / ADJUNCT / NP-MODIFIER / AP-COMPLEMENT", note: "Функцію визначає конструкція, а не сам прийменник." },
    ],
    formation: "Знайдіть прийменник і визначте, що він вводить. У com a minha irmã комплемент — NP a minha irmã; у sem dizer nada — інфінітивна конструкція. Далі встановіть, який елемент на вищому рівні ліцензує PP: дієслово, іменник, прикметник або сама клауза як вільну обставину. Контракції do, da, no, na, ao, à — форми прийменника з артиклем, а не окремі типи PP.",
    uses: [
      { title: "PP як аргумент дієслова", body: "Деякі дієслова лексично вибирають прийменник і тип комплемента. Такий компонент не можна довільно замінювати іншим прийменником.", examples: [ex("Gosto de música.", "Я люблю музику."), ex("Precisamos de ajuda.", "Нам потрібна допомога."), ex("Ela confia em si própria.", "Вона довіряє собі.")] },
      { title: "PP як аргумент іменника або прикметника", body: "Віддієслівні та інші іменники можуть мати власне керування; прикметники також можуть вибирати PP. Вивчайте такі поєднання разом із лексемою.", examples: [ex("a discussão sobre política", "дискусія про політику"), ex("a confiança em si próprio", "довіра до себе"), ex("orgulhoso do filho", "гордий сином")] },
      { title: "PP як вільна обставина", body: "PP може додавати місце, час, шлях, спосіб або супровід, не будучи вибраною конкретним предикатом. Але «місце» саме по собі не означає adjunct: morar em Lisboa тісніше пов'язує локатив із предикатом, ніж trabalhar em Lisboa у типовому прочитанні.", examples: [ex("A Ana trabalhou em Lisboa ontem.", "Ана вчора працювала в Лісабоні."), ex("Passeámos pelo centro.", "Ми прогулялися центром."), ex("Vou com a minha irmã.", "Я йду з моєю сестрою.")] },
      { title: "PP усередині NP або AP", body: "Група може бути залежним компонентом іменника чи прикметника. Не всі післяіменникові PP є вільними означеннями: деякі є аргументами іменника.", examples: [ex("o livro de história", "книжка з історії"), ex("uma casa com jardim", "будинок із садом"), ex("difícil de explicar", "важко пояснити")] },
      { title: "Комплемент PP не обмежений іменником", body: "Після прийменника можливі займенники, інфінітивні та підрядні конструкції. Не плутайте прийменник із підрядним сполучником: аналіз конструкцій із que залежить від структури комплемента.", examples: [ex("Discutiram sobre você.", "Вони дискутували про тебе."), ex("Gosto de ler na cama.", "Я люблю читати в ліжку."), ex("Saiu sem que o víssemos.", "Він/вона пішов/пішла, не давши нам його/її побачити.")] },
    ],
    examples: [ex("A Ana pôs o livro na mesa.", "Ана поклала книжку на стіл."), ex("O livro de história está na mesa.", "Книжка з історії лежить на столі."), ex("Sem dizer nada, saiu da sala.", "Нічого не сказавши, він/вона вийшов/вийшла з кімнати.")],
    markers: ["grupo preposicional","sintagma preposicional","preposição","complemento da preposição","PP","GP"],
    exceptions: "У різних синтаксичних школах PP описують як екзоцентричну/кататактичну групу або інакше визначають її вершину. Не кожна форма a + NP є звичайним PP-комплементом: персональне a перед прямим додатком та окремі маркери мають спеціальні аналізи. Не кожна PP є обставиною: функція може бути об'єктною, аргументною, предикативною або внутрішньоіменниковою.",
    mistakes: [
      mistake("Вважати кожну PP обставиною місця чи способу.", "Визначати, чи PP вибрана дієсловом, іменником або прикметником.", "PP може бути аргументом, комплементом або вільним модифікатором."),
      mistake("Перекладати прийменник лише за одним українським відповідником.", "Вивчати прийменник у конкретній рамці та з її значенням.", "Один прийменник має різні просторові, часові й абстрактні функції."),
      mistake("Вважати, що після прийменника може стояти тільки іменник.", "Перевіряти займенникові, інфінітивні й підрядні комплементи.", "Португальські PP допускають кілька категорій комплемента."),
    ],
    ukrainian: "Українська часто виражає відношення відмінком, тоді як португальська використовує прийменник і фіксовану лексичну рамку. Переклад «довіряти собі» не підказує автоматично confia em si; прийменник треба засвоювати разом із дієсловом, іменником або прикметником.",
    brPt: "Базова структура PP спільна для PT-BR і PT-PT. Відмінності в керуванні, частотності та окремих займенникових формах треба фіксувати для конкретної лексеми; ця сторінка не оголошує універсальних регіональних відмінностей без джерел.",
    regional: "Приклади подано як загальнопортугальські. Для регіональних відмінностей у керуванні потрібні окремі корпусні підтвердження.",
    tables: [
      { caption: "Тип комплемента прийменника", headers: ["Тип","Приклад","Комплемент"], rows: [["NP","com a minha irmã","іменникова група"],["Займенник","sobre você","займенник"],["Інфінітивна конструкція","de ler na cama","інфінітивна клауза/група"],["Скінченна клауза","sem que o víssemos","підрядна клауза"]] },
      { caption: "Різні функції PP", headers: ["Приклад","Функція PP"], rows: [["gostar de música","аргумент дієслова"],["discussão sobre política","комплемент іменника"],["orgulhoso do filho","комплемент прикметника"],["trabalhou em Lisboa","вільна локативна обставина у типовому контексті"],["o livro de história","залежний компонент NP"]] },
    ],
    sources: [
      { label: "Eckhard Bick, Portuguese Syntax — 6.3 Prepositional phrases", url: "https://edu.visl.dk/visl/pt/info/syntaxmanual_6.html" },
      { label: "Portuguese Syntactic Annotation — PP projections", url: "https://www.tycho.iel.unicamp.br/manual/4-prepositional-phrases/4-1-pp-functions.html" },
    ],
  },
];
