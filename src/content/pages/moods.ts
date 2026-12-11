import type { GrammarPage } from "../types";
import { ex, mistake } from "../helpers";

export const pages: GrammarPage[] = [
  {
    "id": "indicative-vs-subjunctive",
    "slug": "indicative-vs-subjunctive",
    "category": "moods",
    "titleUk": "Indicativo vs conjuntivo: як обрати спосіб",
    "titlePt": "Indicativo vs conjuntivo",
    "titleEn": "Indicative vs subjunctive",
    "summary": "Поглиблений контраст indicativo та conjuntivo: ствердження, модальність, заперечення, відносні й часові підрядні та різновиди португальської.",
    "aliases": [
      "індикатив кон'юнктив",
      "subjuntivo",
      "indicativo vs conjuntivo",
      "indicativo vs subjuntivo",
      "дійсний спосіб",
      "вибір способу"
    ],
    "related": [
      "subjunctive-overview",
      "subjunctive-logic",
      "subjunctive-triggers",
      "subjunctive-not"
    ],
    "intro": "У португальській indicativo і conjuntivo (у PT-BR також звично subjuntivo) — це не просто «факт проти сумніву». Спосіб показує, як мовець оформлює пропозицію: стверджує її, подає як відому, бажає, оцінює, ставить під сумнів, задає мету або розглядає як можливу чи ще не здійснену.\n\nПорівняйте: Sei que ele está em casa — я подаю «він удома» як факт; Quero que ele esteja em casa — я хочу цього, але не стверджую його присутність. У É pena que ele esteja tão longe ситуація може бути цілком реальною: conjuntivo зумовлений оцінкою, а не неправдивістю.\n\nТермінологія різниться: у Португалії частіше кажуть conjuntivo, у Бразилії — subjuntivo. Граматичний принцип спільний, але розмовні частотності й окремі регіональні реалізації не завжди однакові.",
    "formulas": [
      {
        "label": "Пропозицію стверджують",
        "pattern": "Vfact + que + Vind",
        "note": "sei que, vejo que, é verdade que + indicativo."
      },
      {
        "label": "Пропозиція залежить від волі або оцінки",
        "pattern": "Vvolition/eval/doubt + que + Vconj",
        "note": "quero que, é pena que, duvido que + conjuntivo."
      },
      {
        "label": "Умова або майбутня часова перспектива",
        "pattern": "se / quando + futuro do conjuntivo",
        "note": "se vier, quando tiver tempo — окрема майбутня форма, не presente do conjuntivo."
      }
    ],
    "formation": "Вибір способу починається з аналізу головної конструкції, а не з механічного списку слів. Стверджувальне achar que, pensar que, acreditar que зазвичай поєднується з indicativo; заперечене não acho que часто вводить conjuntivo, бо пропозиція вже не подається як прийняте твердження.\n\nНе переносіть іспанську модель на португальську: іспанське no creo que venga і португальське não acho que venha схожі, але в ствердженні португальське acho que vem зазвичай зберігає indicativo.\n\nВідрізняйте presente do conjuntivo (espero que venha) від futuro do conjuntivo (quando vier, se vier). Обидві форми належать до conjuntivo, але працюють у різних синтаксичних середовищах.",
    "uses": [
      {
        "title": "Знання й воля: факт проти бажаної ситуації",
        "body": "Мінімальна пара. Зміст підрядної частини близький, але головне речення виконує різну мовленнєву дію.",
        "examples": [
          {
            "pt": "Sei que ele está em casa.",
            "uk": "Я знаю, що він удома."
          },
          {
            "pt": "Quero que ele esteja em casa.",
            "uk": "Я хочу, щоб він був удома."
          },
          {
            "pt": "Sabemos que a reunião começa às nove.",
            "uk": "Ми знаємо, що зустріч починається о дев'ятій."
          },
          {
            "pt": "Espero que a reunião comece às nove.",
            "uk": "Сподіваюся, що зустріч почнеться о дев'ятій."
          }
        ]
      },
      {
        "title": "Сприйняття й повідомлення",
        "body": "Ver, notar, ouvir і dizer у стверджувальних конструкціях часто подають зміст як спостережувану або повідомлену інформацію.",
        "examples": [
          {
            "pt": "Vejo que estás cansado.",
            "uk": "Бачу, що ти втомився.",
            "variety": "PT"
          },
          {
            "pt": "Nota-se que a situação mudou.",
            "uk": "Помітно, що ситуація змінилася."
          },
          {
            "pt": "Disseram-me que o comboio chega às seis.",
            "uk": "Мені сказали, що потяг прибуває о шостій.",
            "variety": "PT"
          }
        ]
      },
      {
        "title": "Стверджувана думка й заперечена думка",
        "body": "Афірмативні achar que, pensar que, acreditar que зазвичай беруть indicativo. Заперечення часто знімає ствердження пропозиції й сприяє conjuntivo.",
        "examples": [
          {
            "pt": "Acho que ela tem razão.",
            "uk": "Думаю, вона має рацію."
          },
          {
            "pt": "Não acho que ela tenha razão.",
            "uk": "Не думаю, що вона має рацію."
          },
          {
            "pt": "Penso que o plano funciona.",
            "uk": "Вважаю, що план працює."
          },
          {
            "pt": "Não penso que o plano funcione.",
            "uk": "Не вважаю, що план працює."
          }
        ]
      },
      {
        "title": "Оцінка й емоція",
        "body": "Conjuntivo можливий навіть тоді, коли ситуація відома й реальна: головна частина оцінює її, а не стверджує її як новий факт.",
        "examples": [
          {
            "pt": "É verdade que ele mora aqui.",
            "uk": "Правда, що він тут живе."
          },
          {
            "pt": "É pena que ele more tão longe.",
            "uk": "Шкода, що він живе так далеко."
          },
          {
            "pt": "Fico contente que tenhas vindo.",
            "uk": "Я радий, що ти прийшов.",
            "variety": "PT"
          },
          {
            "pt": "É importante que todos participem.",
            "uk": "Важливо, щоб усі взяли участь."
          }
        ]
      },
      {
        "title": "Сумнів і можливість",
        "body": "Сумнів, заперечена впевненість і деякі безособові оцінки типово вводять conjuntivo. Не кожне слово зі значенням можливості має однакове керування.",
        "examples": [
          {
            "pt": "Duvido que ele saiba a resposta.",
            "uk": "Сумніваюся, що він знає відповідь."
          },
          {
            "pt": "É possível que chova amanhã.",
            "uk": "Можливо, завтра буде дощ."
          },
          {
            "pt": "Não é certo que eles possam vir.",
            "uk": "Не певно, що вони зможуть прийти."
          }
        ]
      },
      {
        "title": "Відносні речення: ідентифікований об'єкт чи пошук",
        "body": "Indicativo типовий, коли мовець описує конкретний референт. Conjuntivo природний, коли об'єкт шукають за умовою або його існування не стверджується. Це діагностика, а не механічна заборона інших форм.",
        "examples": [
          {
            "pt": "Procuro o livro que está na mesa.",
            "uk": "Шукаю конкретну книжку, яка лежить на столі."
          },
          {
            "pt": "Procuro um livro que esteja em ucraniano.",
            "uk": "Шукаю книжку, яка була б українською."
          },
          {
            "pt": "Conheço alguém que fala japonês.",
            "uk": "Я знаю людину, яка розмовляє японською."
          },
          {
            "pt": "Preciso de alguém que fale japonês.",
            "uk": "Мені потрібна людина, яка розмовляла б японською."
          }
        ]
      },
      {
        "title": "Часові підрядні й майбутня перспектива",
        "body": "Після quando і assim que вибір залежить від звичного/встановленого сценарію або від очікуваної майбутньої події. У відкритих майбутніх умовах після se вживається futuro do conjuntivo.",
        "examples": [
          {
            "pt": "Quando tenho tempo, leio.",
            "uk": "Коли маю час, читаю."
          },
          {
            "pt": "Quando tiver tempo, leio o relatório.",
            "uk": "Коли матиму час, прочитаю звіт."
          },
          {
            "pt": "Ligo-te assim que chegar.",
            "uk": "Я тобі зателефоную, щойно прибуду.",
            "variety": "PT"
          },
          {
            "pt": "Se vieres cedo, jantamos juntos.",
            "uk": "Якщо прийдеш рано, повечеряємо разом.",
            "variety": "PT"
          }
        ]
      },
      {
        "title": "Мета й умова",
        "body": "Para que вводить мету з conjuntivo; за однакового підмета зазвичай використовується para + infinitivo. Умова se має власні часові моделі.",
        "examples": [
          {
            "pt": "Explico devagar para que todos entendam.",
            "uk": "Пояснюю повільно, щоб усі зрозуміли."
          },
          {
            "pt": "Estudo para passar no exame.",
            "uk": "Я навчаюся, щоб скласти іспит."
          },
          {
            "pt": "Se chover, ficamos em casa.",
            "uk": "Якщо піде дощ, залишимося вдома."
          },
          {
            "pt": "Se chover amanhã, ficaremos em casa.",
            "uk": "Якщо завтра піде дощ, ми залишимося вдома."
          }
        ]
      },
      {
        "title": "Поступка: embora",
        "body": "Embora нормативно поєднується з conjuntivo. Відрізняйте його від іспанського aunque, де вибір способу має інший розподіл.",
        "examples": [
          {
            "pt": "Embora esteja cansado, vou trabalhar.",
            "uk": "Хоча я втомився, піду працювати."
          },
          {
            "pt": "Embora chova, o evento realiza-se.",
            "uk": "Хоч і дощитиме, захід відбудеться.",
            "variety": "PT"
          }
        ]
      }
    ],
    "examples": [
      {
        "pt": "É claro que precisas de ajuda.",
        "uk": "Ясно, що тобі потрібна допомога.",
        "variety": "PT"
      },
      {
        "pt": "É melhor que peças ajuda.",
        "uk": "Краще тобі попросити допомоги.",
        "variety": "PT"
      },
      {
        "pt": "Talvez ele venha mais tarde.",
        "uk": "Можливо, він прийде пізніше."
      },
      {
        "pt": "Não acredito que seja verdade.",
        "uk": "Не вірю, що це правда."
      },
      {
        "pt": "Quando souber, digo-te.",
        "uk": "Коли дізнаюся, скажу тобі.",
        "variety": "PT"
      }
    ],
    "markers": [
      "sei que + indicativo",
      "é verdade que + indicativo",
      "acho que + indicativo",
      "não acho que + conjuntivo",
      "quero que + conjuntivo",
      "é pena que + conjuntivo",
      "talvez + conjuntivo",
      "quando / se + futuro do conjuntivo"
    ],
    "exceptions": "Talvez зазвичай поєднується з conjuntivo (talvez venha); indicativo можливий у певних контекстах, коли мовець подає припущення майже як твердження, але це не базова модель.\n\nSe у відкритій майбутній умові: Se vier, falamos — futuro do conjuntivo, не presente do conjuntivo. Не плутайте це з умовою нереального/контрфактичного типу: Se viesse, falaríamos.\n\nПісля embora в стандартній моделі — conjuntivo. Не переносіть сюди варіанти іспанського aunque. У відносних реченнях вибір залежить від того, чи референт конкретний і стверджений, чи шуканий/неідентифікований.",
    "mistakes": [
      {
        "wrong": "Quero que tu vens.",
        "right": "Quero que tu venhas.",
        "why": "Querer que виражає волю щодо окремої ситуації й типово вимагає conjuntivo."
      },
      {
        "wrong": "Sei que ele esteja doente.",
        "right": "Sei que ele está doente.",
        "why": "Saber que у ствердженні подає пропозицію як відомий факт, тому очікуваний indicativo."
      },
      {
        "wrong": "Acho que seja tarde. (як нейтральне ствердження)",
        "right": "Acho que é tarde.",
        "why": "Афірмативне achar que зазвичай поєднується з indicativo. Не копіюйте іспанське creo que-керування механічно."
      },
      {
        "wrong": "Quando terei tempo, telefono-te. (звичайна майбутня часова підрядна)",
        "right": "Quando tiver tempo, telefono-te.",
        "why": "У часовій підрядній про очікувану майбутню подію використовується futuro do conjuntivo."
      },
      {
        "wrong": "Embora está cansado, continua a trabalhar.",
        "right": "Embora esteja cansado, continua a trabalhar.",
        "why": "Embora у стандартній португальській керує conjuntivo."
      }
    ],
    "ukrainian": "Українська не має такого самого продуктивного морфологічного розподілу способів у підрядних реченнях. Часто переклад розрізняє що і щоб, тоді як у португальській той самий que може вводити indicativo або conjuntivo: Sei que vem / Quero que venha.\n\nНе шукайте прямого відповідника в українському умовному способі. Спочатку визначте, чи португальська конструкція стверджує пропозицію, виражає волю/оцінку, вводить мету, час або умову. Окремо пам'ятайте, що quando tiver і se vier — futuro do conjuntivo, а не український умовний.",
    "brPt": "Терміни: PT-PT — conjuntivo; PT-BR — subjuntivo. Базова граматична опозиція спільна. У стандартному PT-BR: Quero que você venha amanhã. У деяких розмовних різновидах Бразилії засвідчене й Quero que você vem amanhã — indicativo в позиції, де традиційна стандартна модель очікує subjuntivo. Це не нейтральна писемна норма; частотність і прийнятність залежать від регіону, соціального середовища та регістру. Не переносіть цей варіант на всю Бразилію або на PT-PT.",
    "regional": "Писемні стандарти Португалії та Бразилії мають спільний базовий розподіл indicativo / conjuntivo. Розрізняються насамперед термінологія, окремі частотності та розмовні реалізації. Ангольські й мозамбіцькі норми також не слід автоматично зводити до PT-BR: для регіональних тверджень потрібні окремі джерела.",
    "depth": "high",
    "status": "review",
    "reviewedAt": "2026-12-10",
    "sources": [
      {
        "label": "Rui Marques (2024) — A unitary account of indicative/subjunctive mood choice",
        "url": "https://www.degruyterbrill.com/document/doi/10.1515/probus-2024-2007/html",
        "note": "Академічний аналіз семантичного вибору способу в європейській португальській і варіантності в інших різновидах."
      },
      {
        "label": "Portuguese: An Essential Grammar, 2nd ed. — Future subjunctive",
        "url": "https://faculdadeplus.edu.br/site/wp-content/uploads/2020/04/Portuguese-Essential-Grammar.pdf",
        "note": "Парадигма та типові контексти futuro do conjuntivo після se, quando, enquanto, logo que й assim que."
      }
    ],
    "tables": [
      {
        "caption": "Що робить головне речення з пропозицією",
        "headers": [
          "Операція",
          "Типовий спосіб",
          "Приклад"
        ],
        "rows": [
          [
            "стверджує як факт",
            "indicativo",
            "sei que está"
          ],
          [
            "сприймає / повідомляє",
            "indicativo",
            "vejo que chove"
          ],
          [
            "хоче / вимагає",
            "conjuntivo",
            "quero que esteja"
          ],
          [
            "оцінює / викликає емоцію",
            "conjuntivo",
            "é pena que venha"
          ],
          [
            "сумнівається",
            "conjuntivo",
            "duvido que saiba"
          ],
          [
            "шукає невизначений референт",
            "conjuntivo",
            "procuro alguém que fale"
          ]
        ]
      },
      {
        "caption": "Presente чи futuro do conjuntivo",
        "headers": [
          "Контекст",
          "Форма",
          "Приклад"
        ],
        "rows": [
          [
            "Бажання / оцінка тепер або майбутнє",
            "presente",
            "Espero que venha."
          ],
          [
            "Відкрита майбутня умова",
            "futuro",
            "Se vier, aviso."
          ],
          [
            "Майбутня часова підрядна",
            "futuro",
            "Quando chegar, telefono."
          ],
          [
            "Нереальна умова теперішнього",
            "imperfeito",
            "Se viesse, falaria."
          ]
        ]
      }
    ]
  },
  {
    id: "subjunctive-overview",
    slug: "subjunctive",
    category: "moods",
    titleUk: "Conjuntivo / Subjuntivo",
    titlePt: "Conjuntivo",
    titleEn: "Subjunctive overview",
    summary: "Термінологія PT-PT / PT-BR і система форм.",
    aliases: [
      "кон'юнктив",
      "суб'юнктив",
      "subjuntivo",
      "conjuntivo",
      "modo conjuntivo",
      "modo subjuntivo",
    ],
    related: [
      "presente-subjuntivo",
      "futuro-subjuntivo",
      "indicative-vs-subjunctive",
      "imperfeito-subjuntivo",
      "subjunctive-logic",
    ],
    intro:
      "Кон'юнктив — модально маркований спосіб, який часто подає ситуацію як нестверджену, бажану, можливу, оцінену, сумнівну або залежну від умови. У європейській граматичній традиції його називають **conjuntivo**, у бразильській — **subjuntivo**. Це той самий спосіб, не дві різні системи. У цьому довіднику вживаються обидва терміни.\n\nСистема має три прості часи й три складені:\n\nпрості — *presente*, *pretérito imperfeito*, *futuro*\nскладені — *pretérito perfeito* (`tenha feito`), *mais-que-perfeito* (`tivesse feito`), *futuro composto* (`tiver feito`)\n\nМайбутній кон'юнктив — окрема форма, продуктивна в португальських конструкціях із відкритою майбутньою умовою та часовими підрядними; її не слід зводити до «відтінку» presente do conjuntivo. Їй присвячена окрема стаття.\n\nКон'юнктив рідко стоїть у незалежному реченні (`Talvez venha`, `Oxalá corra bem`, побажання). Його типове місце — підрядне.",
    formulas: [
      {
        label: "Ядро підрядного",
        pattern: "Vmatrix + que + Vconj",
        note: "Час кон'юнктива залежить від часу головного й від часової перспективи підрядного.",
      },
    ],
    formation:
      "Кожен час має власну основу:\n\n**Presente** — від 1-ї особи однини теперішнього індикатива (`falo` → `fale`; `ouço` → `ouça`), з окремими суплетивними основами (`seja`, `vá`, `saiba`).\n\n**Imperfeito** — від 3-ї особи множини pretérito perfeito (`falaram` → `falasse`; `foram` → `fosse`; `disseram` → `dissesse`).\n\n**Futuro** — для правильних збігається з особовим інфінітивом; для неправильних — та сама основа 3-ї множини pretérito (`forem`, `tiverem`, `disserem`).\n\nСкладені: `ter` у відповідному часі кон'юнктива + дієприкметник.",
    uses: [
      {
        title: "Карта часів кон'юнктива",
        body: "Presente — не-факт, одночасний або наступний відносно теперішнього / майбутнього головного: `quero que venhas`, `é pena que esteja doente`.\n\nImperfeito — не-факт відносно минулого головного, ввічливість, контрфакт: `queria que viesses`, `se eu soubesse`.\n\nFuturo — відкрита майбутня умова або час: `se vier`, `quando chegares`.\n\nСкладені додають передування: `espero que tenha chegado`, `se tivesse sabido`, `quando tiver acabado`.",
        examples: [
          ex("Espero que estejas bem.", "Сподіваюся, ти в порядку."),
          ex("Esperava que estivesses bem.", "Я сподівався, що ти в порядку."),
          ex("Quando estiveres bem, ligas.", "Як будеш у порядку, зателефонуй."),
        ],
      },
      {
        title: "Незалежні вживання",
        body: "Обмежений набір: `talvez`, `oxalá`, `tomara que`, побажання `Que venhas cedo!`, поступка в девізах. Не робіть із цього «вільний кон'юнктив у будь-якому реченні».",
        examples: [
          ex("Talvez chova amanhã.", "Можливо, завтра дощитиме."),
          ex("Oxalá corra tudo bem.", "Хай усе мине добре."),
          ex("Que te corra bem a entrevista!", "Нехай співбесіда пройде добре!"),
        ],
      },
      { title: "Вибір часу: не лише «теперішній / минулий»", body: "Час кон'юнктива визначає часову перспективу підрядної ситуації щодо точки відліку, а не просто час головного дієслова. `Espero que tenha chegado` позначає передування до моменту сподівання, `esperava que tivesse chegado` — передування до минулої точки відліку, а `quando tiveres acabado` — завершення до майбутньої точки. Отже, складена форма кодує не «більшу невпевненість», а часовий зв'язок.", examples: [ex("Espero que tenha chegado bem.", "Сподіваюся, ти добре доїхав/доїхала."), ex("Esperava que tivesses chegado antes.", "Я сподівався/сподівалася, що ти приїдеш раніше."), ex("Quando tiveres acabado, avisa-me.", "Коли закінчиш, повідом мені.")] },
    ],
    examples: [
      ex("Não creio que ele saiba.", "Не вірю, що він знає."),
      ex("Embora faça frio, saímos.", "Хоч і холодно, ми виходимо."),
      ex("Se eu fosse a ti, esperava.", "На твоєму місці я б зачекав."),
      ex("Quando eu for a Lisboa, aviso.", "Коли поїду до Лісабона, попереджу."),
    ],
    markers: ["que + conj.", "para que", "embora", "talvez", "se + fut. conj.", "quando + fut. conj."],
    exceptions:
      "Немає «кон'юнктива минулої події як факту». `Quando eu era criança` — індикатив. Кон'юнктив з’являється не тому, що дія «незавершена», а тому, що пропозиція не стверджується.",
    mistakes: [
      mistake(
        "Talvez ele vem amanhã.",
        "Talvez ele venha amanhã.",
        "`talvez` часто поєднується з кон'юнктивом у стандартному описі; індикатив також засвідчений у деяких різновидах і контекстах, особливо коли висловлення наближається до ствердження.",
      ),
      mistake(
        "Quando eu vou, ligo.",
        "Quando eu for, ligo. / Quando eu vou, ligo.",
        "Перше (`for`) — конкретна майбутня подія з невідомим моментом. Друге (`vou`) — звичка. Не змішуйте.",
      ),
    ],
    ukrainian:
      "Не перекладайте кон'юнктив українським умовним (`прийшов би`) за замовчуванням. `Quero que venhas` — це `хочу, щоб ти прийшов`, не `хочу, щоб ти прийшов би`. Умовний з’являється в контрфакті: `se eu soubesse` ≈ `якби я знав`.",
    brPt:
      "Назва способу: *conjuntivo* (PT-PT, PALOP, академічна Європа) vs *subjuntivo* (PT-BR). Форми збігаються. Різниця в частоті деяких тригерів і в розмовному униканні кон'юнктива в BR — див. окремі сторінки часів.",
    regional:
      "В Анголі й Мозамбіку шкільна традиція ближча до європейської (термін *conjuntivo*). У Бразилії підручники пишуть *subjuntivo*.",
    tables: [
      {
        caption: "Часи кон'юнктива (ядро ser / falar)",
        headers: ["Час", "falar (3 sg)", "ser (3 sg)", "Типове значення"],
        rows: [
          ["presente", "fale", "seja", "не-факт тепер / далі"],
          ["imperfeito", "falasse", "fosse", "минуле / контрфакт"],
          ["futuro", "falar", "for", "відкрите майбутнє після quando/se"],
          ["perf. composto", "tenha falado", "tenha sido", "передування відносно теперішнього"],
          ["m.-q.-perf.", "tivesse falado", "tivesse sido", "передування / контрфакт минулого"],
          ["fut. composto", "tiver falado", "tiver sido", "передування в майбутньому"],
        ],
      },
    ],
  },
  {
    id: "presente-subjuntivo",
    slug: "presente-subjuntivo",
    category: "moods",
    titleUk: "Presente do conjuntivo",
    titlePt: "Presente do conjuntivo",
    titleEn: "Present subjunctive",
    summary: "Утворення й основні вживання.",
    aliases: [
      "теперішній кон'юнктив",
      "que eu seja",
      "presente do subjuntivo",
      "presente do conjuntivo",
    ],
    related: ["subjunctive-triggers", "imperfeito-subjuntivo", "imperative-negative", "subjunctive-overview"],
    intro:
      "Теперішній кон'юнктив — найчастотніша форма способу. Вона стоїть після волі, оцінки, мети, сумніву, допустовості, коли головне речення в теперішньому або майбутньому, а підрядна ситуація не стверджується як факт.\n\nФорма також будує **заперечний імператив** усіх осіб і **стверджувальний імператив** `você` / `nós` / `vocês`.",
    formulas: [
      {
        label: "Підрядне після теперішнього головного",
        pattern: "Vpres + que + Vconj.pres",
        note: "Quero que venhas. É importante que estejas.",
      },
      {
        label: "Заперечний імператив",
        pattern: "NEG + Vconj.pres",
        note: "Não fales. Não fale. Não falemos.",
      },
    ],
    formation:
      "Регулярне правило: взяти 1-шу особу однини *presente do indicativo*, відкинути `-o`, додати закінчення «протилежної» дієвідміни.\n\n`-ar`: `fale, fales, fale, falemos, faleis, falem`\n`-er` / `-ir`: `coma, comas, coma, comamos, comais, comam`; `parta, partas, parta, partamos, partais, partam`\n\nТому `ouço` → `ouça`, `peço` → `peça`, `meço` → `meça`, `perco` → `perca`: основа вже чергується в індикативі.\n\nОрфографія: `ficar` → `fique`; `pagar` → `pague`; `começar` → `comece`; `averiguar` → `averigue`.\n\nСуплетивні / особливі основи треба знати як список: `ser` → `seja`; `estar` → `esteja`; `ir` → `vá`; `haver` → `haja`; `saber` → `saiba`; `dar` → `dê`; `querer` → `queira`; `poder` → `possa`; `ver` → `veja`; `vir` → `venha`; `ter` → `tenha`; `pôr` → `ponha`; `fazer` → `faça`; `dizer` → `diga`; `trazer` → `traga`; `caber` → `caiba`.\n\n`ir` у множині: `vamos, vades, vão`. `dar`: `dê, dês, dê, demos, deis, dêem`.",
    uses: [
      {
        title: "Воля, прохання, заборона",
        body: "`querer que`, `pedir que`, `exigir que`, `proibir que`, `sugerir que`, `recomendrar que`, `deixar que`.",
        examples: [
          ex("Peço que esperes um pouco.", "Прошу тебе трохи зачекати."),
          ex("Não quero que saias sozinha.", "Не хочу, щоб ти виходила сама."),
          ex("O médico recomenda que descanse.", "Лікар рекомендує, щоб він / ви відпочили."),
        ],
      },
      {
        title: "Оцінка й безособові вирази",
        body: "`é bom que`, `é importante que`, `é pena que`, `é melhor que`, `é preciso que`, `é possível que`, `faz falta que`. Узагальнення без `que` йде інфінітивом: `é preciso esperar`.",
        examples: [
          ex("É importante que estejas presente.", "Важливо, щоб ти був присутній."),
          ex("É pena que não possas vir.", "Шкода, що не можеш прийти."),
          ex("Pode ser que chova.", "Може бути, що дощитиме."),
        ],
      },
      {
        title: "Сумнів, заперечення факту",
        body: "`duvidar que`, `não crer que`, `não pensar que`, `não é verdade que`, `negar que`.",
        examples: [
          ex("Duvido que ele saiba disso.", "Сумніваюся, що він це знає."),
          ex("Não creio que seja tão simples.", "Не вірю, що це так просто."),
        ],
      },
      {
        title: "Мета й допустовість",
        body: "`para que`, `a fim de que`; `embora`, `mesmo que`, `ainda que`, `por mais que`.",
        examples: [
          ex("Falo devagar para que percebas.", "Говорю повільно, щоб ти зрозумів."),
          ex("Embora esteja cansada, continua.", "Хоч вона стомлена, продовжує."),
        ],
      },
      {
        title: "Перед подією, яка ще не сталася",
        body: "`antes que`, `até que` (поки ще не), `sem que`. Для *майбутньої відкритої* події після `quando` / `assim que` потрібен не presente, а **futuro do conjuntivo**.",
        examples: [
          ex("Sai antes que chova.", "Виходь, поки не почався дощ."),
          ex("Espera até que eu ligue.", "Чекай, доки я не зателефоную."),
        ],
      },
    ],
    examples: [
      ex("Talvez ele não queira falar.", "Можливо, він не хоче говорити."),
      ex("Oxalá não faça tanto calor.", "Хай не буде так спекотно."),
      ex("Procuro alguém que saiba ucraniano.", "Шукаю когось, хто знав би українську."),
      ex("Não há quem o substitua.", "Немає кому його замінити."),
    ],
    markers: [
      "quero que",
      "é importante que",
      "para que",
      "embora",
      "talvez",
      "antes que",
      "duvido que",
      "não acho que",
    ],
    exceptions:
      "Після `quando`, `se`, `assim que`, `logo que` у значенні *конкретної майбутньої* події — futuro do conjuntivo (`quando vier`), не presente (`quando venha`). `quando venha` можливе в інших значеннях (байдужість, «хай коли», відносне), але не як нейтральне «коли він прийде, зробимо X».\n\n`caso` навпаки часто бере саме presente: `caso chova`.",
    mistakes: [
      mistake(
        "Quero que tu vais.",
        "Quero que tu vás.",
        "`ir` у presente do conjuntivo: `vá, vás, vá, vamos, vades, vão`.",
      ),
      mistake(
        "Quando ele chegue, começamos.",
        "Quando ele chegar, começamos.",
        "Для майбутньої події після `quando` та споріднених сполучників португальська часто використовує futuro do conjuntivo: `quando eu chegar`. Водночас вибір способу залежить від часової та модальної структури речення; не ототожнюйте це механічно з іспанською.",
      ),
      mistake(
        "É importante que tu estás aqui.",
        "É importante que tu estejas aqui.",
        "Оцінка / важливість — кон'юнктив `estejas`, не індикатив.",
      ),
    ],
    ukrainian:
      "`Хочу, щоб ти прийшов` → `quero que venhas` (presente do conjuntivo), навіть якщо прихід — у майбутньому. Українське майбутнє на підрядному не переноситься: не `quero que virás`.\n\n`Можливо, він прийде` → `talvez ele venha` або `talvez ele venha a vir`. Індикатив `talvez ele vem` — розмовний.",
    brPt:
      "Форми спільні. У PT-BR з `você`: `quero que você fale` (3-тя особа). У PT-PT з `tu`: `quero que fales`. Розмовний PT-BR інколи ставить індикатив (`quero que você fala`) — ненормативно.",
    regional:
      "У регіонах Бразилії, де вживається `tu`, фактичне узгодження може варіювати; нормативна форма для `tu` — `fales`, але живі варіанти треба маркувати як регіональні/розмовні, не узагальнюючи на всю Бразилію.",
    tables: [
      {
        caption: "Presente do conjuntivo: регулярні",
        headers: ["Особа", "falar", "comer", "partir"],
        rows: [
          ["eu", "fale", "coma", "parta"],
          ["tu", "fales", "comas", "partas"],
          ["ele / você", "fale", "coma", "parta"],
          ["nós", "falemos", "comamos", "partamos"],
          ["vós", "faleis", "comais", "partais"],
          ["eles / vocês", "falem", "comam", "partam"],
        ],
      },
      {
        caption: "Ключові неправильні основи",
        headers: ["INF", "eu / ele", "tu", "nós", "eles"],
        rows: [
          ["ser", "seja", "sejas", "sejamos", "sejam"],
          ["estar", "esteja", "estejas", "estejamos", "estejam"],
          ["ir", "vá", "vás", "vamos", "vão"],
          ["haver", "haja", "hajas", "hajamos", "hajam"],
          ["saber", "saiba", "saibas", "saibamos", "saibam"],
          ["dar", "dê", "dês", "demos", "dêem"],
          ["fazer", "faça", "faças", "façamos", "façam"],
          ["dizer", "diga", "digas", "digamos", "digam"],
          ["ter", "tenha", "tenhas", "tenhamos", "tenham"],
          ["ver", "veja", "vejas", "vejamos", "vejam"],
          ["vir", "venha", "venhas", "venhamos", "venham"],
          ["pôr", "ponha", "ponhas", "ponhamos", "ponham"],
          ["poder", "possa", "possas", "possamos", "possam"],
          ["querer", "queira", "queiras", "queiramos", "queiram"],
        ],
        scroll: true,
      },
    ],
  },
  {
    id: "imperfeito-subjuntivo",
    slug: "imperfeito-subjuntivo",
    category: "moods",
    titleUk: "Imperfeito do conjuntivo",
    titlePt: "Imperfeito do conjuntivo",
    titleEn: "Imperfect subjunctive",
    summary: "se eu soubesse, como se, нереальні умови.",
    aliases: [
      "імперфект кон'юнктива",
      "se eu fosse",
      "imperfeito do subjuntivo",
      "pretérito imperfeito do conjuntivo",
    ],
    related: ["conditional-clauses", "futuro-subjuntivo", "condicional", "presente-subjuntivo"],
    intro:
      "Імперфект кон'юнктива — форма не-факту в минулій перспективі та форма гіпотези / контрфакту. `Queria que viesses` (хотів, щоб ти прийшов). `Se eu soubesse, dizia` (якби я знав).\n\nНе плутати з імперфектом індикатива (`sabia`). `sabia` описує фон факту; `soubesse` знімає факт.",
    formulas: [
      {
        label: "Минуле головне → імперфект кон'юнктива",
        pattern: "Vpast + que + Vconj.imp",
        note: "Pediu que esperássemos.",
      },
      {
        label: "Контрфакт / гіпотеза",
        pattern: "se + Vconj.imp + (condicional / imperfeito ind.)",
        note: "Se eu fosse a ti, esperava / esperaria.",
      },
    ],
    formation:
      "Основа = 3-тя особа множини pretérito perfeito без `-ram`.\n\n`falaram` → `fala-` + `-sse, -sses, -sse, -ssemos, -sseis, -ssem` → `falasse…`\n`comerem` ні: основа від `comeram` → `comesse`\n`partiram` → `partisse`\n\nНеправильні:\n`foram` (ser/ir) → `fosse, fosses, fosse, fôssemos, fôsseis, fossem`\n`tiveram` → `tivesse` (tivéssemos)\n`estiveram` → `estivesse`\n`disseram` → `dissesse`\n`fizeram` → `fizesse`\n`vieram` → `viesse`\n`viram` (ver) → `visse`\n`puseram` → `pusesse`\n`deram` → `desse`\n`souberam` → `soubesse`\n`puderam` → `pudesse`\n`quiseram` → `quisesse`\n`trouxeram` → `trouxesse`\n\nНаголос 1-ї множини: `falássemos`, `fôssemos`, `tivéssemos`, `disséssemos` — акут / циркумфлекс обов’язковий.",
    uses: [
      {
        title: "Узгодження часів: минуле головне",
        body: "Якщо головне в минулому, підрядний не-факт зазвичай в імперфекті кон'юнктива, навіть якщо з погляду «зараз» подія ще майбутня в тій точці.",
        examples: [
          ex("Pediu que eu falasse mais alto.", "Він попросив, щоб я говорив голосніше."),
          ex("Era importante que estivesses presente.", "Було важливо, щоб ти був присутній."),
          ex("Não acreditava que fosse verdade.", "Я не вірив, що це правда."),
        ],
      },
      {
        title: "Умовні контрфактичні: se + imperfeito do conjuntivo",
        body: "Відкрите майбутнє: `se vier` (futuro do conjuntivo). Гіпотеза / нереальне: `se viesse`. Минулий контрфакт: `se tivesse vindo` (складений).\n\nУ головному — condicional (`iria`) або, дуже часто в розмові, imperfeito do indicativo (`ia`).",
        examples: [
          ex("Se eu soubesse, dizia-te.", "Якби я знав, я б тобі сказав."),
          ex("Se fosses mais cedo, apanhaste o comboio.", "Якби ти пішов раніше, ти б встиг на потяг.", { variety: "PT", note: "Розмовне: головне в perfeito теж трапляється, нейтральніше — apanhavas / apanharias." }),
          ex("Se eu fosse a ti, não aceitava.", "На твоєму місці я б не погоджувався."),
        ],
      },
      {
        title: "como se",
        body: "`como se` у типових порівняльно-гіпотетичних конструкціях вживає імперфект або плюсквамперфект кон'юнктива: `como se soubesse`, `como se tivesse mentido`.",
        examples: [
          ex("Fala como se soubesse de tudo.", "Говорить так, ніби все знає."),
          ex("Olhou-me como se eu tivesse mentido.", "Він подивився на мене так, ніби я збрехав."),
        ],
      },
      {
        title: "Ввічливість",
        body: "`Queria que…`, `Gostaria que…`, `Pudesse…` — імперфект / кондиціонал пом’якшує волю. Підрядне тоді теж в імперфекті кон'юнктива.",
        examples: [
          ex("Queria que me ajudasses.", "Я хотів би, щоб ти мені допоміг."),
          ex("Gostava que viesses jantar.", "Хотів би, щоб ти прийшов на вечерю.", { variety: "PT" }),
        ],
      },
    ],
    examples: [
      ex("Embora estivesse doente, foi trabalhar.", "Хоч і був хворий, пішов на роботу."),
      ex("Caso precisasses, ligavas.", "Якби знадобилося, ти б зателефонував."),
      ex("Tomara que chovesse.", "От би пішов дощ."),
    ],
    markers: ["se eu fosse", "se eu soubesse", "como se", "queria que", "embora + imp.", "quem me dera"],
    exceptions:
      "Не ставте імперфект кон'юнктива після `quando` у звичайному минулому (`quando eu era` — індикатив). `quando eu fosse` — це «коли б я був / у той (гіпотетичний) момент, коли я був би».\n\n`Se` + imperfeito do *indicativo* (`se eu sabia`) має інше значення: «раз я знав / якщо (вже) було так, що я знав», часто докір, не контрфакт.",
    mistakes: [
      mistake(
        "Se eu sabia, te dizia. (контрфакт)",
        "Se eu soubesse, dizia-te. / Se eu soubesse, dir-te-ia.",
        "Контрфакт вимагає кон'юнктива `soubesse`. `se eu sabia` — інша конструкція («раз ти знав»).",
      ),
      mistake(
        "Queria que tu vens.",
        "Queria que tu viesses.",
        "Минуле / ввічливе головне → імперфект кон'юнктива, не теперішній індикатив і не теперішній кон'юнктив `venhas` (той був би після `quero`).",
      ),
      mistake(
        "Se eu seria rico, comprava isto.",
        "Se eu fosse rico, comprava isto.",
        "У стандартній умовній конструкції після `se` для гіпотетичної / контрфактичної умови вживають `imperfeito do conjuntivo`, а не condicional: `se eu fosse`, `se eu soubesse`.",
      ),
    ],
    ukrainian:
      "`Якби я знав` → `se eu soubesse` (не `se eu sabia` і не `se eu teria sabido` у простій гіпотезі).\n\nУкраїнський умовний на *обох* частинах (`знав би — сказав би`) у португальській не дзеркалиться: після `se` кон'юнктив, у головному — condicional або імперфект індикатива. Не ставте condicional у підрядному з `se`.",
    brPt:
      "У головній частині контрфакту PT-BR дуже часто ставить condicional (`se eu soubesse, eu te diria`) або імперфект (`se eu soubesse, eu te dizia`). PT-PT теж широко використовує імперфект індикатива в головному (`dizia-te`) і книжний condicional / mesóclise (`dir-te-ia`).",
    regional:
      "`Quem me dera que…` + imperfeito do conjuntivo живе в усіх різновидах як побажання.",
    tables: [
      {
        caption: "Imperfeito do conjuntivo",
        headers: ["Особа", "falar", "ser / ir", "ter", "fazer", "dizer"],
        rows: [
          ["eu", "falasse", "fosse", "tivesse", "fizesse", "dissesse"],
          ["tu", "falasses", "fosses", "tivesses", "fizesses", "dissesses"],
          ["ele / você", "falasse", "fosse", "tivesse", "fizesse", "dissesse"],
          ["nós", "falássemos", "fôssemos", "tivéssemos", "fizéssemos", "disséssemos"],
          ["vós", "falásseis", "fôsseis", "tivésseis", "fizésseis", "dissésseis"],
          ["eles / vocês", "falassem", "fossem", "tivessem", "fizessem", "dissessem"],
        ],
        scroll: true,
      },
    ],
  },
  {
    id: "futuro-subjuntivo",
    slug: "futuro-subjuntivo",
    category: "moods",
    titleUk: "Futuro do conjuntivo",
    titlePt: "Futuro do conjuntivo",
    titleEn: "Future subjunctive",
    summary: "quando / se + майбутній кон'юнктив — візитівка португальської.",
    aliases: [
      "майбутній кон'юнктив",
      "quando eu for",
      "se eu tiver",
      "futuro do subjuntivo",
      "futuro do conjuntivo",
      "forem",
      "tiverem",
      "vierem",
      "disserem",
      "fizerem",
    ],
    related: [
      "personal-infinitive",
      "conditional-clauses",
      "temporal-clauses",
      "imperfeito-subjuntivo",
      "indicative-vs-subjunctive",
    ],
    intro:
      "Майбутній кон'юнктив (*futuro do conjuntivo* / *futuro do subjuntivo*) — одна з найхарактерніших форм португальської. Іспанська майже втратила його; французька й італійська його не мають; української відповідної морфології немає. Його не можна «сховати» всередині загального кон'юнктива: це окремий час з окремою логікою.\n\nЙого місце — **відкрита майбутня ситуація**, яка ще не сталася, але розглядається як можлива рамка для іншої дії. Найчистіші контексти: `quando`, `se`, `assim que`, `logo que`, `enquanto`, `sempre que`, `depois que`, вільні відносні `quem`, `o que`, `onde`, `cujo` з майбутнім референтом.\n\n`Quando eu chegar, ligo.` — коли я приїду (приїзд ще попереду, момент невідомий, але рамка реальна). Це не гіпотетичне «а раптом я колись приїхав би» (тоді було б `quando eu chegasse`) і не звичка (`quando eu chego, ligo`).\n\n`Se chover, ficamos em casa.` — якщо дощитиме (відкрита можливість). Не `se chova` (іспанська калька) і не `se chovesse` (нереальна / віддалена гіпотеза).\n\nДля **правильних** дієслів форма збігається з особовим інфінітивом. Для **неправильних** — ні: майбутній кон'юнктив бере основу 3-ї особи множини pretérito perfeito. `sermos` це інфінітив; `formos` це майбутній кон'юнктив. Плутанина цих двох парадигм — найдорожча помилка теми.",
    formulas: [
      {
        label: "Часова рамка в майбутньому",
        pattern: "quando / assim que / logo que + Vfut.conj + Vfut/pres/ir+INF",
        note: "Quando eu chegar, ligo. Assim que ele vier, começamos.",
      },
      {
        label: "Відкрита умова",
        pattern: "se + Vfut.conj + Vfut/pres/ir+INF",
        negative: "se + NEG + Vfut.conj",
        note: "Se chover, não saímos. Se não vier, cancelamos.",
      },
    ],
    formation:
      "**Правильні дієслова.** Основа = інфінітив. Закінчення:\n\n`eu falar / comer / partir`\n`tu falares / comeres / partires`\n`ele falar / comer / partir`\n`nós falarmos / comermos / partirmos`\n`vós falardes / comerdes / partirdes`\n`eles falarem / comerem / partirem`\n\nЗбіг з особовим інфінітивом повний. Різниця — синтаксис: після `quando` / `se` це кон'юнктив; після `para` / `de` — інфінітив.\n\n**Неправильні дієслова.** Взяти 3-тю особу множини pretérito perfeito, відкинути `-am`, додати ті самі закінчення (нуль, `-es`, нуль, `-mos`, `-des`, `-em`).\n\n`eles foram` (ser / ir) → `for, fores, for, formos, fordes, forem`\n`eles tiveram` → `tiver, tiveres, tiver, tivermos, tiverdes, tiverem`\n`eles estiveram` → `estiver … estiverem`\n`eles houveram` / houve як основа `houver-` → `houver, houveres…`\n`eles vieram` (vir) → `vier, vieres, vier, viermos, vierdes, vierem`\n`eles viram` (ver) → `vir, vires, vir, virmos, virdes, virem`\n`eles disseram` → `disser, disseres, disser, dissermos, disserdes, disserem`\n`eles fizeram` → `fizer, fizeres, fizer, fizermos, fizerdes, fizerem`\n`eles puseram` → `puser … puserem`\n`eles deram` → `der, deres, der, dermos, derdes, derem`\n`eles souberam` → `souber … souberem`\n`eles puderam` → `puder … puderem`\n`eles quiseram` → `quiser … quiserem`\n`eles trouxeram` → `trouxer … trouxerem`\n`eles couberam` → `couber …`\n\nЗапам’ятайте мінімальний набір, без якого не обійтися в реальному тексті: `for, tiver, vier, vir, disser, fizer, puser, der, estiver, souber, puder, quiser`.\n\n**Критична пара `ver` / `vir`.**\n`quando eu vir` = коли я *побачу* (ver)\n`quando eu vier` = коли я *прийду* (vir)\nОсобовий інфінітив навпаки: `para eu ver` / `para eu vir`. Не змішуйте.\n\n**Складений майбутній кон'юнктив:** `tiver` + particípio → `quando eu tiver acabado` «коли я закінчу (до того моменту)».",
    uses: [
      {
        title: "quando + майбутня відкрита подія",
        body: "Це не звичне «коли» індикатива. `Quando chego, ligo` — звичка, кожен раз. `Quando chegar, ligo` — один (або конкретний) майбутній приїзд, момент ще не настав.\n\nГоловне речення — майбутнє будь-якої форми: просте `ligarei`, перифраза `vou ligar`, теперішній зі значенням майбутнього `ligo`, наказ `liga`. Не ставте в підрядному індикативне майбутнє: `*quando eu chegarei`.",
        examples: [
          ex("Quando eu chegar a casa, ligo-te.", "Коли я доберуся додому, зателефоную."),
          ex("Quando fores a Kyiv, visita a Sofia.", "Коли будеш у Києві, відвідай Софію."),
          ex("Quando formos vizinhos, vemo-nos mais.", "Коли станемо сусідами, бачитимемось частіше."),
          ex("Quando o vir, digo-lhe.", "Коли його побачу, скажу."),
          ex("Quando ele vier, começamos.", "Коли він прийде, почнемо."),
        ],
      },
      {
        title: "assim que, logo que, depois que, até que, enquanto",
        body: "`assim que` / `logo que` «як тільки» з майбутнім — майбутній кон'юнктив. `depois que` у майбутньому теж: `depois que eu terminar`. `enquanto` зі значенням «доки (в майбутньому)»: `enquanto eu viver`. `até que` може брати futuro (`até que ele chegue` частіше presente; `até eu chegar` інфінітив) — див. винятки.\n\n`sempre que` + fut. conj. = кожного разу в майбутньому: `sempre que precisares, liga`.",
        examples: [
          ex("Assim que o avião aterrar, mando mensagem.", "Як тільки літак сяде, напишу."),
          ex("Logo que souberes, avisa.", "Як тільки дізнаєшся, попередь."),
          ex("Depois que eles tiverem saído, falamos.", "Після того як вони вийдуть, поговоримо."),
          ex("Enquanto eu for viva, esta casa fica na família.", "Доки я жива, ця хата лишається в родині."),
          ex("Sempre que vieres a Lisboa, ficas connosco.", "Щоразу як будеш у Лісабоні, зупиняйся в нас.", { variety: "PT" }),
        ],
      },
      {
        title: "se + відкрита майбутня умова (реальна)",
        body: "Португальська розрізняє три шари `se`:\n\n1. Звичка / загальне: `se` + presente indicativo — `Se chove, fico em casa` (кожен раз, коли).\n2. Відкрите майбутнє: `se` + **futuro do conjuntivo** — `Se chover amanhã, fico em casa`.\n3. Гіпотеза / контрфакт: `se` + imperfeito do conjuntivo — `Se chovesse, ficava em casa`.\n\nІспанська в шарі 2 ставить *indicativo* (`si llueve mañana`). Португальська — кон'юнктив `se chover`. Англійська `if it rains` теж не підказує форму.\n\n`caso` частіше бере presente do conjuntivo (`caso chova`), не майбутній. Це інший сполучник.",
        examples: [
          ex("Se eu tiver tempo, passo por aí.", "Якщо буде час, я заїду."),
          ex("Se não quiseres ir, ninguém te obriga.", "Якщо не захочеш іти, ніхто не змушує."),
          ex("Se for preciso, fico até mais tarde.", "Якщо буде треба, лишуся довше."),
          ex("Se disserem que não, cancelamos.", "Якщо скажуть «ні», скасуємо."),
          ex("Se fizer sol, vamos à praia.", "Якщо буде сонце, підемо на пляж."),
        ],
      },
      {
        title: "Відносні з майбутнім / невизначеним референтом",
        body: "`quem`, `o que`, `onde`, `cujo`, `quanto` у значенні «той, хто / те, що (ще буде)» часто беруть майбутній кон'юнктив. Це жива, не книжна конструкція: `Quem chegar primeiro escolhe o quarto`. `O que tu disseres, eu aceito`. `Vai para onde quiseres`.\n\nЦе не те саме, що `procuro alguém que saiba` (presente do conjuntivo: шукаю будь-кого з властивістю). Тут властивість розгорнеться в майбутньому як умова.",
        examples: [
          ex("Quem chegar último paga o jantar.", "Хто прийде останнім, платить за вечерю."),
          ex("Podes chamar o que quiseres.", "Можеш називати як хочеш."),
          ex("Faz como entenderes.", "Роби як вважаєш."),
          ex("Leva o que precisares.", "Бери що знадобиться."),
          ex("Vamos pelo caminho que for mais curto.", "Підемо тим шляхом, який виявиться коротшим."),
        ],
      },
      {
        title: "conforme, segundo, como (відповідність)",
        body: "`conforme` / `segundo` / `como` + fut. conj. = «так, як (ще) виявиться / як скажеш».",
        examples: [
          ex("Faremos conforme o chefe decidir.", "Зробимо так, як вирішить керівник."),
          ex("Podes vestir-te como quiseres.", "Можеш одягнутися як хочеш."),
          ex("A receita sai segundo a massa crescer.", "Випічка вийде залежно від того, як підніметься тісто."),
        ],
      },
      {
        title: "Складений: коли дія вже буде завершена",
        body: "`quando / se / assim que` + `tiver` + particípio — передування в майбутньому. Українською часто майбутній доконаний: `коли я закінчу`, `якщо ти вже зробиш`.",
        examples: [
          ex("Quando tiveres lido o relatório, falamos.", "Коли прочитаєш звіт, поговоримо."),
          ex("Se eu tiver acabado até às cinco, saio.", "Якщо закінчу до п’ятої, вийду."),
          ex("Assim que tiverem chegado, servimos o jantar.", "Як тільки вони прибудуть, подамо вечерю."),
        ],
      },
      {
        title: "Чого майбутній кон'юнктив НЕ робить",
        body: "Він не є «майбутнім у підрядному взагалі». Після `que` додаткового (`quero que`, `acho que`, `espero que`) його немає: там presente або perfeito do conjuntivo / індикатив.\n\nВін не замінює condicional. Він не стоїть у незалежному реченні (немає `*Amanhã eu for`). Він не стоїть після прийменника (`*para eu for` → `para eu ser` / `para eu ir`).",
        examples: [
          ex("Espero que ele venha. (не *que ele vier)", "Сподіваюся, що він прийде."),
          ex("Quero que sejas feliz. (не *que fores)", "Хочу, щоб ти був щасливий."),
        ],
      },
      {
        title: "Відкрита майбутня умова, час і відносна характеристика",
        body: "Futuro do conjuntivo не означає «майбутній час» сам по собі. Він з'являється в конструкціях, де майбутня ситуація ще не подана як здійснений факт: умови з `se/caso`, часові сполучники `quando/assim que/logo que` та деякі відносні конструкції з невизначеним майбутнім референтом. У головній частині час і спосіб визначаються окремо.",
        examples: [
          ex("Se tiveres tempo, telefona-me.", "Якщо матимеш час, зателефонуй мені.", { purpose: "production" }),
          ex("Quando terminares o trabalho, envia-mo.", "Коли закінчиш роботу, надішли її мені.", { purpose: "production" }),
          ex("Quem chegar primeiro abre a porta.", "Хто прийде першим, той відчиняє двері.", { purpose: "comprehension" }),
        ],
      },
      {
        title: "Як відрізнити futuro do conjuntivo від особового інфінітива",
        body: "У правильних дієслів форми можуть збігатися: `falares, falarmos, falarem`. Розрізнення робить синтаксичний контекст: після `se/quando` у відкритій майбутній ситуації це futuro do conjuntivo; після прийменника `para/de/sem/ao` — особовий інфінітив. У неправильних дієслів форми часто різні: `quando formos` проти `para sermos`.",
        examples: [
          ex("Quando formos a Lisboa, visitaremos o museu.", "Коли поїдемо до Лісабона, відвідаємо музей.", { purpose: "contrast" }),
          ex("Antes de sermos ricos, temos de trabalhar.", "Перш ніж стати багатими, нам треба працювати.", { purpose: "contrast" }),
          ex("Se tiverem dúvidas, perguntem.", "Якщо матимуть сумніви, запитайте.", { purpose: "contrast" }),
          ex("Para terem acesso, precisam de uma senha.", "Щоб отримати доступ, їм потрібен пароль.", { purpose: "contrast" }),
        ],
      },
    ],
    examples: [
      ex("Se eu for eleito, mudo a lei.", "Якщо мене оберуть, я зміню закон."),
      ex("Quando tiveres 18 anos, decides sozinho.", "Коли тобі буде 18, вирішуватимеш сам."),
      ex("Se estiveres em casa, abre a porta.", "Якщо будеш удома, відчини двері."),
      ex("Diz-me quando souberes o resultado.", "Скажи, коли дізнаєшся результат."),
      ex("Se puderes, traz pão.", "Якщо зможеш, принеси хліба."),
      ex("Quando der meia-noite, brindamos.", "Коли проб’є північ, ми піднімемо келихи."),
      ex("Se não houver lugares, voltamos outro dia.", "Якщо місць не буде, повернемося іншого дня."),
      ex("Assina onde o cartório puser o visto.", "Підпиши там, де нотаріус поставить позначку."),
      ex("Se trouxeres vinho, eu faço o jantar.", "Якщо принесеш вино, я зроблю вечерю."),
      ex(
        "Quando formos grandes, percebemos isto. / Quando sermos honestos…",
        "Коли виростемо… — тільки formos. sermos було б інфінітивом після прийменника: para sermos honestos.",
        { note: "Друга фраза в pt навмисно контрастивна: правильне «коли виростемо» — Quando formos grandes." },
      ),
    ],
    markers: [
      "quando",
      "se (відкрите майбутнє)",
      "assim que",
      "logo que",
      "enquanto",
      "sempre que",
      "depois que",
      "conforme",
      "segundo",
      "como",
      "quem / o que / onde + fut. conj.",
    ],
    exceptions:
      "`caso` + presente do conjuntivo (`caso seja preciso`) є типовою моделлю; `caso for` також трапляється в певних контекстах.\n\n`talvez` не бере майбутній кон'юнктив: `talvez venha`, не `*talvez vier`.\n\nПісля `para que`, `embora`, `antes que` — presente або imperfeito, не майбутній.\n\nУ головному реченні після `quando eu chegar` можна поставити наказовий (`avisa`), теперішній (`aviso`) або `ir` + INF (`vou avisar`). Усі три нормальні. Futuro simples (`avisarei`) можливий і може мати формальніший відтінок.\n\nУ розмовному мовленні не слід вигадувати окрему «спрощену» форму futuro do conjuntivo: стандартна форма `quando eu chegar` зберігається. Варіативність, якщо вона з'являється, стосується інших аспектів конструкції та конкретного різновиду. `quando eu chegar lá, eu te ligo` — цілком стандартно. Не змішуйте `se` і `quando`: вони можуть бути близькими в окремих контекстах, але не є граматично взаємозамінними.",
    mistakes: [
      mistake(
        "Quando eu chegarei, ligo.",
        "Quando eu chegar, ligo.",
        "Після `quando` не ставлять індикативне майбутнє. Потрібен майбутній кон'юнктив.",
      ),
      mistake(
        "Quando eu chegue, começamos.",
        "Quando eu chegar, começamos.",
        "Іспанська модель `cuando llegue`. У португальській нейтральне майбутнє «коли приїду» — `chegar`, не `chegue`.",
      ),
      mistake(
        "Se eu vou ter tempo, passo aí.",
        "Se eu tiver tempo, passo aí.",
        "Відкрита майбутня умова — `tiver`, не `vou ter` і не `tenha`.",
      ),
      mistake(
        "Se eu chova, fico em casa.",
        "Se chover, fico em casa.",
        "`se` + presente do conjuntivo у цьому значенні — не португальська норма. Або звичка `se chove`, або відкрите майбутнє `se chover`.",
      ),
      mistake(
        "Quando sermos ricos, compramos um barco.",
        "Quando formos ricos, compramos um barco.",
        "`sermos` — особовий інфінітив. Після `quando` потрібен кон'юнктив `formos`.",
      ),
      mistake(
        "Se eu seria chefe, mudava tudo.",
        "Se eu fosse chefe, mudava tudo.",
        "Це вже не відкрите майбутнє, а гіпотеза — імперфект кон'юнктива; у стандартній умовній конструкції `se` вводить саме цю форму, а condicional належить головній частині.",
      ),
      mistake(
        "Quando eu vir a Lisboa, aviso. (у значенні «приїду»)",
        "Quando eu vier a Lisboa, aviso.",
        "`vir` — майбутній кон'юнктив *ver* («побачити»). «Приїхати» — `vier`.",
      ),
      mistake(
        "Para eu for sincero, não gostei.",
        "Para eu ser sincero, não gostei.",
        "Після прийменника — особовий інфінітив `ser`, не майбутній кон'юнктив `for`.",
      ),
      mistake(
        "Espero que tu fores feliz.",
        "Espero que tu sejas feliz.",
        "Додаткове `que` після `espero` бере presente do conjuntivo, не майбутній.",
      ),
    ],
    ukrainian:
      "Українське майбутнє після `коли` і `якщо` стоїть в індикативі: `коли прийду`, `якщо буде час`. Португальська в цьому місці змінює *спосіб*, не лише час: не `quando chegarei` і не `quando chego` (це звичка), а `quando chegar`.\n\nДоконаний вид українського майбутнього (`прийду`, `зроблю`, `побачу`) **не** дорівнює майбутньому кон'юнктиву. Він лише часто *трапляється в тих самих реченнях*, бо українська кодує подію як цілісну. Португальська кодує відкритість рамки. Недоконане `коли буду йти` може бути `quando eu estiver a ir` / `quando estiver indo`, уже зі складеним `estiver`.\n\n`Якщо` має два головні португальські переклади:\nвідкрите майбутнє — `se` + fut. conj. (`якщо прийде` → `se vier`)\nконтрфакт — `se` + imp. conj. (`якби прийшов` → `se viesse`)\n\nНе ставте український умовний `-би` у відкрите `se chover`.\n\nПара `побачу` / `прийду` граматично важлива: `коли побачу` → `quando vir`; `коли прийду` → `quando vier`.",
    brPt:
      "Форма продуктивна в PT-PT та PT-BR. У Бразилії частіше кажуть *futuro do subjuntivo*, у Португалії — *futuro do conjuntivo*; парадигма та базові часові значення спільні.\n\nУ PT-BR природні `se eu for` і `quando eu chegar`; стандартне узгодження з `vocês` — `se vocês forem`. У розмовному мовленні можливі відхилення в узгодженні, але їхня поширеність залежить від регіону й ситуації.\n\nУ PT-PT модель із `tu` має форми `se fores`, `quando chegares`; з `você`, `o senhor` або `a senhora` — `se for`, `quando chegar`. Природність займенників звертання варіює за регіонами та соціальним контекстом.\n\nНе переносіть іспанське `si llueve` на португальське `se chover`: португальська зберігає продуктивний майбутній conjuntivo.",
    regional:
      "У формальних стандартах португальської за межами Європи й Бразилії також описується майбутній conjuntivo/subjuntivo, але конкретні усні моделі не слід узагальнювати без окремих регіональних даних. Ця стаття докладно зіставляє PT-PT та PT-BR; вона не претендує на повну соціолінгвістичну карту Анголи, Мозамбіку, Кабо-Верде та інших спільнот.\n\nФорми з `vós` (`fordes`, `tiverdes`) належать до рідкісного або стилістично маркованого вжитку, а не до звичайного повсякденного звертання.",
    depth: "high",
    status: "review",
    reviewedAt: "2026-12-11",
    sources: [
      {
        label: "Ciberdúvidas — Como reconhecer o futuro do conjuntivo",
        url: "https://ciberduvidas-ql.iscte-iul.pt/consultorio/perguntas/como-reconhecer-o-futuro-do-conjuntivo/34179",
        note: "Пояснює збіг правильних форм майбутнього conjuntivo з особовим інфінітивом і розрізнення неправильних форм.",
      },
      {
        label: "Ciberdúvidas — Futuro do conjuntivo e do futuro perfeito do conjuntivo",
        url: "https://ciberduvidas.iscte-iul.pt/consultorio/perguntas/futuro-do-conjuntivo-e-do-futuro-perfeito-do-conjuntivo/37305",
        note: "Пояснює просту й складену форми та їхню часову інтерпретацію.",
      },
      {
        label: "Polášek (2009) — Algumas observações sobre o futuro do modo conjuntivo",
        url: "https://journals.phil.muni.cz/erb/article/view/25988",
        note: "Академічний опис майбутньої eventualidade в часових, умовних та відносних підрядних конструкціях.",
      },
      {
        label: "Ciberdúvidas — Quando e se seguidos do presente do conjuntivo",
        url: "https://ciberduvidas-ql.iscte-iul.pt/consultorio/perguntas/quando-e-se-seguidos-do-presente-do-conjuntivo/37488",
        note: "Уточнює розподіл futuro do conjuntivo та presente do conjuntivo після quando і se.",
      },
    ],
    tables: [
      {
        caption: "Правильні: збіг з особовим інфінітивом",
        headers: ["Особа", "falar", "comer", "partir"],
        rows: [
          ["eu", "falar", "comer", "partir"],
          ["tu", "falares", "comeres", "partires"],
          ["ele / você", "falar", "comer", "partir"],
          ["nós", "falarmos", "comermos", "partirmos"],
          ["vós", "falardes", "comerdes", "partirdes"],
          ["eles / vocês", "falarem", "comerem", "partirem"],
        ],
        note: "Після quando/se це кон'юнктив. Після para/de — інфінітив. Форма та сама, функція інша.",
      },
      {
        caption: "Неправильні: основа pretérito (3 pl) − am",
        headers: ["INF", "3 pl perfeito", "eu / ele", "tu", "nós", "eles"],
        rows: [
          ["ser / ir", "foram", "for", "fores", "formos", "forem"],
          ["ter", "tiveram", "tiver", "tiveres", "tivermos", "tiverem"],
          ["estar", "estiveram", "estiver", "estiveres", "estivermos", "estiverem"],
          ["haver", "houveram", "houver", "houveres", "houvermos", "houverem"],
          ["vir", "vieram", "vier", "vieres", "viermos", "vierem"],
          ["ver", "viram", "vir", "vires", "virmos", "virem"],
          ["fazer", "fizeram", "fizer", "fizeres", "fizermos", "fizerem"],
          ["dizer", "disseram", "disser", "disseres", "dissermos", "disserem"],
          ["pôr", "puseram", "puser", "puseres", "pusermos", "puserem"],
          ["dar", "deram", "der", "deres", "dermos", "derem"],
          ["poder", "puderam", "puder", "puderes", "pudermos", "puderem"],
          ["saber", "souberam", "souber", "souberes", "soubermos", "souberem"],
          ["querer", "quiseram", "quiser", "quiseres", "quisermos", "quiserem"],
          ["trazer", "trouxeram", "trouxer", "trouxeres", "trouxermos", "trouxerem"],
        ],
        scroll: true,
      },
      {
        caption: "Особовий інфінітив vs майбутній кон'юнктив (неправильні)",
        headers: ["Дієслово", "para nós … (INF)", "quando nós … (conj.)"],
        rows: [
          ["ser", "para sermos claros", "quando formos claros"],
          ["ir", "para irmos cedo", "quando formos cedo"],
          ["ter", "para termos tempo", "quando tivermos tempo"],
          ["ver", "para vermos o filme", "quando virmos o filme"],
          ["vir", "para virmos a pé", "quando viermos a pé"],
          ["fazer", "para fazermos isso", "quando fizermos isso"],
        ],
      },
      {
        caption: "Три шари se / quando",
        headers: ["Значення", "Форма", "Приклад"],
        rows: [
          ["звичай / факт", "indicativo presente", "Quando chove, fico em casa."],
          ["відкрите майбутнє", "futuro do conjuntivo", "Quando chover, fico em casa."],
          ["гіпотеза / контрфакт", "imperfeito do conjuntivo", "Se chovesse, ficava em casa."],
          ["минулий контрфакт", "m.-q.-perf. do conjuntivo", "Se tivesse chovido, teríamos ficado."],
        ],
      },
    ],
  },
  {
    id: "compound-subjunctive",
    slug: "compound-subjunctive",
    category: "moods",
    titleUk: "Складений кон'юнктив",
    titlePt: "Conjuntivo composto",
    titleEn: "Compound subjunctive",
    summary: "tenha feito, tivesse feito, tiver feito.",
    aliases: [
      "складений кон'юнктив",
      "tenha feito",
      "tivesse feito",
      "tiver feito",
      "pretérito perfeito do conjuntivo",
    ],
    related: ["futuro-subjuntivo", "compound-tenses", "imperfeito-subjuntivo", "perfeito-composto"],
    intro:
      "Складений conjuntivo — `ter` (у відповідному часі conjuntivo) + дієприкметник. Він показує **завершеність і передування** відносно точки відліку; сам по собі не означає, що подія неправдива. Подія може бути реальною, але поданою як бажана, оцінювана, сумнівна або умовна.\n\nТри основні форми:\n`tenha feito` — завершена дія до теперішньої або майбутньої межі; іноді також завершена дія, оцінювана з теперішньої точки після головного дієслова в минулому\n`tivesse feito` — завершена дія до окремої минулої точки відліку; також контрфактичне минуле\n`tiver feito` — дія буде завершена до майбутньої точки відліку",
    formulas: [
      {
        label: "Perfeito do conjuntivo",
        pattern: "ter[conj.pres] + P.P.",
        note: "tenha / tenhas / tenha / tenhamos / tenhais / tenham + feito",
      },
      {
        label: "Mais-que-perfeito do conjuntivo",
        pattern: "ter[conj.imp] + P.P.",
        note: "tivesse … + feito",
      },
      {
        label: "Futuro composto do conjuntivo",
        pattern: "ter[conj.fut] + P.P.",
        note: "tiver … + feito",
      },
    ],
    formation:
      "`ter` відмінюється в кон'юнктиві, дієприкметник незмінний (не узгоджується): `tenha feito`, `tenha escrito`, `tenham visto` — завжди чоловіча однина дієприкметника.\n\nЛітературний допоміжний `haver`: `haja feito`, `houvesse feito`, `houver feito` — книжніше.",
    uses: [
      {
        title: "tenha feito: уже / дотепер як не-факт",
        body: "Після `espero que`, `duvido que`, `é possível que`, `não creio que`, коли підрядна дія розглядається як попередня.",
        examples: [
          ex("Espero que ele tenha chegado bem.", "Сподіваюся, він (уже) добре доїхав."),
          ex("Duvido que ela tenha dito isso.", "Сумніваюся, що вона це сказала."),
          ex("É possível que tenham perdido o comboio.", "Можливо, вони запізнилися на потяг."),
        ],
      },
      {
        title: "tivesse feito: минулий контрфакт і передування в минулому",
        body: "`Se eu tivesse sabido, não teria vindo.` `Tinha pedido que eles tivessem acabado antes das seis.`",
        examples: [
          ex("Se eu tivesse sabido, teria avisado.", "Якби я (тоді) знав, я б тебе попередив."),
          ex("Queria que tivesses dito a verdade.", "Я хотів, щоб ти сказав правду (раніше)."),
        ],
      },
      {
        title: "tiver feito: завершення до майбутньої точки",
        body: "Після `quando`, `se`, `assim que` зі значенням «коли вже буде зроблено».",
        examples: [
          ex("Quando eu tiver acabado, descanso.", "Коли закінчу, відпочину."),
          ex("Se tiveres decidido até sexta, perfeito.", "Якщо вирішиш до п’ятниці — ідеально."),
        ],
      },
    ],
    examples: [
      ex("Lamento que não tenhas vindo.", "Шкода, що ти не прийшов."),
      ex("Como se nada tivesse acontecido.", "Ніби нічого не сталося."),
      ex("Assim que tivermos assinado, avançamos.", "Як тільки підпишемо, рухаємось далі."),
    ],
    markers: ["tenha + P.P.", "tivesse + P.P.", "tiver + P.P.", "haja + P.P."],
    exceptions:
      "Не калькуйте іспанське `espero que haya hecho` механічно. У португальській `Espero que venha` подає прихід як бажану майбутню дію, а `Espero que tenha vindo` — як дію, що мала вже відбутися до точки відліку.\n\nЗ допоміжним `ter` або `haver` дієприкметник не узгоджується: `tenha feito as malas`, `tenham escrito as cartas`. Не плутайте це з пасивом, де дієприкметник узгоджується: `As cartas foram escritas`. `Fiquei triste que não tenha ido ao meu aniversário` показує, що `tenha feito` можливе й після головного дієслова в минулому, якщо завершену подію оцінюють відносно моменту мовлення. Натомість `Esperava que já tivesse terminado` пов'язує завершення з окремою минулою точкою відліку. Вибір між `tenha feito` та `tivesse feito` залежить від часової точки, з якою пов'язано завершення, а не просто від часу головного дієслова.",
    mistakes: [
      mistake(
        "Espero que ele chegou bem.",
        "Espero que ele tenha chegado bem. / Espero que ele esteja bem.",
        "Не-факт про вже відбуту подію — perfeito do conjuntivo, не індикатив perfeito (той стверджував би факт: `sei que chegou`).",
      ),
      mistake(
        "Quando eu tenho acabado, saio.",
        "Quando eu tiver acabado, saio.",
        "Майбутнє передування після `quando` — `tiver acabado`, не `tenho acabado` (той означає ітератив до теперішнього).",
      ),
    ],
    ukrainian:
      "`Сподіваюся, він уже приїхав` → `espero que tenha chegado` (не факт, тому не `espero que chegou`).\n`Якби я тоді знав` → `se tivesse sabido`.\n`Коли закінчу` → `quando tiver acabado` / `quando acabar` (простіший варіант без явного передування).",
    brPt:
      "Форми `tenha feito`, `tivesse feito` і `tiver feito` спільні для PT-PT та PT-BR; у Бразилії частіше кажуть *subjuntivo*, у Португалії — *conjuntivo*. Допоміжне `haver` має книжніше забарвлення; у звичайному вжитку переважає `ter`.",
    regional:
      "Складений кон'юнктив — частина спільного стандарту. У неформальному мовленні його часто обходять простішою формою (`quando eu acabar` замість `quando eu tiver acabado`), що граматично теж правильно, лише без акценту на передуванні.",
    depth: "high",
    status: "review",
    reviewedAt: "2026-12-11",
    sources: [
      {
        label: "Ciberdúvidas — Conjuntivo/subjuntivo: pretérito perfeito vs. pretérito mais-que-perfeito",
        url: "https://ciberduvidas.iscte-iul.pt/consultorio/perguntas/conjuntivosubjuntivo-preterito-perfeito-vs-preterito-mais-que-perfeito/36576",
        note: "Розрізняє завершену дію відносно теперішньої/майбутньої точки відліку та дію, що передує минулій точці.",
      },
      {
        label: "Ciberdúvidas — Futuro do conjuntivo e futuro perfeito do conjuntivo",
        url: "https://ciberduvidas.iscte-iul.pt/consultorio/perguntas/futuro-do-conjuntivo-e-do-futuro-perfeito-do-conjuntivo/37305",
        note: "Пояснює складену майбутню форму й завершення до майбутньої межі.",
      },
      {
        label: "Ciberdúvidas — Gramática do Português: tempos compostos do conjuntivo",
        url: "https://ciberduvidas.iscte-iul.pt/consultorio/campos/25/pagina/4",
        note: "Додаткові приклади та відповіді про часову інтерпретацію складених форм.",
      },
    ],
    tables: [
      {
        caption: "Парадигма ter + feito",
        headers: ["Особа", "presente", "imperfeito", "futuro"],
        rows: [
          ["eu", "tenha feito", "tivesse feito", "tiver feito"],
          ["tu", "tenhas feito", "tivesses feito", "tiveres feito"],
          ["ele / você", "tenha feito", "tivesse feito", "tiver feito"],
          ["nós", "tenhamos feito", "tivéssemos feito", "tivermos feito"],
          ["eles / vocês", "tenham feito", "tivessem feito", "tiverem feito"],
        ],
      },
    ],
  },
  {
    id: "subjunctive-triggers",
    slug: "triggers",
    category: "moods",
    titleUk: "Коли ставиться кон'юнктив",
    titlePt: "Gatilhos do conjuntivo",
    titleEn: "Subjunctive triggers",
    summary: "Бажання, оцінка, сумнів, мета, умова — і логіка, не список.",
    aliases: [
      "тригери кон'юнктива",
      "embora",
      "para que",
      "gatilhos do subjuntivo",
      "quando usar conjuntivo",
    ],
    related: ["subjunctive-not", "subjunctive-logic", "purpose-clauses", "presente-subjuntivo"],
    intro:
      "Списки «після цих слів ставте кон'юнктив» корисні як пам’ятка й шкідливі як повна теорія. Той самий сполучник або предикат може допускати різні способи, коли змінюється значення, позиція чи ступінь зобов'язання мовця щодо істинності пропозиції. `quando` бере indicativo для звички або факту, а futuro do conjuntivo — для відкритої майбутньої події. `que` бере indicativo після фактичного `sei`, але conjuntivo після волевиявлення `quero`.\n\nНижче — **семантичні класи**, в яких conjuntivo типовий, а не механічний список слів. Для кожного предиката перевіряйте, чи мовець стверджує зміст, бажає його, оцінює або залишає його відкритим.",
    formulas: [
      {
        label: "Не-факт у підрядному з que",
        pattern: "PRED[воля/оцінка/сумнів] + que + Vconj",
      },
    ],
    formation:
      "Час кон'юнктива: теперішнє головне → presente / perfeito composto; минуле головне → imperfeito / mais-que-perfeito; відкрита майбутня рамка після quando/se → futuro / futuro composto.",
    uses: [
      {
        title: "Воля, спонукання, дозвіл, заборона",
        body: "`querer, desejar, preferir, esperar` (сподівання), `pedir, exigir, mandar, proibir, permitir, aconselhar, sugerir, recomendar, insistir em que`.",
        examples: [
          ex("Prefiro que fiques.", "Краще, щоб ти лишився."),
          ex("Insisto em que leias isto.", "Наполягаю, щоб ти це прочитав."),
        ],
      },
      {
        title: "Емоція та оцінка",
        body: "`alegrar-se que, sentir (que) (шкода), ter medo que, recear que, é pena que, é bom que, é estranho que, é incrível que, lamento que`. Багато з цих предикатів *пресупонують* зміст, але не **стверджують** його як нову інформацію — звідси кон'юнктив.",
        examples: [
          ex("Alegro-me que tenhas vindo.", "Радий, що ти прийшов."),
          ex("Tenho medo que ele se perca.", "Боюся, що він заблукає."),
        ],
      },
      {
        title: "Необхідність, можливість, ймовірність як оцінка",
        body: "`é preciso que, é necessário que, é possível que, é impossível que, é provável que, pode ser que, talvez, oxalá`. `é certo que` / `é verdade que` за фактичного ствердження зазвичай беруть indicativo.\n\nЗ `talvez` важлива позиція: на початку речення або перед дієсловом типовий conjuntivo (`Talvez ele venha`). У деяких конструкціях із поствербальним `talvez` можливий indicativo (`Ele estará talvez interessado`). Не зводьте вибір до одного слова поза синтаксисом.",
        examples: [
          ex("É preciso que alguém fique.", "Треба, щоб хтось лишився."),
          ex("É possível que esteja doente.", "Можливо, він хворий."),
        ],
      },
      {
        title: "Сумнів і заперечене знання / думка",
        body: "`duvidar que, não crer que, não pensar que, não achar que, não imaginar que, negar que, não é verdade que` типово вводять conjuntivo. Стверджувальні предикати переконання `achar, pensar, acreditar, crer` часто беруть indicativo, коли мовець подає пропозицію як правдиву; conjuntivo також можливий, коли він не бере на себе такого зобов'язання або подає зміст як сумнівний. Це не проста опозиція «ствердження = indicativo, заперечення = conjuntivo» для всіх контекстів.",
        examples: [
          ex("Não penso que seja tarde.", "Не думаю, що пізно."),
          ex("Nega que conheça o rapaz.", "Він заперечує, що знає хлопця."),
        ],
      },
      {
        title: "Мета, допустовість, обмеження",
        body: "`para que, a fim de que, embora, ainda que, mesmo que, apesar de que, por mais que, sem que, a não ser que, a menos que, desde que` (за умови), `contanto que`. Зверніть увагу: `desde que` у значенні «за умови, що» бере conjuntivo (`Desde que voltes cedo, podemos sair`), а в часовому значенні «відтоді як» може мати indicativo (`Desde que cheguei, tudo mudou`).",
        examples: [
          ex("Fica embora estejas cansado.", "Залишайся, хоч ти й стомлений."),
          ex("Podes ir desde que voltes cedo.", "Можеш іти, якщо повернешся рано."),
        ],
      },
      {
        title: "Час: ще не сталося",
        body: "`antes que`; `até que` коли межа ще попереду; `quando` / `assim que` / `logo que` у майбутньому — **futuro do conjuntivo**. `depois que` із завершеною фактичною подією — indicativo; з майбутньою подією можливий futuro do conjuntivo. Після `quando` у деяких формальних або юридичних контекстах трапляється presente do conjuntivo з узагальненим eventuality-прочитанням, але це не базова повсякденна модель.",
        examples: [
          ex("Telefono antes que eles saiam.", "Зателефоную, поки вони не вийшли."),
          ex("Quando saírem, fecha a porta.", "Коли вийдуть, зачини двері."),
        ],
      },
      {
        title: "Невизначений референт у відносних",
        body: "Шукаємо / хочемо / немає такого X, який би… — кон'юнктив. Конкретний відомий X — індикатив.",
        examples: [
          ex("Não há ninguém que saiba disto.", "Немає нікого, хто б це знав."),
          ex("Quero um quarto que tenha vista.", "Хочу кімнату з видом."),
        ],
      },
    ],
    examples: [
      ex("Mesmo que chova, vamos.", "Навіть якщо дощитиме, ми підемо."),
      ex("Faz isso sem que ninguém perceba.", "Зроби це так, щоб ніхто не помітив."),
      ex("Caso precises, liga.", "Якщо знадобиться, дзвони."),
    ],
    markers: [
      "querer que",
      "é pena que",
      "é preciso que",
      "duvidar que",
      "não achar que",
      "para que",
      "embora",
      "mesmo que",
      "antes que",
      "desde que",
      "talvez",
      "caso",
    ],
    exceptions:
      "`esperar que` («сподіватися») — кон'юнктив. `esperar que` у значенні «чекати, поки факт станеться» може піти в індикатив або іншу конструкцію (`espero aqui até ele chegar`).\n\n`sentir que` «відчувати, що (факт)» — індикатив; `sentir que` / `sentir muito que` «шкодувати» — кон'юнктив.",
    mistakes: [
      mistake(
        "Embora está frio, saímos.",
        "Embora esteja frio, saímos.",
        "`embora` майже завжди кон'юнктив.",
      ),
      mistake(
        "É verdade que ele seja médico? (нейтральне питання про факт)",
        "É verdade que ele é médico?",
        "Запит на підтвердження факту — індикатив. Кон'юнктив звучав би як оцінка / сумнів іншого типу.",
      ),
    ],
    ukrainian:
      "Українські сполучники `щоб`, `хоч`, `перш ніж`, `може` частково підказують клас, але португальське `que` саме по собі нічого не вирішує. Дивіться предикат зліва від `que`.",
    brPt:
      "Базові семантичні класи спільні, але вибір між indicativo та conjuntivo в додаткових реченнях може варіювати. Дослідження описують alternância після предикатів переконання й бажання, зокрема в PT-BR; вона залежить від значення предиката, контексту та того, наскільки мовець стверджує пропозицію. Не подавайте кожен лексичний тригер як безвинятковий у всіх різновидах.\n\nPT-BR часто використовує явне `você` у `espero que você venha`; у PT-PT підмет може бути опущений, якщо його зрозуміло з форми дієслова.",
    regional:
      "`oxalá` і `tomara que` можуть виражати побажання; їхня частотність і стилістичне забарвлення різняться між спільнотами. Не встановлюйте жорсткої межі «одне слово — одна країна» без корпусних даних для конкретного регіону.",
    depth: "high",
    status: "review",
    reviewedAt: "2026-12-11",
    sources: [
      {
        label: "Marques (2024) — A unitary account of indicative/subjunctive mood choice",
        url: "https://doi.org/10.1515/probus-2024-2007",
        note: "Семантичний аналіз вибору indicativo/conjuntivo в PT-PT і розмовної варіантності в комплементних реченнях PT-BR.",
      },
      {
        label: "Araújo & Gonçalves (2023) — Verbal mood distribution in Brazilian Portuguese",
        url: "https://doi.org/10.13102/cl.v24i2.9643",
        note: "Описує розподіл способів після епістемічних, директивних, бажальних і предикатів переконання.",
      },
      {
        label: "Ciberdúvidas — Presente do conjuntivo: talvez esteja",
        url: "https://ciberduvidas.iscte-iul.pt/consultorio/perguntas/null/39213",
        note: "Пояснює, як позиція talvez впливає на вибір conjuntivo або indicativo.",
      },
      {
        label: "Ciberdúvidas — Verbo crer e modo verbal",
        url: "https://ciberduvidas.iscte-iul.pt/consultorio/perguntas/verbo-crer-e-modo-verbal-creio-que-ouca-fantamas/37336",
        note: "Показує, як після предикатів переконання indicativo або conjuntivo відображають ступінь зобов'язання мовця щодо істинності пропозиції.",
      },
      {
        label: "Ciberdúvidas — Quando e se seguidos do presente do conjuntivo",
        url: "https://ciberduvidas-ql.iscte-iul.pt/consultorio/perguntas/quando-e-se-seguidos-do-presente-do-conjuntivo/37488",
        note: "Уточнює співвідношення presente та futuro do conjuntivo в часових і умовних підрядних.",
      },
      {
        label: "Ciberdúvidas — Se + indicativo",
        url: "https://ciberduvidas.iscte-iul.pt/consultorio/perguntas/null/36856",
        note: "Розрізняє фактичні, гіпотетичні й контрфактичні умовні речення.",
      },
    ],
    tables: [
      {
        caption: "Класи, не «магічні слова»",
        headers: ["Клас", "Типові одиниці", "Спосіб"],
        rows: [
          ["воля", "querer, pedir, exigir", "conjuntivo"],
          ["оцінка", "é pena, é bom, lamento", "conjuntivo"],
          ["сумнів / запер. думка", "duvidar, não acho", "conjuntivo"],
          ["мета", "para que, a fim de que", "conjuntivo"],
          ["допустовість", "embora, mesmo que", "conjuntivo"],
          ["відкрите майб. час/умова", "quando, se, assim que", "futuro do conjuntivo"],
          ["факт / знання", "sei, é verdade, noto", "indicativo"],
        ],
      },
    ],
  },
  {
    id: "subjunctive-not",
    slug: "not-used",
    category: "moods",
    titleUk: "Коли кон'юнктив НЕ ставиться",
    titlePt: "Quando não usar",
    titleEn: "When not to use subjunctive",
    summary: "Коли мовець стверджує факт: знання, сприйняття, звичні події та конкретні референти; де проходять межі цього правила.",
    aliases: [
      "не кон'юнктив",
      "indicativo",
      "коли не ставити суб'юнктив",
      "не використовувати conjuntivo",
    ],
    related: ["subjunctive-triggers", "indicative-vs-subjunctive", "subjunctive-logic"],
    intro:
      "У стандартній нейтральній моделі **indicativo** вживається, коли мовець подає підрядну пропозицію як факт, знання, сприйняту реальність або звичну подію. Саме слово `que` не вимагає conjuntivo: спосіб залежить від значення головного предиката, часової перспективи та того, чи мовець стверджує зміст.\n\nНе визначайте спосіб лише за українським перекладом. Перевірте, чи мовець бере на себе відповідальність за істинність підрядної пропозиції, чи подає її як бажану, шукану, сумнівну або ще не реалізовану.",
    formulas: [
      {
        label: "Факт",
        pattern: "Vconhecimento / percepção / afirmação + que + Vind",
      },
    ],
    formation:
      "Це сторінка не про парадигму, а про межі. Дивіться предикати факту й сполучники, які подають подію як здійснену.",
    uses: [
      {
        title: "Знання, сприйняття, доказ",
        body: "Коли мовець стверджує результат знання або сприйняття: `saber, notar, perceber, ver, ouvir, sentir` (фізично), `observar, provar, demonstrar, ser verdade, ser certo, ser óbvio, estar claro`. Вирішальне значення має фактичне прочитання, а не сам список дієслів.",
        examples: [
          ex("Sei que estás aí.", "Знаю, що ти тут."),
          ex("Vi que a porta estava aberta.", "Побачив, що двері були відчинені."),
          ex("É óbvio que precisamos de tempo.", "Очевидно, що нам потрібен час."),
        ],
      },
      {
        title: "Афірмативна думка",
        body: "Коли стверджувальне `achar que, pensar que, acreditar que` подає думку як власне твердження, типовий вибір — indicativo: `Acho que ele tem razão.` Якщо заперечується сам матричний предикат, часто з'являється conjuntivo: `Não acho que ele tenha razão.` Але `Acho que ele não tem razão` має indicativo, бо заперечення міститься всередині підрядної пропозиції.",
        examples: [
          ex("Penso que ela tem razão.", "Думаю, вона має рацію."),
          ex("Acredito que isto vai funcionar.", "Вірю, що це спрацює."),
        ],
      },
      {
        title: "Причина як факт",
        body: "Коли причина подається як факт, типові `porque, pois, já que, como` + indicativo: `Fico em casa porque está a chover.` Якщо мовець заперечує саме причинне пояснення або подає його як нестверджуване, можливий conjuntivo; не перетворюйте правило «причина = indicativo» на абсолют.",
        examples: [
          ex("Fico em casa porque está a chover.", "Сиджу вдома, бо дощить.", { variety: "PT" }),
          ex("Já que vieste, entra.", "Раз уже прийшов, заходь."),
        ],
      },
      {
        title: "Час як факт: минуле й звичка; depois que",
        body: "`quando` + минуле або теперішня звичка — indicativo; майбутня ще не реалізована подія — futuro do conjuntivo (`Quando chegar, telefono.`). `Depois que` з уже здійсненою подією — indicativo (`Depois que ele saiu, liguei`), але з майбутньою — futuro do conjuntivo (`Depois que ele sair, ligaremos`). `Enquanto` як одночасний факт — indicativo.",
        examples: [
          ex("Quando era miúdo, morava no Porto.", "Коли я був малий, жив у Порту."),
          ex("Depois que ele saiu, ligámos.", "Після того як він вийшов, ми зателефонували."),
          ex("Quando chego ao trabalho, bebo café.", "Коли приходжу на роботу, п’ю каву. (звичай)"),
        ],
      },
      {
        title: "Відносні з конкретним референтом",
        body: "Конкретний і відомий референт — indicativo: мовець ідентифікує людину або річ. Якщо референт шукають, не знають, чи він існує, або заперечують його існування, типовий вибір — conjuntivo.",
        examples: [
          ex("O médico que me tratou era excelente.", "Лікар, який мене лікував, був чудовий."),
          ex("Tenho um amigo que vive em Coimbra.", "У мене є друг, який живе в Коїмбрі."),
        ],
      },
      {
        title: "Реальна умова-звичай",
        body: "`Se chove, o trânsito piora` — загальна закономірність, indicativo. `Se chover, telefono` — відкрита умова щодо майбутнього, futuro do conjuntivo. Не плутайте звичний факт із ще не реалізованою майбутньою умовою.",
        examples: [
          ex("Se misturas azul com amarelo, dá verde.", "Якщо змішати синій із жовтим, виходить зелений."),
        ],
      },
    ],
    examples: [
      ex("Notei que ela estava nervosa.", "Я помітив, що вона нервувала."),
      ex("O facto é que ninguém veio.", "Факт у тому, що ніхто не прийшов."),
      ex("Como estava tarde, voltámos.", "Оскільки було пізно, ми повернулися."),
    ],
    markers: [
      "sei que",
      "é verdade que",
      "acho que",
      "porque",
      "depois que",
      "quando (звичай / минуле)",
      "ver que",
      "o facto de que",
    ],
    exceptions:
      "`não que` + кон'юнктив існує як зняття твердження: `Não que eu queira interferir…`. Це вже не факт.\n\n`o facto de que` зазвичай індикатив; `o facto de` + особовий інфінітив — паралель без способу.",
    mistakes: [
      mistake(
        "Sei que ele esteja doente.",
        "Sei que ele está doente.",
        "Знання стверджує факт.",
      ),
      mistake(
        "Quando eu era criança, fosse feliz.",
        "Quando eu era criança, era feliz.",
        "Минулий час-рамка — індикатив. Кон'юнктив тут нізвідки.",
      ),
      mistake(
        "Acho que não tenhas razão.",
        "Acho que não tens razão. / Não acho que tenhas razão.",
        "Афірмативне `acho que` — індикатив. Кон'юнктив з’являється, коли заперечується саме `achar`.",
      ),
    ],
    ukrainian:
      "Найпевніший тест: чи можна підрядне винести як окреме твердження, яке ви готові захищати? `Він хворий` після `знаю, що` — так → індикатив. Після `хочу, щоб` окреме твердження «ти виходиш» ви якраз *не* робите → кон'юнктив.",
    brPt:
      "У PT-BR описано варіантність indicativo/conjuntivo в окремих підрядних додаткових реченнях. Marques (2024) відзначає, зокрема, розмовний indicativo після `querer` — предиката, який у стандартній моделі керує conjuntivo. Araújo та Gonçalves (2023) показують, що розподіл залежить від типу предиката й контексту: від епістемічних предикатів, які схиляють до indicativo, до директивних, які схиляють до conjuntivo. Це не означає, що будь-яка заміна способу прийнятна в будь-якому регістрі. Для фактичного `Sei que ele está doente` indicativo залишається базовою моделлю.",
    regional:
      "Не переносіть висновки про PT-PT або PT-BR автоматично на Анголу, Мозамбік, Кабо-Верде та інші португаломовні спільноти. Для регіонального опису потрібні окремі корпусні або соціолінгвістичні дані; ця сторінка подає базову навчальну модель і окремо позначає засвідчену варіантність PT-BR.",
    depth: "high",
    status: "review",
    reviewedAt: "2026-12-11",
    sources: [
      {
        label: "Marques (2024) — A unitary account of indicative/subjunctive mood choice",
        url: "https://doi.org/10.1515/probus-2024-2007",
        note: "Peer-reviewed analysis of indicative/subjunctive choice in European Portuguese and documented colloquial indicative in complement clauses of querer in Brazilian Portuguese.",
      },
      {
        label: "Araújo & Gonçalves (2023) — Verbal mood distribution in Brazilian Portuguese",
        url: "https://doi.org/10.13102/cl.v24i2.9643",
        note: "Describes mood distribution in BP complement clauses, distinguishing epistemic, directive, belief and desiderative predicates and contexts of alternation.",
      },
    ],
    tables: [
      {
        caption: "Так / ні",
        headers: ["Предикат / сполучник", "Спосіб", "Чому"],
        rows: [
          ["sei que", "indicativo", "знання"],
          ["quero que", "conjuntivo", "воля"],
          ["acho que", "indicativo", "думка як твердження"],
          ["não acho que", "conjuntivo", "твердження знято"],
          ["porque", "indicativo", "причина-факт"],
          ["para que", "conjuntivo", "мета"],
          ["depois que (факт)", "indicativo", "подія подана як сталася"],
          ["depois que (майбутнє)", "fut. conjuntivo", "подія ще не реалізована"],
          ["antes que", "conjuntivo", "ще не сталося"],
          ["quando (звичай)", "indicativo", "факт звички"],
          ["quando (майбутня рамка)", "fut. conjuntivo", "відкрите майбутнє"],
        ],
      },
    ],
  },
  {
    id: "subjunctive-logic",
    slug: "logic",
    category: "moods",
    titleUk: "Семантична логіка кон'юнктива",
    titlePt: "Lógica do conjuntivo",
    titleEn: "Subjunctive logic",
    summary: "Асерція, оцінка, бажання й гіпотеза: чому conjuntivo не означає «неправду» або просто невпевненість.",
    aliases: ["логіка кон'юнктива", "не-факт", "irrealis", "lógica do subjuntivo"],
    related: ["indicative-vs-subjunctive", "subjunctive-triggers", "subjunctive-not"],
    intro:
      "Conjuntivo не означає, що підрядна пропозиція неправдива. Він часто з'являється, коли мовець **не подає її як самостійне твердження**, а вбудовує в бажання, оцінку, сумнів, мету, умову або пошук невідомого референта. Indicativo типовий, коли мовець бере на себе відповідальність за пропозицію як за факт або власне твердження.\n\nЦе корисна навчальна евристика, а не двійкова система «реальне / нереальне». Оцінний предикат (`é pena que`) може пресупонувати, що подія справді відбулася, але не стверджує її як нову інформацію: мовець оцінює її. Натомість `acho que` може виражати невпевненість, але все одно подавати зміст як власне твердження. У деяких предикатах переконання можливі обидва способи з різними відтінками.",
    formulas: [
      {
        label: "Асерція vs не-асерція",
        pattern: "ASSERT(p) → indicativo (типово); NÃO-ASSERT(p) → conjuntivo (типово)",
      },
    ],
    formation:
      "Логіка не утворює форм — вона вибирає спосіб. Форми див. на сторінках часів кон'юнктива.",
    uses: [
      {
        title: "Не стверджую p",
        body: "Воля, наказ, мета, можливість, сумнів: p ще немає в світі дискурсу як факт.",
        examples: [
          ex("Quero que p. → Quero que venhas.", "Хочу p. p не твердиться."),
        ],
      },
      {
        title: "Оцінюю p, не повідомляю p",
        body: "`É estranho que ele não tenha ligado` — ми можемо вже знати, що не подзвонив; речення оцінює це. Кон'юнктив.",
        examples: [
          ex("É estranho que ele não tenha ligado.", "Дивно, що він не подзвонив."),
        ],
      },
      {
        title: "p як умова рамки, не як подія-факт",
        body: "`Se vier` не каже «він прийде». Воно відкриває гілку світу. Майбутній кон'юнктив — підтип цієї логіки, специфічний для майбутньої відкритої рамки.",
        examples: [
          ex("Se vier, falamos. Se não vier, escrevemos.", "Дві відкриті гілки, жодна не стверджена."),
        ],
      },
      {
        title: "Чому «невпевненість» — погане правило",
        body: "`Acho que ele está doente` — мовець може сумніватися, але подає це як власне твердження → типовий indicativo. `É pena que esteja doente` — мовець може знати факт напевно, але оцінює його → conjuntivo. Водночас `Acredito que ele esteja doente` можливе в модальному прочитанні, коли мовець не бере на себе повної відповідальності за істинність пропозиції.",
        examples: [
          ex("Acho que está doente. (твердження, ind.)", "Думаю, він хворий."),
          ex("Acredito que esteja doente. (модальне прочитання, conj.)", "Вірю / припускаю, що він хворий."),
          ex("É pena que esteja doente. (оцінка, conj.)", "Шкода, що він хворий."),
        ],
      },
    ],
    examples: [
      ex("Não que eu queira criticar, mas isto não funciona.", "Не те щоб я хотів критикувати, але це не працює."),
      ex("Seja qual for a decisão, cumpro.", "Якою б не була ухвала, я виконаю."),
    ],
    markers: ["не-асерція", "оцінка", "воля", "відкрита гілка", "шуканий референт"],
    exceptions:
      "Лексикалізація: деякі вирази «застигли» в одному способі (`oxalá` + conj., `já que` + ind.). Логіка пояснює більшість, не обов’язково кожен ідіоматичний залишок.",
    mistakes: [
      mistake(
        "Правило: «якщо невпевнений — завжди кон'юнктив». Acho que seja tarde.",
        "Acho que é tarde. (нейтральне твердження)",
        "У нейтральному асертивному `acho que` типовий indicativo. Але деякі предикати переконання допускають conjuntivo в модальному прочитанні; вибір не можна звести до рівня впевненості.",
      ),
    ],
    ukrainian:
      "Українська кодує не-асерцію сполучником (`щоб` vs `що`), інфінітивом, умовним `-би`, модальними словами. Португальська часто лишає той самий `que` і змінює спосіб дієслова. Перекладайте операцію, не шукайте морфему-відповідник.",
    brPt:
      "Базова семантична відмінність між твердженням та нествердженим змістом спільна для PT-PT і PT-BR. Водночас у PT-BR описана варіантність indicativo/conjuntivo після окремих предикатів переконання й бажання. Вибір залежить від значення предиката та позиції мовця, а не лише від країни або ступеня впевненості.",
    regional:
      "Не узагальнюйте окремі результати щодо PT-BR на всі португаломовні спільноти. Для опису контактних різновидів, креольських мов і локальних практик потрібні окремі корпусні дані. Ця стаття пояснює семантичну евристику й документовану варіантність у підрядних реченнях, а не повну соціолінгвістичну карту.",
    depth: "high",
    status: "review",
    reviewedAt: "2026-12-11",
    sources: [
      {
        label: "Marques (2024) — A unitary account of indicative/subjunctive mood choice",
        url: "https://doi.org/10.1515/probus-2024-2007",
        note: "Семантичний аналіз вибору способу та розмовної варіантності в комплементних реченнях португальської.",
      },
      {
        label: "Araújo & Gonçalves (2023) — Verbal mood distribution in Brazilian Portuguese",
        url: "https://doi.org/10.13102/cl.v24i2.9643",
        note: "Порівнює епістемічні, директивні, бажальні й предикати переконання та умови варіантності.",
      },
      {
        label: "Ciberdúvidas — Verbo crer e modo verbal",
        url: "https://ciberduvidas.iscte-iul.pt/consultorio/perguntas/verbo-crer-e-modo-verbal-creio-que-ouca-fantamas/37336",
        note: "Пояснює різницю між indicativo та conjuntivo після предикатів переконання залежно від позиції мовця.",
      },
    ],
    tables: [
      {
        caption: "Операція, не епістемічна шкала",
        headers: ["Речення", "Впевненість", "Асерція?", "Спосіб"],
        rows: [
          ["Sei que está doente", "висока", "так", "indicativo"],
          ["Acho que está doente", "нижча", "так", "indicativo"],
          ["Acredito que esteja doente", "не повна", "ні (модальне прочитання)", "conjuntivo"],
          ["É pena que esteja doente", "висока", "ні (оцінка)", "conjuntivo"],
          ["Quero que esteja em casa", "байдуже", "ні (воля)", "conjuntivo"],
          ["Se estiver doente, fica", "відкрито", "ні (рамка)", "fut. conj."],
        ],
      },
    ],
  },
  {
    id: "imperative-affirmative",
    slug: "imperative",
    category: "moods",
    titleUk: "Стверджувальний імператив",
    titlePt: "Imperativo afirmativo",
    titleEn: "Affirmative imperative",
    summary: "Форми tu / você / nós / vocês.",
    aliases: ["імператив", "наказ", "faz", "faça", "imperativo afirmativo"],
    related: ["imperative-negative", "clitics-imperative", "imperative-regional", "tu-voce"],
    intro:
      "Наказовий спосіб у португальській збирається з двох джерел. Для **tu** ствердження береться з 3-ї особи однини теперішнього індикатива (`fala`, `come`, `abre`) — з окремими суплетивними формами (`sê`, `vai`). Для **você / o senhor / nós / vocês** ствердження збігається з теперішнім кон'юнктивом (`fale`, `falemos`, `falem`).\n\nЗаперечення *всіх* осіб іде від кон'юнктива: це вже наступна стаття. Не утворюйте `*não fala` як нейтральний наказ до `tu`.",
    formulas: [
      {
        label: "tu ствердження",
        pattern: "V 3sg presente indicativo",
        note: "fala, come, abre, vai, faz, sê — не *fales*.",
      },
      {
        label: "você / nós / vocês ствердження",
        pattern: "V presente do conjuntivo",
        note: "fale, falemos, falem.",
      },
    ],
    formation:
      "**tu ствердження = 3 sg presente do indicativo** (мінус кінцеве `-s` 2 sg, що дає ту саму форму):\n`falas` → `fala`; `comes` → `come`; `partes` → `parte`.\n\nНеправильні tu:\n`ser` → `sê` (не `é`)\n`estar` → `está`\n`ir` → `vai`\n`fazer` → `faz`\n`dizer` → `diz`\n`ter` → `tem`\n`vir` → `vem`\n`pôr` → `põe`\n`ver` → `vê`\n`trazer` → `traz`\n`sair` → `sai`\n`dar` → `dá`\n\n**você** = 3 sg кон'юнктива: `fale, coma, parta, seja, vá, faça, diga, tenha`.\n**nós** = 1 pl кон'юнктива: `falemos, sejamos, vamos` (часто перифраза `vamos + INF`).\n**vocês** = 3 pl кон'юнктива: `falem, sejam, vão, façam`.\n**vós** (книжне): від інфінітива `-i` / `-ei`: `falai, comei, parti, sede, ide`.",
    uses: [
      {
        title: "Прямий наказ і прохання до tu",
        body: "Неформальне PT-PT і частина PT-BR.",
        examples: [
          ex("Fala mais alto.", "Говори голосніше."),
          ex("Sê paciente.", "Будь терплячим."),
          ex("Vem cá.", "Іди сюди."),
          ex("Diz a verdade.", "Скажи правду."),
        ],
      },
      {
        title: "Наказ до você / o senhor",
        body: "Форма 3-ї особи кон'юнктива. У письмовому PT-BR це базова форма на «ви/ти».",
        examples: [
          ex("Fale mais alto, por favor.", "Говоріть голосніше, будь ласка."),
          ex("Seja breve.", "Будьте стислими."),
          ex("Faça o favor de esperar.", "Будьте ласкаві зачекати."),
        ],
      },
      {
        title: "Запрошення «давайте»: nós",
        body: "`Falemos disso.` Часто замінюється на `vamos falar disso`, нейтральніше в обох різновидах.",
        examples: [
          ex("Vamos sair.", "Ходімо."),
          ex("Sejamos honestos.", "Будьмо чесними."),
        ],
      },
      {
        title: "Клитики в ствердженні",
        body: "Стверджувальний імператив у нормі ставить клитик **після** дієслова: `diz-me`, `fale-me`, `esperem-nos`. У розмовному PT-BR часто `me diz`, `me fala` — прокліза, дуже характерна.",
        examples: [
          ex("Diz-me a verdade.", "Скажи мені правду.", { variety: "PT" }),
          ex("Me diz a verdade.", "Скажи мені правду.", { variety: "BR", register: "colloquial" }),
          ex("Faz-me um favor.", "Зроби мені послугу.", { variety: "PT" }),
        ],
      },
    ],
    examples: [
      ex("Olha para mim.", "Подивись на мене."),
      ex("Abre a janela.", "Відчини вікно."),
      ex("Põe o casaco.", "Одягни пальто."),
      ex("Tenham paciência.", "Майте терпіння."),
    ],
    markers: ["sê", "vai", "faz", "diz", "fala", "fale", "vamos + INF"],
    exceptions:
      "`ser` → tu `sê`, você `seja`. Ніколи `*é` як наказ.\n`ir` → tu `vai`, você `vá`, vocês `vão`. `vai você` як емфаза існує.\nПисаний наголос: `dá`, `está`, `vê`, `põe` зберігаються в наказі.",
    mistakes: [
      mistake(
        "É bom! (як наказ «будь добрим»)",
        "Sê bom. / Seja bom.",
        "`é` — індикатив, не імператив `ser`.",
      ),
      mistake(
        "Fales com ela. (ствердження до tu)",
        "Fala com ela.",
        "Стверджувальний tu — `fala`. `fales` — заперечення `não fales` або кон'юнктив.",
      ),
      mistake(
        "Me diz, por favor. як єдина «правильна» форма для PT-PT",
        "Diz-me, por favor.",
        "У PT-PT нормі ствердження — енкліза. `me diz` — бразильська розмовна прокліза.",
      ),
    ],
    ukrainian:
      "Український наказ `говори` / `говоріть` не змінює основи між ствердженням і запереченням (`не говори`). Португальський tu змінює: `fala` vs `não fales`. Це треба ставити як окрему звичку, не як «додати não».",
    brPt:
      "PT-PT: живий tu-імператив `fala, vem, diz`. você-імператив ввічливіший / дистантніший.\nPT-BR: у більшості регіонів базовий наказ — форма `você` (`fala` як tu-форма все одно дуже частотна в розмові: `olha`, `espera`, `vem`). Південь / північ / частини Northeast зберігають `tu` з різним узгодженням.",
    regional:
      "Див. сторінку регіонального імператива. В Анголі міський наказ часто на `você` (`fale`), поряд із tu.",
    tables: [
      {
        caption: "Стверджувальний імператив",
        headers: ["Особа", "falar", "ser", "ir", "fazer", "dizer"],
        rows: [
          ["tu", "fala", "sê", "vai", "faz", "diz"],
          ["você", "fale", "seja", "vá", "faça", "diga"],
          ["nós", "falemos", "sejamos", "vamos", "façamos", "digamos"],
          ["vós", "falai", "sede", "ide", "fazei", "dizei"],
          ["vocês", "falem", "sejam", "vão", "façam", "digam"],
        ],
      },
    ],
  },
  {
    id: "imperative-negative",
    slug: "imperative-negative",
    category: "moods",
    titleUk: "Заперечний імператив",
    titlePt: "Imperativo negativo",
    titleEn: "Negative imperative",
    summary: "Заперечні накази в різних особах: форми presente do conjuntivo, прокліза клитиків і регіональна варіантність PT-BR.",
    aliases: ["заперечний імператив", "não faças", "não fale", "imperativo negativo"],
    related: ["imperative-affirmative", "presente-subjuntivo", "clitics-imperative"],
    intro:
      "У стандартній парадигмі заперечний наказ утворюється за допомогою `não` та відповідної форми **presente do conjuntivo**: `Não fales.` `Não fale.` `Não falemos.` `Não falem.` Для `tu` стверджувальна й заперечна форми різняться (`Fala!` / `Não fales!`); для `você` обидві збігаються з формами conjuntivo (`Fale!` / `Não fale!`).\n\nЦе базова навчальна модель, а не твердження, що всі носії в усіх регіонах уживають лише ці форми. У розмовному PT-BR засвідчена варіантність імператива, зокрема форм типу `não fala`; її розподіл залежить від регіону, синтаксичного контексту та мовленнєвої практики. Не змішуйте стандартну парадигму з описом живого мовлення.",
    formulas: [
      {
        label: "Усі особи",
        pattern: "NEG + Vconj.pres",
        note: "Não fales / não fale / não falemos / não falem.",
      },
    ],
    formation:
      "Для стандартного заперечного імператива візьміть відповідну особову форму presente do conjuntivo й поставте перед нею `não`: `não fales`, `não fale`, `não falemos`, `não falem`. Клитик стоїть **перед** дієсловом: `não me digas`, `não se preocupe`. Заперечення є тригером проклізи.\n\nДля `tu` зіставте дві форми: стверджувальне `fala`, але заперечне `não fales`. Для `você` модель симетрична: `fale` / `não fale`.",
    uses: [
      {
        title: "tu",
        body: "У стандартній парадигмі — форма 2-ї особи однини presente do conjuntivo. У PT-PT це звичайна модель неформального звертання на `tu`; у PT-BR розподіл `tu` та відповідних форм змінюється регіонально.",
        examples: [
          ex("Não fales assim.", "Не говори так."),
          ex("Não vás para lá.", "Не ходи туди."),
          ex("Não sejas mau.", "Не будь злим."),
          ex("Não me digas isso.", "Не кажи мені цього."),
        ],
      },
      {
        title: "você / o senhor",
        body: "Форма 3-ї особи однини presente do conjuntivo, яка узгоджується із `você`, `o senhor` або `a senhora`. У PT-BR це одна з основних стандартних моделей, але не єдина форма, засвідчена в усному мовленні.",
        examples: [
          ex("Não fale com a boca cheia.", "Не розмовляйте з повним ротом."),
          ex("Não se preocupe.", "Не хвилюйтеся."),
          ex("Não faça barulho.", "Не шуміть."),
        ],
      },
      {
        title: "nós / vocês",
        body: "`Não saiamos ainda.` — виразний наказ-запрошення до групи «не виходьмо ще». `Não vamos sair ainda` також може мати спонукальне прочитання, але залежно від контексту це може бути й повідомлення про намір. Для `vocês`: `não saiam`.",
        examples: [
          ex("Não esqueçamos isto.", "Не забуваймо цього."),
          ex("Não abram a porta.", "Не відчиняйте двері."),
        ],
      },
    ],
    examples: [
      ex("Não ponhas os pés em cima da mesa.", "Не клади ноги на стіл."),
      ex("Não tenha pressa.", "Не поспішайте."),
      ex("Não nos esperem.", "Не чекайте на нас."),
    ],
    markers: ["não fales", "não fale", "não sejas", "não vás", "não me + Vconj"],
    exceptions:
      "У розмовному PT-BR трапляються заперечні накази типу `não fala` поряд із формами `não fale` та, у різновидах із `tu`, `não fales`. Це не однакова загальнобразильська модель: дослідження описують географічну варіантність і взаємодію форми імператива із запереченням, займенниками та типом адресата. Для нейтрального навчального письма використовуйте відповідну стандартну парадигму й позначайте розмовні варіанти як такі.",
    mistakes: [
      mistake(
        "Não fala comigo. (як нормативний tu)",
        "Não fales comigo.",
        "Заперечний tu — кон'юнктив `fales`. `não fala` — розмовний BR або 3-тя особа індикатива («він не розмовляє»).",
      ),
      mistake(
        "Não diz-me mentiras.",
        "Não me digas mentiras. / Não me diga mentiras.",
        "Заперечення тягне проклізу й кон'юнктив: `digas` / `diga`, клитик перед дієсловом.",
      ),
      mistake(
        "Não vai embora! (нормативний tu)",
        "Não vás embora!",
        "`ir`: заперечний tu — `não vás`, не `não vai`.",
      ),
    ],
    ukrainian:
      "Українське «не говори» не підказує, що в португальській можна просто додати `não` до стверджувальної форми. У стандартній моделі для `tu` форма змінюється: `fala` → `não fales`; для `você` ствердження й заперечення мають форму conjuntivo: `fale` → `não fale`.",
    brPt:
      "PT-PT: стандартна неформальна модель із `tu` — `não fales`, `não te preocupes`. PT-BR: `não fale`, `não se preocupe` — стандартні форми для `você`; у розмовному мовленні засвідчені й інші моделі, зокрема `não fala`. Їхню прийнятність не можна визначати без регіону й контексту.",
    regional:
      "У PT-BR вибір між формами на зразок `não fala` та `não fale` має географічний розподіл і не зводиться до одного правила для всієї країни. На нього впливають, зокрема, займенник адресата, тип заперечення, позиція об'єктного займенника й локальна мовленнєва норма. У PT-PT стандартна неформальна модель із `tu` використовує `não fales`. Не переносіть окремі результати досліджень на всі регіони Бразилії або на інші португаломовні країни.",
    depth: "high",
    status: "review",
    reviewedAt: "2026-12-11",
    sources: [
      {
        label: "Scherre et al. (2007) — Reflexões sobre o imperativo em Português",
        url: "https://doi.org/10.1590/S0102-44502007000300010",
        note: "Дослідження варіантності імператива в PT-BR і PT-PT; описує географічні відмінності, зокрема в синтаксисі заперечення та позиції об'єктних займенників.",
      },
      {
        label: "Scherre et al. (2007) — повний текст у репозитарії Universidade de Brasília",
        url: "https://repositorio.unb.br/handle/10482/13214",
        note: "Повний текст статті, DELTA 23, спеціальний випуск, с. 193–241.",
      },
    ],
    tables: [
      {
        caption: "Заперечний імператив",
        headers: ["Особа", "falar", "ser", "ir", "fazer"],
        rows: [
          ["tu", "não fales", "não sejas", "não vás", "não faças"],
          ["você", "não fale", "não seja", "não vá", "não faça"],
          ["nós", "não falemos", "não sejamos", "não vamos", "não façamos"],
          ["vocês", "não falem", "não sejam", "não vão", "não façam"],
        ],
      },
      {
        caption: "Ствердження vs заперечення tu",
        headers: ["Дієслово", "Ствердження", "Заперечення"],
        rows: [
          ["falar", "fala", "não fales"],
          ["ser", "sê", "não sejas"],
          ["ir", "vai", "não vás"],
          ["fazer", "faz", "não faças"],
          ["dizer", "diz", "não digas"],
          ["vir", "vem", "não venhas"],
          ["ter", "tem", "não tenhas"],
        ],
      },
    ],
  },
  {
    id: "imperative-regional",
    slug: "imperative-regional",
    category: "moods",
    titleUk: "Імператив: регіональні відмінності",
    titlePt: "Imperativo regional",
    titleEn: "Regional imperative",
    summary: "Як вибір tu / você та регіональна варіантність форм стверджувального й заперечного імператива взаємодіють у PT-PT та PT-BR.",
    aliases: ["імператив BR PT", "tu fala", "você fale", "imperativo regional"],
    related: ["tu-voce", "imperative-affirmative", "imperative-negative", "forms-of-address"],
    intro:
      "Імператив не можна описати однією парою «tu = одна форма, você = інша» для всіх португаломовних регіонів. У стандартній європейській португальській неформальне `tu` зазвичай поєднується з формою стверджувального імператива на кшталт `fala` і заперечним `não fales`; звертання `o senhor / a senhora` використовує форми 3-ї особи: `fale`, `não se preocupe`. У Бразилії співіснують `você`, `tu` та різні моделі узгодження, а розподіл форм імператива має виразну географічну варіантність.\n\nТому `fala` не доводить, що співрозмовника назвали `tu`, а `fale` не є універсальним маркером формальності в кожному регіоні. Описуйте конкретну модель разом із різновидом, регістром і контекстом; не перетворюйте одну регіональну тенденцію на загальнобразильське правило.",
    formulas: [
      {
        label: "PT-PT неформальне",
        pattern: "fala  /  não fales",
        ptEu: "tu + IMP tu",
      },
      {
        label: "PT-BR широка норма",
        pattern: "fale  /  não fale",
        br: "você + IMP 3sg conj.",
        note: "Розмовне BR також: fala / não fala.",
      },
    ],
    formation:
      "Форми ті самі, що на сторінках стверджувального й заперечного імператива. Тут — розподіл.",
    uses: [
      {
        title: "Європейська португальська",
        body: "У стандартній неформальній моделі з `tu` стверджувальний наказ має форму на зразок `espera`, `olha`, `vem`, а заперечний — форму presente do conjuntivo: `não te preocupes`. Для ввічливого звертання `o senhor / a senhora` використовують 3-тю особу: `espere`, `não se preocupe`. Соціальний статус і природність `você` відрізняються за регіонами Португалії, тому не зводьте його до одного сталого значення.",
        examples: [
          ex("Espera aí.", "Зачекай.", { variety: "PT" }),
          ex("Não te sentes aí.", "Не сідай туди.", { variety: "PT" }),
          ex("Faça o favor de entrar.", "Будь ласка, заходьте.", { variety: "PT", register: "formal" }),
        ],
      },
      {
        title: "Бразильська португальська: широка зона você",
        body: "Модель із `você` має узгодження 3-ї особи: `espere`, `olhe`, `venha`, `não se preocupe`. Водночас у розмовному PT-BR широко засвідчені форми типу `olha`, `espera`, `vem cá`, `faz assim` і в контекстах, де адресата називають `você`. Дослідження показують, що співвідношення «імперативної форми 2-ї особи» та «форми, пов'язаної із суб'юнктивом» змінюється географічно; не слід подавати одну форму як єдину живу норму всієї Бразилії.",
        examples: [
          ex("Espera aí um pouco.", "Зачекай трохи.", { variety: "BR", register: "colloquial" }),
          ex("Não se preocupe com isso.", "Не хвилюйтеся за це.", { variety: "BR" }),
          ex("Venha cá, por favor.", "Підійдіть сюди, будь ласка.", { variety: "BR" }),
        ],
      },
      {
        title: "Бразилія з живим tu",
        body: "У деяких бразильських різновидах `tu` співіснує з дієслівною формою 3-ї особи однини: `tu fala`, а не нормативно очікуване для повної парадигми `tu falas`. У таких системах імператив `fala` може поєднуватися з займенником `tu`; заперечні форми також варіюють. Це регіональна розмовна модель, а не універсальна рекомендація для нейтрального письма. Географічну карту не можна звести до одного поділу на штати: дослідження фіксують внутрішню варіантність і взаємодію кількох соціолінгвістичних чинників.",
        examples: [
          ex("Tu vem aqui. / Vem aqui, tu.", "Іди сюди.", { variety: "BR", register: "colloquial" }),
        ],
      },
      {
        title: "Прокліза vs енкліза",
        body: "PT-PT ствердження: `diz-me`. PT-BR розмовне: `me diz`. Заперечення в обох: прокліза `não me digas` / `não me diga`.",
        examples: [
          ex("Diz-me tudo.", "Скажи мені все.", { variety: "PT" }),
          ex("Me conta tudo.", "Розкажи мені все.", { variety: "BR", register: "colloquial" }),
        ],
      },
    ],
    examples: [
      ex("Senta-te.", "Сідай.", { variety: "PT" }),
      ex("Senta.", "Сідай.", { variety: "BR", register: "colloquial" }),
      ex("Sente-se, por favor.", "Сідайте, будь ласка.", { register: "formal" }),
    ],
    markers: ["tu fala", "você fale", "me diz", "diz-me", "o senhor espere"],
    exceptions:
      "`olha`, `espera`, `veja bem`, `deixa` як дискурсивні маркери застигли в tu-формі по всьому лузофонному світі, включно з зонами você. Це не доказ, що мовець перейшов на tu.",
    mistakes: [
      mistake(
        "Você falas baixo.",
        "Você fala baixo. / Tu falas baixo.",
        "Не змішуйте займенник однієї системи з флексією іншої в стандарті.",
      ),
      mistake(
        "Não te preocupe. (змішане)",
        "Não te preocupes. (tu) / Não se preocupe. (você)",
        "Клитик і закінчення мають належати одній особі.",
      ),
    ],
    ukrainian:
      "Українське `ти` / `ви` не накладається на `tu` / `você` один до одного. Бразильське `você` часто відповідає українському `ти` за близькістю, але граматично це 3-тя особа. Європейське `você` ближче до холоднуватого `ви`. Імператив треба вчити разом із цією соціальною картою, не як окрему таблицю.",
    brPt:
      "Коротко: у стандартній неформальній моделі PT-PT `tu` поєднується з `fala / não fales`; у звертанні `o senhor/a senhora` — `fale / não se preocupe`. У PT-BR `você` та `tu` співіснують із регіонально змінним узгодженням; розмовне `fala` може вживатися і без займенника `tu`. Позиція клитиків — окрема змінна й не повинна слугувати єдиним тестом для визначення особи.",
    regional:
      "Для PT-BR дослідження імператива засвідчують географічну варіантність форм `fala/fale` та їхню взаємодію із запереченням, об'єктними займенниками й типом адресата. Це не одна проста опозиція «Південь проти решти країни» і не пряме відображення займенника `tu/você`.\n\nУ PT-PT `vocês` зазвичай поєднується з формами 3-ї особи множини (`falem`, `não falem`); `vós` із формами на `-ai/-ei` належить переважно до історичної, літературної або спеціально стилізованої системи, а не до звичайного повсякденного звертання. Не переносіть висновки про Бразилію автоматично на Анголу, Мозамбік, Кабо-Верде чи інші португаломовні спільноти: для них потрібні окремі регіональні дані.",
    depth: "high",
    status: "review",
    reviewedAt: "2026-12-11",
    sources: [
      {
        label: "Scherre et al. (2007) — Reflexões sobre o imperativo em Português",
        url: "https://doi.org/10.1590/S0102-44502007000300010",
        note: "Порівняльне дослідження варіантності імператива в PT-BR і PT-PT; описує географічні відмінності та взаємодію із запереченням, об'єктними займенниками й типом адресата.",
      },
      {
        label: "Scherre et al. (2007) — повний текст у репозитарії Universidade de Brasília",
        url: "https://repositorio.unb.br/handle/10482/13214",
        note: "Повний текст статті, сторінки 193–241.",
      },
    ],
    tables: [
      {
        caption: "Наказ «зачекай / не хвилюйся»",
        headers: ["Контекст", "Ствердження", "Заперечення"],
        rows: [
          ["PT-PT, друг", "Espera. / Espera aí.", "Não te preocupes."],
          ["PT-PT, дистанція", "Espere. / Faça o favor de esperar.", "Não se preocupe."],
          ["PT-BR, письмо", "Espere.", "Não se preocupe."],
          ["PT-BR, усне", "Espera. / Espera aí.", "Não se preocupa. / Não se preocupe."],
          ["Південь BR, tu", "Espera.", "Não te preocupes. / Não te preocupa."],
        ],
      },
    ],
  },
];
