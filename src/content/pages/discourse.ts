import type { GrammarPage } from "../types";
import { ex, mistake } from "../helpers";

export const pages: GrammarPage[] = [
  {
    id: "discourse-overview", slug: "overview", category: "discourse",
    titleUk: "Дискурс і зв'язність", titlePt: "Discurso e coesão", titleEn: "Discourse and cohesion",
    summary: "Як речення об'єднуються в текст і як читач відновлює зв'язки між ними.",
    aliases: ["дискурс","discourse","discurso","зв'язність","cohesion"],
    related: ["discourse-markers","cohesion-reference","ellipsis","information-structure"],
    intro: "Граматичне речення ще не є зв'язним текстом. Дискурс організує референти, часову послідовність, причини, контрасти та тему. Португальська використовує займенники, артиклі, повтор, сполучники, дискурсивні маркери й еліпсис.",
    uses: [
      { title: "Анафора", body: "Займенник або означена група повертає читача до вже введеного референта.", examples: [ex("Vi a Maria. Ela estava cansada.","Я побачив Марію. Вона була втомлена.")] },
      { title: "Логічний зв'язок", body: "Маркер може зробити причинно-наслідковий зв'язок явним.", examples: [ex("Estava cansado, por isso fui dormir.","Я був утомлений, тому пішов спати.")] },
    ],
    ukrainian: "Українська має аналогічні засоби зв'язності, але португальський артикль додає інформацію про статус референта.",
  },
  {
    id: "discourse-markers", slug: "markers", category: "discourse",
    titleUk: "Дискурсивні маркери", titlePt: "Marcadores discursivos", titleEn: "Discourse markers",
    summary: "então, afinal, portanto, contudo, aliás, enfim та організація розмови.",
    aliases: ["дискурсивні маркери","marcadores discursivos","então","afinal","aliás","enfim"],
    related: ["discourse-overview","cohesion-reference","information-structure","modal-particles","coordinating","register-and-directness"],
    intro: "Дискурсивний маркер організує взаємозв'язок реплік або частин тексту: сигналізує висновок, контраст, уточнення, повернення до теми чи завершення. Не кожна поява слова автоматично є дискурсивною: então може позначати часову послідовність або висновок, а afinal — буквальне значення «зрештою» чи прагматичне повернення до питання. Функцію визначають контекст, позиція, інтонація та зв'язок із попереднім висловленням.",
    uses: [
      { title: "então", body: "Може виражати часову послідовність («потім»), наслідок/висновок («отже»), перехід або запрошення продовжити розмову. Не перекладайте його одним українським відповідником: у позиції початку репліки Então? воно може підштовхувати співрозмовника продовжити.", examples: [ex("Então, vamos começar.", "Отже, почнімо."), ex("E então?", "Ну і що далі?"), ex("Primeiro fazemos a massa; então juntamos o molho.", "Спочатку готуємо тісто, потім додаємо соус.")] },
      { title: "afinal", body: "Може повертати співрозмовників до головного питання, виражати здивування або підсумок після перегляду обставин. Його не слід автоматично ототожнювати з enfim: їхні значення перетинаються лише в окремих контекстах, а корпусні дослідження описують різні профілі вживання.", examples: [ex("Afinal, o que aconteceu?", "То що ж зрештою сталося?"), ex("Afinal, sempre vais connosco?", "То ти все-таки йдеш із нами?", { variety: "PT" })] },
      { title: "aliás", body: "Додає релевантне уточнення, виправлення або побічну інформацію, яка змінює чи конкретизує попереднє висловлення. «До речі» підходить не в кожному контексті: іноді точніше «власне» або «точніше».", examples: [ex("Aliás, tenho outra pergunta.", "До речі, у мене є ще одне питання."), ex("Não foi ontem; aliás, foi na semana passada.", "Це було не вчора; точніше, минулого тижня.")] },
      { title: "enfim", body: "Може підсумовувати перелік або аргументацію, сигналізувати завершення чи вводити узагальнення. У розмові також може закривати тему з відтінком «ну, коротше». Розрізняйте ці функції за контекстом і регістром.", examples: [ex("Enfim, chegámos a um acordo.", "Зрештою, ми дійшли згоди.", { variety: "PT" }), ex("Enfim, é melhor mudarmos de assunto.", "Коротше, краще змінимо тему.")] },
      { title: "portanto: висновок і позиція", body: "Portanto вводить висновок або наслідок. У сучасних описах PT-PT його часто аналізують як зв'язковий прислівник/конектор, а не як звичайний сурядний сполучник; традиційна шкільна термінологія може називати його conclusiva. На відміну від e або mas, portanto може стояти не лише на початку другої частини: у середині речення його зазвичай відокремлюють комами. Не зводьте різницю між термінами до «правильно/неправильно» — вона залежить від граматичної моделі.", examples: [ex("Não estudei para o exame; não fui, portanto, aprovado.", "Я не готувався до іспиту; отже, не склав його.", { variety: "PT" }), ex("Não estudei para o exame, não fui aprovado, portanto.", "Я не готувався до іспиту, тож не склав його.", { variety: "PT" })] },
      { title: "contudo: контраст без сполучника mas", body: "Contudo вводить протиставлення, але в багатьох описах PT-PT поводиться як зв'язковий прислівник: може стояти на початку або всередині речення. Це відрізняє його від mas, яке як сурядний сполучник займає початкову позицію відповідної координованої частини. У середині речення contudo відокремлюють комами; на початку межу між частинами можна позначити крапкою, крапкою з комою або комою залежно від синтаксису та паузи.", examples: [ex("Estou constipado. Vou, contudo, trabalhar.", "Я застудився. Проте піду на роботу.", { variety: "PT" }), ex("Estou constipado. Contudo, vou trabalhar.", "Я застудився. Однак піду на роботу.", { variety: "PT" }), ex("Estou constipado, mas vou trabalhar.", "Я застудився, але піду на роботу.", { variety: "PT" })] }
    ],
    mistakes: [
      mistake("вивчати então = «тоді» у всіх випадках", "визначати часову, висновкову або розмовно-організаційну функцію за контекстом", "Те саме слово може зв'язувати події в часі, робити висновок або керувати чергою реплік."),
      mistake("вважати portanto і contudo звичайними сполучниками на кшталт mas", "перевіряти позицію конектора та його можливість переміщення всередині речення", "У сучасних описах PT-PT ці одиниці часто аналізують як зв'язкові прислівники, хоча термінологія різних граматик не цілком однакова.", "predicted-l1-transfer", "high"),
      mistake("перекладати afinal та enfim як взаємозамінні «зрештою»", "розрізняти повернення до питання, здивування, підсумок і завершення", "Дослідження корпусного вживання виявляють різні прагматичні профілі двох маркерів.")
    ],
    regional: "Наведені приклади з contudo та portanto і класифікаційні зауваги спираються переважно на опис PT-PT. Не слід механічно переносити шкільну термінологію Португалії на граматики Бразилії: у бразильській традиції класифікація сполучників і прислівників може бути іншою. Частотність окремих маркерів також залежить від регіону, жанру, покоління та ступеня формальності.",
    brPt: "Для PT-PT важливо розрізняти сурядний сполучник mas і зв'язкові прислівники contudo/porém/todavia, які можуть переміщуватися всередині речення. У PT-BR навчальні граматики можуть класифікувати деякі з цих одиниць як adversative conjunctions; у довіднику використовуйте нейтральніший термін «конектор» там, де класифікація залежить від теоретичної моделі.",
    ukrainian: "Українські «отже», «тому», «проте», «однак», «до речі», «власне», «зрештою» та «коротше» перекривають лише частину функцій. Обирайте відповідник за дискурсивною дією, а не за словниковою парою.",
    sources: [
      { label: "Ciberdúvidas — A classe de palavras de portanto", url: "https://ciberduvidas.iscte-iul.pt/consultorio/perguntas/a-classe-de-palavras-de-portanto/32536" },
      { label: "Ciberdúvidas — Conjunções e advérbios conectivos", url: "https://ciberduvidas.iscte-iul.pt/consultorio/perguntas/conjuncoes-correlativas-conjuncoes-subordinativas-e-adverbios-conectivos/38273" },
      { label: "Ciberdúvidas — Casos de sintaxe de advérbios conetivos: contudo, todavia e porém", url: "https://ciberduvidas.iscte-iul.pt/consultorio/perguntas/casos-de-sintaxe-de-adverbios-conetivos-contudo-todavia-e-porem/30270" },
      { label: "Konrad Szcześniak — O que, afinal, significa afinal?", url: "https://revistaseletronicas.pucrs.br/letronica/article/view/19694" },
      { label: "Ivanete Mileski & Konrad Szcześniak — Competição entre afinal e enfim", url: "https://seer.ufu.br/index.php/dominiosdelinguagem/article/view/28991" },
      { label: "Gustavo Ximenes Cunha — As relações textuais como procedimentos para a atribuição de ações na interação (2024)", url: "https://www.scielo.br/scielo.php?pid=S1981-57942024000100213&script=sci_arttext" }
    ],
  },
  {
    id: "information-structure", slug: "information-structure", category: "discourse",
    titleUk: "Тема, рема і фокус", titlePt: "Estrutura informacional", titleEn: "Information structure",
    summary: "Дане, нове й контрастивне в португальському реченні.",
    aliases: ["інформаційна структура","topic","focus","тема","рема","фокус"],
    related: ["topicalization","right-dislocation","clefts","emphasis-focus","discourse-overview"],
    intro: "Тема — те, про що говоримо; рема — інформація, яку про неї повідомляємо; фокус — елемент, який виділяється як новий або контрастивний. Португальська використовує порядок слів, інтонацію, clefts і займенники.",
    uses: [
      { title: "Тема", body: "Тема може бути винесена ліворуч і задавати рамку.", examples: [ex("Quanto ao projeto, ainda não sei.","Щодо проєкту, я ще не знаю.")] },
      { title: "Контрастивний фокус", body: "Cleft виділяє конкретний елемент.", examples: [ex("Foi a Maria que ligou.","Саме Марія зателефонувала.")] },
      { title: "Новий фокус", body: "Нова інформація часто розташовується праворуч у нейтральному SVO.", examples: [ex("A Maria comprou um carro.","Марія купила автомобіль.")] },
    ],
    mistakes: [mistake("називати будь-яке винесення «фокусом»","відрізняти topic від focus","Винесений елемент може бути темою, а не контрастивним фокусом.")],
    ukrainian: "Українська використовує порядок слів та інтонацію ще вільніше, тому буквальне копіювання португальської позиції не завжди потрібне.",
  },
  {
    id: "ellipsis", slug: "ellipsis", category: "discourse",
    titleUk: "Еліпсис", titlePt: "Elipse", titleEn: "Ellipsis",
    summary: "Пропуск зрозумілих компонентів без втрати граматичності та зв'язності.",
    aliases: ["еліпсис","ellipsis","elipse","пропуск"],
    related: ["discourse-overview","null-subject","coordination","comparatives"],
    intro: "Еліпсис — пропуск компонента, який можна відновити з граматики або контексту. Не кожен пропуск є «неповним реченням». Нульовий підмет у португальській — окреме системне явище; у координації можуть не повторюватися спільні компоненти. Зевгма є різновидом еліпсису, коли пропущений елемент уже був виражений раніше.",
    uses: [
      { title: "Еліпсис без попереднього повтору", body: "Пропущений компонент може бути зрозумілим із ситуації або граматичної форми, навіть якщо його не названо раніше в цьому висловленні.", examples: [ex("Quem quer café? — Eu.", "Хто хоче кави? — Я.")] },
      { title: "Зевгма: вже названий компонент", body: "Зевгма — окремий тип еліпсису: слово або групу пропускають у наступному члені, бо їх уже виразили раніше. Антецедент може бути в попередній частині складного речення або в попередньому реченні; що далі він розташований, то важливіше перевірити, чи немає іншого можливого референта.", examples: [ex("O Pedro foi ao mercado; a Ana, à oficina.", "Педру пішов на ринок; Ана — до майстерні.")] }
    ],
    examples: [
      ex("Eu fui ao mercado e [eu] comprei pão.","Я пішов/пішла на ринок і купив/купила хліб."),
      ex("A Ana gosta de café; o João, de chá.","Ана любить каву; Жуан — чай.",{ variety: "PT", note: "Зевгма: дієслово gosta вже виражене в першій частині й не повторюється в другій." }),
      ex("O Pedro foi ao mercado; a Ana, à oficina.","Педру пішов на ринок; Ана — до майстерні.",{ note: "Зевгма дієслова foi; його пропуск марковано паузою/комою." }),
      ex("Quem quer café? — Eu.","Хто хоче кави? — Я."),
      ex("Eu trabalho mais do que ele.","Я працюю більше, ніж він.",{ note: "Порівняння дозволяє не повторювати предикат, який відновлюється з контексту." }),
    ],
    mistakes: [mistake("називати будь-який еліпсис зевгмою","перевіряти, чи пропущений компонент уже був виражений раніше","Зевгма — підтип еліпсису; якщо компонент лише відновлюється із ситуації, але не був названий, це не зевгма.")],
    ukrainian: "Українська також часто пропускає підмет і повтори. Відмінність — у тому, скільки граматичної інформації можна відновити з дієслівної форми та попереднього контексту.",
    sources: [{ label: "Ciberdúvidas — Um caso de zeugma", url: "https://ciberduvidas.iscte-iul.pt/consultorio/perguntas/um-caso-de-zeugma/35430" }]
  },
  {
    id: "cohesion-reference", slug: "cohesion", category: "discourse",
    titleUk: "Когезія: займенники, повтор і зв'язки", titlePt: "Coesão textual", titleEn: "Textual cohesion",
    summary: "Лексичні й граматичні засоби, які утримують текст разом.",
    aliases: ["когезія","cohesion","coesão","зв'язність тексту"],
    related: ["discourse-overview","discourse-markers","cohesion-reference","relative-pronouns"],
    intro: "Когезія — формальні зв'язки між частинами тексту. Вона включає анафору, повтор, синонімічні заміни, сполучники та часові зв'язки. Правильне окреме речення може стати неприродним у тексті через неправильний референційний ланцюжок. Важливо розрізняти референційну анафору (вираз відсилає до раніше введеного референта) та риторичну анафору (повтор слова або виразу на початку послідовних синтаксичних сегментів для підсилення).",
    uses: [
      { title: "Референційна анафора", body: "Займенник або інший вираз повертає читача до вже введеного референта. Це механізм когезії, а не обов'язково стилістична фігура.", examples: [ex("Vi a Maria. Ela estava cansada.", "Я побачив/побачила Марію. Вона була втомлена.")] },
      { title: "Риторична анафора", body: "Повтор на початку кількох послідовних фраз або сегментів створює ритм, наполегливість і фокус. Повтор може відбуватися і всередині одного речення, якщо кожен повторюваний компонент починає окремий синтаксичний сегмент.", examples: [ex("Sinto-me tão leve, tão fresca, tão feliz.", "Почуваюся такою легкою, такою свіжою, такою щасливою.", { note: "Повтор tão на початку послідовних сегментів; Ciberdúvidas підтверджує риторичну анафору." })] }
    ],
    examples: [
      ex("Comprei um livro. O livro é sobre música.","Я купив книжку. Книжка про музику."),
      ex("A empresa lançou o produto. Este teve grande sucesso.","Компанія випустила продукт. Той мав великий успіх.",{ variety: "PT" }),
      ex("A empresa lançou o produto, que teve grande sucesso.","Компанія випустила продукт, який мав великий успіх."),
    ],
    mistakes: [mistake("міняти референт без маркування","використовувати займенники та артиклі послідовно","Читач має розуміти, до якого референта належить кожен ланцюжок.")],
    ukrainian: "Українська дозволяє більше нульових іменних повторів; португальський вибір артикля часто допомагає читачеві визначити статус референта.",
    sources: [
      { label: "Ciberdúvidas — Anáfora: «tão leve, tão fresca, tão feliz»", url: "https://ciberduvidas.iscte-iul.pt/consultorio/perguntas/anafora-tao-leve-tao-fresca-tao-feliz/38880" },
      { label: "Ciberdúvidas — Referência catafórica / referência anafórica", url: "https://ciberduvidas.iscte-iul.pt/consultorio/perguntas/referencia-cataforica--referencia-anaforica/7015" }
    ],
  },

  {
    id: "anaphora-cataphora", slug: "anaphora-cataphora", category: "discourse",
    titleUk: "Анафора й катафора: референція в тексті", titlePt: "Anáfora e catáfora", titleEn: "Anaphora and cataphora",
    summary: "Як займенники, артиклі та описові групи повертають до попереднього референта або випереджають його появу в тексті.",
    aliases: ["анафора", "катафора", "anaphora", "cataphora", "referência anafórica", "referência catafórica"],
    related: ["discourse-overview", "cohesion-reference", "reference-overview", "articles-definite", "demonstrative-discourse-reference", "relative-pronouns"],
    intro: "Анафора (anáfora) — вираз, чию інтерпретацію пов'язують із уже введеним референтом або змістом. Катафора (catáfora) — вираз, який випереджає повнішу ідентифікацію, подану далі. Це напрямок текстового зв'язку, а не окремий клас займенників: анафоричними й катафоричними можуть бути займенники, артиклеві групи, демонстративи та інші вирази.\n\nВідрізняйте повторну референцію до того самого об'єкта від асоціативного зв'язку: після «будинку» згадка «дах» може бути зрозумілою через знання про частини будинку, але не є кореферентною анафорою.",
    formulas: [
      { label: "Анафоричний ланцюг", pattern: "introducer → pronoun / definite NP / demonstrative", note: "Перший вираз вводить референт; наступний відсилає до нього." },
      { label: "Катафорична конструкція", pattern: "cataphor → later antecedent / explanation", note: "Інтерпретація першого елемента уточнюється наступним фрагментом." },
    ],
    formation: "Типова анафора: неозначена група вводить новий референт, а означений артикль або займенник повертає до нього: Vi um cão. O cão estava molhado. / A Maria entrou. Ela estava cansada. Демонстратив може підхопити не лише іменник, а й цілу пропозицію: Ele cancelou a reunião. Essa decisão surpreendeu todos.\n\nКатафора часто трапляється перед цитатою, поясненням або розкриттям імені: Só então o percebi: o problema era mais grave. / Quando ela chegou, a Ana telefonou imediatamente. У конкретному контексті перевіряйте, чи це справді катафора, а не звичайна займенникова залежність.\n\nРеферент може бути не названий повторно тим самим словом. Ураховуйте число, рід, семантичну сумісність, тематичну доступність і конкуруючі попередні іменні групи. Не вважайте найближчий іменник автоматичним антецедентом. Практична перевірка: встановіть напрямок зв’язку (назад чи вперед), з’ясуйте, чи це той самий референт або асоціативно пов’язана сутність, і перевірте конкуруючі антецеденти за родом, числом, семантичною сумісністю та контекстом.",
    uses: [
      { title: "Анафора через означений артикль", body: "Означена група повторно ідентифікує вже введений референт.", examples: [ex("Vi uma casa. A casa tinha um jardim.", "Будинок вводиться неозначено, а потім відновлюється означеною групою.")] },
      { title: "Анафора через займенник", body: "Займенник продовжує ланцюг референції, якщо антецедент достатньо доступний.", examples: [ex("A Maria encontrou o Rui. Ele estava à espera.", "Ele відсилає до Rui; стать і число допомагають, але контекст усе одно потрібен.")] },
      { title: "Катафора перед поясненням", body: "Вказівний або займенниковий елемент може анонсувати наступний зміст.", examples: [ex("Só queria dizer-te isto: precisamos de conversar.", "Isto передує змісту, який розкривається після двокрапки."), ex("Quando ela entrou, a professora pediu silêncio.", "Перевіряйте контекст, щоб ідентифікувати референта займенника ela.")] },
      { title: "Асоціативний зв'язок, а не кореференція", body: "Другий іменник може бути пов'язаний із першим знанням про типову структуру, а не називати той самий об'єкт.", examples: [ex("Entrámos numa casa. O telhado precisava de obras.", "O telhado — частина будинку, а не той самий референт; це асоціативний зв'язок.")] },
    ],
    tables: [{
      caption: "Напрямок текстового зв’язку",
      headers: ["Тип", "Схема", "Приклад"],
      rows: [
        ["анафора", "референт → повторне відсилання", "Vi um cão. O cão…"],
        ["катафора", "елемент → пізніше розкриття", "Só queria isto: precisamos de falar."],
        ["асоціативний зв’язок", "ціле → частина", "casa → telhado; не кореференція"]
      ]
    }],
    examples: [ex("Comprei um livro. Esse livro é sobre história.", "Анафоричний демонстратив підхоплює раніше введений об'єкт."), ex("Há uma coisa que quero explicar: a decisão foi difícil.", "Катафоричне очікування пояснення через наступну клаузу."), ex("A Ana viu a Beatriz quando ela saiu.", "Неоднозначний антецедент: ela може вимагати контексту, а не лише найближчого іменника.")],
    markers: ["anáfora", "catáfora", "antecedente", "correferência", "coesão referencial", "dêixis textual"],
    exceptions: "Анафора не завжди вимагає буквального повтору іменника; референт може бути відновлений через опис, синонім або асоціативний зв'язок. Катафора не обмежується займенником на початку речення. Терміни в різних теоріях можуть охоплювати різний набір текстових залежностей; у цьому довіднику кореференція й асоціативна анафора розділені.",
    mistakes: [
      mistake("вважати кожен повтор іменника анафорою", "перевірити, чи другий вираз відсилає до того самого референта", "Лексичний повтор може називати інший екземпляр або створювати контраст."),
      mistake("вважати будь-який займенник однозначним за найближчим іменником", "перевірити рід, число, семантику та контекст", "Конкуруючі антецеденти можуть створювати неоднозначність."),
      mistake("називати зв'язок «будинок — дах» кореференцією", "відрізняти асоціативний зв'язок від тотожності референта", "Дах є частиною будинку, але не тим самим об'єктом."),
    ],
    ukrainian: "Українська також має анафору й катафору, але в португальській вибір означеного артикля додає окремий сигнал статусу референта. Порівнюйте не лише займенник, а й перехід від um/uma до o/a та демонстративні групи.",
    brPt: "Базові типи текстової референції спільні. Частотність займенників, демонстративів та означених груп залежить від регістру й дискурсивної структури; не зводьте відмінності до одного правила PT-BR/PT-PT.",
    regional: "Описані механізми є спільними для різновидів португальської; конкретні корпусні частоти й стилістичні вподобання потребують окремого регіонального аналізу.",
    sources: [
      { label: "Ciberdúvidas — Referência catafórica / referência anafórica", url: "https://ciberduvidas.iscte-iul.pt/consultorio/perguntas/referencia-cataforica--referencia-anaforica/7015", note: "Розрізнення катафоричної та анафоричної референції." },
      { label: "Direção-Geral da Educação — Referência deítica e anafórica", url: "https://estudoautonomo.dge.mec.pt/sites/default/files/2025-05/gta-30_portugues.o-ano_tema-6_referencia-deitica-e-referencia-anaforica.pdf#page=5", note: "Текстова дейксис, анафора й катафора у португальській." },
      { label: "Ciberdúvidas — Anáfora", url: "https://ciberduvidas.iscte-iul.pt/consultorio/perguntas/anafora-tao-leve-tao-fresca-tao-feliz/38880", note: "Приклади анафоричних ланцюгів." },
    ],
  },

  {
    id:"paragraph-cohesion",slug:"paragraph-cohesion",category:"discourse",titleUk:"Зв’язність абзацу",titlePt:"Coesão entre frases e parágrafos",titleEn:"Paragraph cohesion",
    summary:"Тематична послідовність, референція, повтор і логічні зв’язки між реченнями.",aliases:["зв’язність абзацу","paragraph cohesion","coesão textual"],
    related:["discourse-overview","cohesion-reference","discourse-markers"],depth:"high",status:"draft",
    intro:"Абзац має тематичну єдність і зрозумілі зв’язки між реченнями. Когезія забезпечується повтором ключових слів, займенниковою референцією, еліпсисом, лексичними ланцюгами й дискурсивними маркерами. Когерентність — ширша смислова цілісність: читач має зрозуміти, чому речення стоять саме в такому порядку.",
    formulas:[{label:"Тема й розвиток",pattern:"topic sentence + support + consequence/example",note:"Почніть із головної думки, потім розгорніть її."},{label:"Референційний ланцюг",pattern:"introduce N → pronoun / synonym / demonstrative",note:"um projeto → o projeto → ele → esta iniciativa."},{label:"Логічний зв’язок",pattern:"claim + connective + consequence/contrast",note:"por isso, contudo, além disso, por exemplo."}],
    examples:[ex("A empresa lançou um novo serviço. O serviço está disponível em todo o país.","Компанія запустила нову послугу. Послуга доступна по всій країні.",{note:"Повтор робить референцію прозорою."}),ex("O relatório apresenta três riscos. Além disso, propõe medidas para os reduzir.","Звіт описує три ризики. Крім того, пропонує заходи для їх зменшення."),ex("O prazo terminou. Por isso, já não aceitamos candidaturas.","Строк завершився. Тому ми більше не приймаємо заявок.")],
    markers:["além disso","por isso","contudo","por exemplo","esta medida"],
    mistakes:[mistake("Використовувати займенник із двома можливими антецедентами","Повторити іменник або вибрати однозначніший спосіб позначення","Займенник має однозначно відсилати до референта."),mistake("Додавати конектори без логічного зв’язку","Спершу визначити логічне відношення, а тоді вибрати конектор","Contudo позначає протиставлення, а не просто наступне речення.")],
    ukrainian:"Українська й португальська використовують схожі засоби когезії, але частотність займенникового повтору та явних зв’язок різниться за жанром. Уникайте механічного перенесення займенників, якщо повтор іменника португальською буде яснішим.",
    tables:[{caption:"Засоби зв’язності",headers:["Засіб","Функція","Приклад"],rows:[["повтор","утримує тему","o projeto → o projeto"],["займенник","відсилає до референта","a empresa → ela"],["демонстратив","підсумовує / виділяє","esta medida"],["маркер","показує логіку","por isso; contudo"],["еліпсис","уникає повтору","Ana trabalha em Lisboa; Rui, no Porto."]]}]
  },
  {
    id:"discourse-modes",slug:"discourse-modes",category:"discourse",titleUk:"Типи дискурсу: розповідь, опис, пояснення й аргументація",titlePt:"Sequências narrativas, descritivas, explicativas e argumentativas",titleEn:"Discourse modes",
    summary:"Мета, структура й мовні засоби чотирьох основних типів тексту.",aliases:["розповідь","опис","пояснення","аргументація","sequências textuais"],
    related:["discourse-overview","paragraph-cohesion","information-structure"],depth:"high",status:"draft",
    intro:"Текст може розповідати про події, описувати об’єкт, пояснювати явище або обґрунтовувати тезу. Це не жорсткі жанри: один документ часто поєднує кілька послідовностей. Розпізнавайте домінантну мету й організацію, а не лише окремі слова-маркери.",
    formulas:[{label:"Розповідь",pattern:"setting → event sequence → outcome",note:"Часові форми й послідовність подій."},{label:"Опис",pattern:"topic → attributes → spatial/functional detail",note:"Іменні групи, прикметники, локативні відношення."},{label:"Пояснення",pattern:"phenomenon → cause/process → result",note:"porque, devido a, portanto, ou seja."},{label:"Аргументація",pattern:"claim → reasons/evidence → counterargument → conclusion",note:"defendo que, uma vez que, contudo, portanto."}],
    examples:[ex("Quando chegou, abriu a porta e entrou.","Коли він прибув, відчинив двері й увійшов.",{note:"Послідовність подій — наративна організація."}),ex("A sala é ampla, luminosa e tem duas janelas.","Кімната простора, світла й має два вікна.",{note:"Набір ознак — опис."}),ex("A água evapora porque recebe energia térmica.","Вода випаровується, тому що отримує теплову енергію.",{note:"Причинне пояснення."}),ex("Defendo esta medida porque reduz custos e melhora o acesso.","Я підтримую цей захід, тому що він знижує витрати й покращує доступ.",{note:"Теза з аргументами."})],
    markers:["quando","depois","em seguida","porque","devido a","defendo que","por conseguinte"],
    mistakes:[mistake("Вважати кожен текст належним лише до одного типу","Визначити основну й допоміжні текстові послідовності","Аргументативний текст може містити опис або розповідь як доказ."),mistake("Визначати тип тексту лише за конекторами","Ураховувати комунікативну мету й макроструктуру тексту","Окреме porque не робить увесь текст пояснювальним.")],
    ukrainian:"Типи текстових послідовностей мають близькі українські відповідники. Засвоюйте структуру: події для розповіді, ознаки для опису, причинний механізм для пояснення, теза й докази для аргументації.",
    tables:[{caption:"Чотири послідовності",headers:["Тип","Мета","Типові засоби"],rows:[["narrative","розповісти події","часові форми, послідовність"],["descriptive","подати ознаки","прикметники, локативи"],["expository","пояснити явище","причина, процес, наслідок"],["argumentative","переконати","теза, аргумент, контраргумент"]]}]
  },
  {
    id: "free-indirect-discourse", slug: "free-indirect-discourse", category: "discourse",
    titleUk: "Вільна непряма мова", titlePt: "Discurso indireto livre", titleEn: "Free indirect discourse",
    summary: "Злиття голосу оповідача й персонажа без типової підрядної рамки непрямої мови.",
    aliases: ["вільна непряма мова", "free indirect discourse", "discurso indireto livre", "free indirect style"],
    related: ["discourse-modes", "discourse-overview", "discourse-markers", "information-structure"],
    depth: "high", status: "draft",
    intro: "Discurso indireto livre — спосіб передавання думок, почуттів або мовлення персонажа, у якому голос оповідача зливається з голосом персонажа. На відміну від прямої мови, немає обов'язкового графічного відокремлення цитати; на відміну від звичайної непрямої мови, зазвичай немає дієслова мовлення з підрядною completiva. Граматична особа (переважно третя особа) й час (імперфект; port. imperfeito, mais-que-perfeito, condicional) часто належать наративному плану, тоді як лексика, вигуки, питання, оцінки та дейктичні орієнтири передають перспективу персонажа. У термінах опису португальського дискурсу це розрізнення між discurso direto, discurso indireto та discurso indireto livre.",
    definition: "Вільна непряма мова — дискурсивна форма, у якій висловлення оповідача й персонажа накладаються: оповідач зберігає третю особу та наративну часову рамку, але передає суб'єктивну дейктичну й експресивну перспективу персонажа.",
    uses: [
      { title: "Пряма мова", body: "Голос персонажа графічно відокремлений; особа, час і просторово-часові дейктики прив'язані до первинної ситуації мовлення.", examples: [ex("Ana pensou: «Já é tarde. Onde está o Rui?»", "Ана подумала: «Уже пізно. Де Руй?»")] },
      { title: "Непряма мова", body: "Зміст інтегровано в матричне речення через дієслово мовлення/думки та підрядну частину; особові й часові орієнтири узгоджуються з рамкою оповідача.", examples: [ex("Ana pensou que já era tarde e perguntou onde estava o Rui.", "Ана подумала, що вже пізно, і запитала, де Руй.")] },
      { title: "Вільна непряма мова", body: "Немає звичайного вводного дієслова й підрядного сполучника, але третя особа та наративний час співіснують із питанням, оцінкою або дейксисом персонажа.", examples: [ex("Ana olhou para o relógio. Já era tarde. Onde estaria o Rui?", "Ана глянула на годинник. Уже було пізно. Де ж був Руй?", { note: "Наративна третя особа й імперфект поєднані з питанням, що відтворює внутрішню перспективу персонажа." })] },
      { title: "Мовні сигнали та межі", body: "Можливі вигуки, риторичні питання, оцінна лексика, інтер'єкції, дискурсивні маркери (bem, ora, pois), переміщення компонентів і характерна фразеологія персонажа. Жоден сигнал окремо не доводить вільної непрямої мови: вирішальними є контекст і змішана перспектива.", examples: [ex("O comboio atrasara-se outra vez. Que azar! Como ia chegar a tempo?", "Потяг знову затримався. Яка невдача! Як же він устигне?", { note: "Експресивні оцінка й питання передають свідомість персонажа в наративній рамці." })] }
    ],
    examples: [
      ex("Ana pensou: «Já é tarde. Onde está o Rui?»", "Ана подумала: «Уже пізно. Де Руй?»"),
      ex("Ana pensou que já era tarde e perguntou onde estava o Rui.", "Ана подумала, що вже пізно, і запитала, де Руй."),
      ex("Ana olhou para o relógio. Já era tarde. Onde estaria o Rui?", "Ана глянула на годинник. Уже було пізно. Де ж був Руй?")
    ],
    mistakes: [
      mistake("вважати будь-яке питання в третій особі вільною непрямою мовою", "перевіряти, чи питання належить перспективі персонажа, а не оповідача", "Третя особа сама по собі не створює змішаного голосу.", "editorial", "high"),
      mistake("механічно перетворювати пряму мову на непряму, змінюючи лише час", "розрізняти синтаксичну інтеграцію, дейксис і голос персонажа", "Вільна непряма мова не є просто пропущеним que після дієслова мовлення.", "editorial", "high")
    ],
    ukrainian: "Українська також використовує вільну непряму мову в художній прозі: граматична рамка оповідача може поєднуватися з питаннями, оцінками й дейксисом персонажа. Тому важливо зіставляти не окремі сполучники, а розподіл голосів, часову рамку й перспективу.",
    regional: "Це наративна техніка, а не окрема граматична відмінність PT-PT/PT-BR. Для регіональних тверджень потрібні окремі корпусні дослідження; приклади тут ілюструють загальний механізм.",
    sources: [
      { label: "Dicionário Terminológico — Discurso indirecto livre", url: "https://dt.dge.mec.pt/index.php?id=n454" },
      { label: "Ciberdúvidas — Discurso direto livre vs. discurso indireto livre", url: "https://ciberduvidas.iscte-iul.pt/consultorio/perguntas/discurso-direto-livre-vs-discurso-indireto-livre/34345" },
      { label: "Ciberdúvidas — Um exemplo de discurso indireto livre", url: "https://ciberduvidas.iscte-iul.pt/consultorio/perguntas/um-exemplo-de-discurso-indireto-livre/34470" },
      { label: "Ministério da Educação de Cabo Verde — Língua Portuguesa, 9.º ano, apêndice gramatical", url: "https://minedu.gov.cv/media/manuais/2023/09/25/CV_L%C3%ADngua_Portuguesa_9.pdf" }
    ]
  },
  {
    id:"formal-journalistic-prose",slug:"formal-journalistic-prose",category:"discourse",titleUk:"Академічна, офіційна й журналістська проза",titlePt:"Prosa académica, formal e jornalística",titleEn:"Academic, formal and journalistic prose",
    summary:"Жанрові очікування, доказовість, атрибуція та структура формального письма.",aliases:["академічна проза","офіційне письмо","журналістський стиль","prosa académica"],
    related:["discourse-overview","paragraph-cohesion","register-and-directness"],depth:"high",status:"draft",
    intro:"Академічна, офіційна й журналістська проза мають різні цілі та редакційні конвенції. Академічний текст визначає терміни, обґрунтовує метод і відокремлює дані від інтерпретації; офіційний документ формулює рішення, вимоги або процедури; журналістський матеріал організує новину й атрибутує джерела.",
    formulas:[{label:"Академічний абзац",pattern:"claim → evidence/source → interpretation → link",note:"Розмежовуйте факт, джерело та висновок."},{label:"Офіційне повідомлення",pattern:"purpose → requirement/action → deadline/contact",note:"Однозначність важливіша за риторичність."},{label:"Журналістський матеріал",pattern:"lead → verified details → attribution/context",note:"Відокремлюйте цитату від переказу."}],
    examples:[ex("Os resultados sugerem uma associação entre as variáveis.","Результати вказують на зв’язок між змінними.",{register:"formal"}),ex("A candidatura deve ser submetida até 30 de junho.","Заявку необхідно подати до 30 червня.",{register:"formal"}),ex("Segundo a organização, a iniciativa será alargada no próximo ano.","За словами організації, наступного року ініціативу буде розширено.",{register:"written"})],
    markers:["os resultados sugerem","de acordo com","nos termos de","segundo","em comunicado","importa salientar"],
    mistakes:[mistake("Подавати інтерпретацію як факт, підтверджений джерелом","Атрибутувати твердження й відокремлювати доказ від висновку","Текст має показувати, хто саме стверджує наведене."),mistake("Ускладнювати лексику, щоб імітувати академічний стиль","Віддавати перевагу точним термінам і явним логічним зв’язкам","Академічність — це точність і доказовість, а не довгі слова.")],
    ukrainian:"Українські жанрові конвенції близькі за функцією, але формули звертання, адміністративна лексика та редакційні практики відрізняються. Перекладайте функцію й жанр, а не окремі кліше.",
    tables:[{caption:"Жанрові відмінності",headers:["Жанр","Пріоритет","Організація"],rows:[["академічний","доказ і поняттєва точність","теза, джерело, аналіз"],["офіційний","однозначна дія/вимога","предмет, норма, строк"],["журналістський","перевірена інформація","лід, деталі, атрибуція"]]}]
  },
  {
    id:"spoken-discourse",slug:"spoken-discourse",category:"discourse",titleUk:"Усне мовлення й розмовний дискурс",titlePt:"Discurso oral e conversação",titleEn:"Spoken discourse",
    summary:"Черги реплік, ремонти, зворотний зв’язок, маркери й контекстуальні еліптичні репліки.",aliases:["усний дискурс","розмовне мовлення","discurso oral","conversação"],
    related:["discourse-overview","discourse-markers","ellipsis","speech-acts"],depth:"high",status:"draft",
    intro:"Усне мовлення формується співрозмовниками в реальному часі. Воно містить чергування реплік, сигнали слухання, самовиправлення, уточнення, перебивання, паузи та контекстуально зрозумілі неповні речення. Це не неправильна письмова мова: усний дискурс має власну організацію взаємодії.",
    formulas:[{label:"Передача черги",pattern:"question / pause / invitation to respond",note:"E tu?; O que acha?; Quer acrescentar alguma coisa?"},{label:"Сигнал слухання",pattern:"pois; sim; claro; estou a ver",note:"Може підтверджувати увагу, не обов’язково згоду."},{label:"Самовиправлення",pattern:"reformulation / repair",note:"Quer dizer…; melhor dizendo…; não, espera…"}],
    examples:[ex("Pois, estou a perceber. Continua.","Так, я розумію. Продовжуй.",{note:"Сигнал слухання підтримує чергу співрозмовника."}),ex("Eu fui ontem… quer dizer, na terça-feira.","Я ходив учора… тобто у вівторок.",{note:"Самовиправлення уточнює інформацію."}),ex("— E depois? — Depois, voltámos para casa.","— А потім? — Потім ми повернулися додому."),ex("Café? — Sim, por favor.","Кави? — Так, будь ласка.",{note:"Контекстуально зрозуміла еліптична пропозиція."})],
    markers:["pois","claro","estou a ver","quer dizer","melhor dizendo","e depois","não é"],
    mistakes:[mistake("Вважати кожну коротку репліку помилкою","Тлумачити неповні репліки з огляду на контекст взаємодії","Коротка репліка може бути повноцінною відповіддю."),mistake("Вважати сигнал слухання вираженням згоди","Розрізняти підтвердження слухання та вираження позиції","Sim або pois можуть лише сигналізувати увагу.")],
    ukrainian:"Українське «угу», «так», «тобто», «а далі?» має функціональні відповідники, але конкретні маркери й частотність різняться. Визначайте, чи pois означає згоду, підтвердження слухання або перехід.",
    tables:[{caption:"Інтеракційні функції",headers:["Функція","Приклад","Дія"],rows:[["підтримка слухання","pois; estou a ver","показує увагу"],["уточнення","quer dizer","переформульовує"],["передача черги","e tu?","запрошує відповідь"],["ремонт","não, espera","виправляє сказане"]]}]
  },
  {
    id:"paraphrase-reformulation",slug:"paraphrase-reformulation",category:"discourse",titleUk:"Парафраз і граматичне переформулювання",titlePt:"Paráfrase e reformulação gramatical",titleEn:"Paraphrase and grammatical reformulation",
    summary:"Лексичний парафраз, актив/пасив і дієслівно-іменникові перетворення.",aliases:["парафраз","переформулювання","paráfrase","reformulação"],
    related:["discourse-overview","cohesion-reference","passive-overview","nominalization"],depth:"high",status:"draft",
    intro:"Парафраз передає зміст іншою формою, зберігаючи ключову пропозицію або комунікативну мету. Лексичний парафраз замінює слова близькими за значенням; граматичне переформулювання змінює синтаксис — наприклад, актив на пасив або дієслівну групу на іменникову. Еквівалентність не означає тотожності стилю, фокусу чи інформаційної структури.",
    formulas:[{label:"Лексичний парафраз",pattern:"X → synonym / explanatory phrase",note:"aumentar → crescer; tomar uma decisão → decidir."},{label:"Актив ↔ пасив",pattern:"agent + verb + object ↔ object + ser + participle",note:"A equipa aprovou o plano. → O plano foi aprovado pela equipa."},{label:"Дієслово ↔ іменник",pattern:"verb phrase ↔ nominalization",note:"A empresa expandiu. → Houve uma expansão da empresa."}],
    examples:[ex("A equipa aprovou a proposta.","Команда схвалила пропозицію."),ex("A proposta foi aprovada pela equipa.","Пропозицію було схвалено командою.",{note:"Пасив змінює фокус і синтаксичний голос."}),ex("A empresa decidiu reduzir custos.","Компанія вирішила скоротити витрати."),ex("A empresa tomou a decisão de reduzir custos.","Компанія ухвалила рішення скоротити витрати.",{note:"Іменникова конструкція може звучати формальніше."})],
    markers:["ou seja","isto é","por outras palavras","quer dizer","em termos simples"],
    mistakes:[mistake("Замінювати слово без перевірки сполучуваності","Перевіряти керування, регістр і сполучуваність","Синоніми не завжди мають однакове керування."),mistake("Вважати, що актив і пасив зберігають той самий фокус","Ураховувати інформаційну структуру й вираженість агенса","Пасив може приховувати агенса й змінювати тематичний фокус.")],
    ukrainian:"Українське переформулювання теж може зберігати пропозицію, але змінювати фокус, регістр або агенса. Перевіряйте керування, час, аспект та інформаційну структуру.",
    tables:[{caption:"Операції переформулювання",headers:["Операція","Початкова форма","Переформульована форма"],rows:[["синонімія","aumentar","crescer"],["актив → пасив","A equipa aprovou o plano.","O plano foi aprovado."],["дієслово → іменник","A empresa expandiu.","Houve uma expansão."]]}]
  },
];
