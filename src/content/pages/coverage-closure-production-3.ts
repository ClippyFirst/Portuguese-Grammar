import type { GrammarPage } from "../types";
import { ex, mistake, page } from "../helpers";

const G1 = "https://gulbenkian.pt/publications/gramatica-do-portugues-vol-i/";
const G2 = "https://gulbenkian.pt/publications/gramatica-do-portugues-vol-ii/";
const G3 = "https://gulbenkian.pt/publications/gramatica-do-portugues-vol-iii/";
const CAMOES = "https://www.instituto-camoes.pt/activity/centro-virtual/referencial-camoes-ple";
const CIB = "https://ciberduvidas.iscte-iul.pt/";

export const pages: GrammarPage[] = [
  page({
    id: "question-tags", slug: "question-tags", category: "syntax",
    titleUk: "Питальні хвостики й питання-підтвердження",
    titlePt: "Perguntas de confirmação e apêndices interrogativos",
    titleEn: "Question tags and confirmation questions",
    summary: "Як мовець перевіряє або підтверджує вже сформоване припущення.",
    aliases: ["питальні хвостики", "питання-підтвердження", "question tags", "perguntas de confirmação"],
    related: ["questions-yesno", "biased-polar-questions", "echo-questions", "discourse-reference"],
    status: "draft", origin: "handwritten", depth: "high", ukrainianContrast: "high",
    intro: "Питання-підтвердження не обов'язково є простим запитом про невідому інформацію. Мовець може вже мати припущення й просити співрозмовника його підтвердити, виправити або відреагувати на нього. У португальській це реалізується не одним універсальним «хвостиком» на зразок англійського, а кількома конструкціями, зокрема повторним полярним питанням, короткими апендиксами та частками.",
    definition: "Питання-підтвердження — питальна конструкція, у якій мовець перевіряє, чи відповідає дійсності вже сформоване припущення або очікування.",
    formulas: [
      { pattern: "Declaração + pergunta de confirmação", note: "Спочатку твердження або припущення, потім окреме питання для перевірки." },
      { pattern: "É verdade que ...?", note: "Лексична модель, що прямо кодує перевірку істинності." },
      { pattern: "..., não é?", note: "Короткий апендикс можливий у відповідних контекстах; його не слід прирівнювати до одного фіксованого англійського шаблону." },
      { pattern: "Afirmativa + não + verbo", note: "У PT-PT після ствердження можливий повтор дієслова з não: A Joana saiu, não saiu?; це не англійська модель зі зміною полярності." },
      { pattern: "Negativa + pois não?", note: "У стандартному PT-PT pois não? уживається після заперечного твердження: A Joana não saiu, pois não?; після ствердження ця модель не підходить." },
      { pattern: "..., né?", note: "У розмовному PT-BR né? — поширений скорочений маркер підтвердження, пов'язаний із não é?; позначайте його регістр." }
    ],
    uses: [
      { title: "Перевірка припущення", body: "Мовець очікує певної відповіді, але залишає співрозмовникові можливість її підтвердити або заперечити.", examples: [ex("Você vem amanhã, não é?", "Ти прийдеш завтра, правда?")] },
      { title: "Уточнення спільного знання", body: "Питання може перевіряти факт, який мовець вважає ймовірним або вже частково відомим обом учасникам.", examples: [ex("A reunião é às três, não é?", "Зустріч о третій, правда?")] },
      { title: "Обережне підтвердження", body: "Питальна форма може бути способом не нав'язувати твердження як безумовно правильне.", examples: [ex("Ele já saiu, não foi?", "Він уже пішов, чи не так?")] },
      { title: "Після ствердження в PT-PT", body: "Можливий як незмінний апендикс não é?, так і повтор дієслова з não. У цій системі не треба механічно копіювати англійське правило про зміну полярності хвостика.", examples: [ex("A Joana saiu, não saiu?", "Жуана пішла, чи не так?"), ex("A Joana saiu, não é?", "Жуана пішла, правда?")] },
      { title: "Після заперечення в PT-PT", body: "Pois não? може підтверджувати заперечне твердження; у нормативному описі це не універсальний хвостик після будь-якої фрази.", examples: [ex("A Joana não saiu, pois não?", "Жуана не пішла, чи не так?")] },
      { title: "Розмовне підтвердження в PT-BR", body: "Né? (пов'язане з não é?) дуже поширене в усному бразильському мовленні. Не варто автоматично переносити його в нейтральний формальний текст або плутати з усіма функціями європейського pois não.", examples: [ex("Você vem amanhã, né?", "Ти завтра прийдеш, так?")] }
    ],
    examples: [
      ex("Você vem amanhã, não é?", "Ти прийдеш завтра, правда?", { purpose: "production" }),
      ex("A reunião é às três, não é?", "Зустріч о третій, правда?", { purpose: "comprehension" }),
      ex("É verdade que ele já saiu?", "Правда, що він уже пішов?", { purpose: "contrast" }),
      ex("A Joana saiu, não saiu?", "Жуана пішла, чи не так?", { purpose: "contrast", variety: "PT" }),
      ex("A Joana não saiu, pois não?", "Жуана не пішла, чи не так?", { purpose: "comprehension", variety: "PT" }),
      ex("Você vem amanhã, né?", "Ти завтра прийдеш, так?", { purpose: "production", variety: "BR" })
    ],
    mistakes: [
      mistake("шукати один португальський аналог англійського tag question", "визначати, чи йдеться про підтвердження, уточнення або звичайне полярне питання", "Португальська використовує кілька конструкцій, і їхня природність залежить від контексту."),
      mistake("вважати будь-яке питання питанням-підтвердження", "враховувати попередній контекст і очікування мовця", "Функція підтвердження є прагматичною, а не лише формальною."),
      mistake("механічно перекладати українське «правда?» однією часткою в усіх ситуаціях", "обирати конструкцію за типом взаємодії зі співрозмовником", "Формули підтвердження мають різну стилістичну та дискурсивну поведінку.")
    ],
    ukrainian: "Українське «правда?», «так?», «чи не так?» також може перевіряти вже висловлене припущення. Корисно переносити саме функцію підтвердження, а не припускати повну тотожність набору форм.",
    regional: "У PT-PT нормативний опис розрізняє кілька апендиксів, зокрема повтор дієслова з não та pois não? після заперечення. У PT-BR розмовне né? дуже поширене; бразильське pois não? в обслуговуванні — окремий маркер готовності допомогти, а не еквівалент PT-PT хвостика після заперечення. Регіональне pois gostas? не слід подавати як загальну норму PT-PT: джерело описує його як обмежене групою або регіоном.",
    sources: [{ label: "Ciberdúvidas — As interrogativas tag em português (PT-PT)", url: "https://ciberduvidas.iscte-iul.pt/consultorio/perguntas/as-interrogativas-tag-em-portugues/31569" }, { label: "Linguagem.pt — Negation and interrogation (PT-BR né?)", url: "https://linguagem.pt/en/gramatica/negacao-e-interrogacao/" }, { label: "Célia Márcia Gonçalves Nunes Lôbo — A microconstrução pois não no Português Brasileiro (Universidade Federal de Goiás, 2017)", url: "https://repositorio.bc.ufg.br/tedeserver/api/core/bitstreams/ee545420-1867-4717-ae0b-d5c5b607b2f3/content" }, { label: "Fundação Calouste Gulbenkian — Gramática do Português, Vol. III", url: G3 }, { label: "Camões — Referencial Camões PLE", url: CAMOES }, { label: "Ciberdúvidas", url: CIB }]
  }),

  page({
    id: "echo-questions", slug: "echo-questions", category: "syntax",
    titleUk: "Ехо-питання",
    titlePt: "Perguntas-eco",
    titleEn: "Echo questions",
    summary: "Питання, що повторюють частину попередньої репліки для уточнення, здивування або перевірки.",
    aliases: ["ехо-питання", "echo questions", "perguntas-eco"],
    related: ["questions-yesno", "wh-questions", "biased-polar-questions", "question-tags", "discourse-reference"],
    status: "draft", origin: "handwritten", depth: "high", ukrainianContrast: "high",
    intro: "Ехо-питання виникає як реакція на вже почуту інформацію. Мовець повторює слово, групу слів або структуру попередньої репліки, але оформлює її як перепитування. Причиною може бути нерозчуте слово, несподівана інформація, сумнів або бажання перевірити правильність почутого. Тому ехо-питання не варто зводити до звичайного wh-питання, яке ставиться без попереднього контексту.",
    definition: "Ехо-питання — реактивне питальне висловлення, що повторює частину попередньої інформації та просить її уточнити, підтвердити або переосмислити.",
    uses: [
      { title: "Нерозчуте слово", body: "Повтор може виділяти компонент, який мовець не почув або не розпізнав.", examples: [ex("— Encontro às oito. — Às oito?", "— Зустріч о восьмій. — О восьмій?")] },
      { title: "Здивування", body: "Ехо-питання може сигналізувати, що почута інформація суперечить очікуванню мовця.", examples: [ex("— Ele saiu ontem. — Ontem?", "— Він пішов учора. — Учора?")] },
      { title: "Уточнення референта або числа", body: "Повторений компонент може бути тим, щодо чого потрібна конкретизація.", examples: [ex("— Comprei três. — Três?", "— Я купив три. — Три?")] },
      { title: "Wh-компонент на місці пропуску", body: "Якщо співрозмовник уже назвав подію, можна перепитати лише невідомий компонент, залишивши wh-слово в позиції відповідного члена. У PT-PT така wh-in-situ модель особливо пов'язана з попереднім контекстом і ехо-інтерпретацією; у PT-BR розподіл ширший, тому вирішальними є також інтонація й дискурс.", examples: [ex("— Vou chegar às três. — Vais chegar a que horas?", "— Я прибуду о третій. — О котрій ти прибудеш?"), ex("— Eu comi... — Você comeu o quê?", "— Я їв... — Ти їв що?")] },
      { title: "Ехо чи нове інформаційне питання", body: "Порівняйте реактивне Moras onde? після попередньої репліки з нейтральним початковим Onde é que moras? У PT-PT wh-in-situ без попереднього контексту не є нейтральною моделлю; у PT-BR wh-in-situ має ширше вживання і не завжди означає ехо-питання.", examples: [ex("Onde é que moras?", "Де ти живеш?")] }
    ],
    examples: [
      ex("— Encontro às oito. — Às oito?", "— Зустріч о восьмій. — О восьмій?", { purpose: "comprehension" }),
      ex("— Ele saiu ontem. — Ontem?", "— Він пішов учора. — Учора?", { purpose: "production" }),
      ex("— Comprei três. — Três?", "— Я купив три. — Три?", { purpose: "contrast" }),
      ex("— Vou chegar às três. — Vais chegar a que horas?", "— Я прибуду о третій. — О котрій ти прибудеш?", { purpose: "comprehension", variety: "PT" }),
      ex("— Eu comi... — Você comeu o quê?", "— Я їв... — Ти їв що?", { purpose: "contrast", variety: "BR" })
    ],
    mistakes: [
      mistake("вважати ехо-питання просто повторенням без граматичної функції", "розглядати повтор як реактивне питання з конкретною дискурсивною метою", "Інтонація та контекст визначають, що саме перепитується."),
      mistake("додавати повну питальну конструкцію там, де природне коротке повторення", "спершу перевіряти, чи попередня репліка вже містить потрібну структуру", "Ехо-питання часто економне, бо частина інформації вже відома."),
      mistake("плутати ехо-питання з риторичним питанням", "визначати, чи мовець справді очікує уточнення", "Риторичне питання може не вимагати відповіді; ехо-питання зазвичай має реактивну інформаційну мету.")
    ],
    ukrainian: "Українська також активно використовує повторення: «— О восьмій. — О восьмій?». Тому функція добре переноситься. Водночас конкретна інтонація та порядок компонентів у португальській мають аналізуватися окремо.",
    regional: "У PT-PT wh-слово в кінцевій позиції зазвичай потребує попереднього мовленнєвого контексту й часто має ехо-функцію. У PT-BR wh-in-situ можливе і в ширшому наборі питальних контекстів; не можна класифікувати кожен такий приклад як ехо. Інтонація допомагає, але її слід аналізувати разом зі структурою та попередньою реплікою.",
    sources: [{ label: "Universitat Pompeu Fabra — Portuguese Questionnaire: European Portuguese echo questions", url: "https://prosodia.upf.edu/iari/documents/questionnaires/portuguese.pdf" }, { label: "Figueiredo Silva & Grolla — Obligatory WH in situ in Brazilian Portuguese", url: "https://www2.iel.unicamp.br/webdocs/iel/romanianova/abstracts%202010/Definitivos/FIGUEIREDO%20SILVA%20Maria%20Cristina%20%26%20GROLLA%20Elaine.pdf" }, { label: "Fundação Calouste Gulbenkian — Gramática do Português, Vol. III", url: G3 }, { label: "Camões — Referencial Camões PLE", url: CAMOES }]
  }),

  page({
    id: "sentence-fragments", slug: "sentence-fragments", category: "syntax",
    titleUk: "Фрагменти речення та бездієслівні висловлення",
    titlePt: "Fragmentos de frase e enunciados sem verbo",
    titleEn: "Sentence fragments and verbless clauses",
    summary: "Неповні або бездієслівні структури, які в контексті можуть бути повноцінними висловленнями.",
    aliases: ["фрагменти речення", "бездієслівні висловлення", "sentence fragments", "enunciados sem verbo"],
    related: ["ellipsis", "minimal-yes-no-answers", "direct-speech", "discourse-reference"],
    status: "draft", origin: "handwritten", depth: "high", ukrainianContrast: "high",
    intro: "Не кожне висловлення без дієслова є граматичною помилкою або «обрізаним реченням». У діалозі, заголовках, відповідях, написах і коротких реакціях частина структури може бути відновлена з контексту. Для аналізу важливо розрізняти справжню неповноту, еліпсис і самостійну номінальну чи ад'єктивну конструкцію.",
    definition: "Фрагмент висловлення — поверхнево неповна щодо повної реченнєвої моделі конструкція, яка може мати самостійну комунікативну функцію завдяки контексту.",
    uses: [
      { title: "Коротка відповідь", body: "У діалозі відповідь може містити лише інформаційно потрібний компонент.", examples: [ex("— Quem vem? — A Ana.", "— Хто прийде? — Ана.")] },
      { title: "Номінальна реакція", body: "Іменна група може функціонувати як самостійна репліка.", examples: [ex("Que surpresa!", "Яка несподіванка!")] },
      { title: "Заголовок або напис", body: "У писемному жанрі дієслово часто не потрібне для виконання номінативної функції.", examples: [ex("Entrada principal.", "Головний вхід.")] },
      { title: "Еліптичний контекст", body: "Частину предикації можна не повторювати, якщо її легко відновити з попереднього висловлення.", examples: [ex("Eu, amanhã; ele, hoje.", "Я — завтра; він — сьогодні.")] },
      { title: "Прикметникова відповідь", body: "У діалозі коротка прикметникова група може оцінювати вже названий предмет: — Como é o autocarro novo? — Muito giro. Такий фрагмент функціонує як предикативна відповідь; не потрібно механічно вставляти в кожну подібну репліку одне й те саме пропущене дієслово.", examples: [ex("— Como é o autocarro novo? — Muito giro.", "— Який новий автобус? — Дуже гарний.")] },
      { title: "Фрагмент не завжди означає еліпсис", body: "Самостійна номінальна реакція на зразок Que surpresa! може бути повноцінним висловленням у своєму жанрі, а не обов'язково реченням із доведеним нульовим дієсловом. Аналіз залежить від конструкції та контексту.", examples: [ex("Que surpresa!", "Яка несподіванка!")] }
    ],
    examples: [
      ex("— Quem vem? — A Ana.", "— Хто прийде? — Ана.", { purpose: "production" }),
      ex("Que surpresa!", "Яка несподіванка!", { purpose: "comprehension" }),
      ex("Entrada principal.", "Головний вхід.", { purpose: "contrast" }),
      ex("Eu, amanhã; ele, hoje.", "Я — завтра; він — сьогодні.", { purpose: "comprehension" }),
      ex("— Como é o autocarro novo? — Muito giro.", "— Який новий автобус? — Дуже гарний.", { purpose: "contrast" })
    ],
    mistakes: [
      mistake("виправляти кожне бездієслівне висловлення до повного речення", "визначати жанр, діалогічний контекст та відновлюваність пропущених компонентів", "Контекстуально повноцінний фрагмент не обов'язково є помилкою."),
      mistake("ототожнювати еліпсис із випадковим пропуском слова", "перевіряти, чи структура системно підтримує пропущений компонент", "Еліпсис має інтерпретовану структуру, а не просто відсутнє слово."),
      mistake("використовувати українську повну реченнєву модель як обов'язковий шаблон для португальської", "аналізувати реальну комунікативну функцію португальської репліки", "Дискурсивні фрагменти є частиною нормального мовлення.")
    ],
    ukrainian: "Українська також має короткі відповіді, заголовки та еліптичні конструкції. Тому головна пастка — не відсутність самої категорії, а спокуса вважати повне речення єдиною нейтральною моделлю.",
    regional: "Частотність фрагментів сильно залежить від жанру й каналу. Розмовне мовлення, повідомлення, заголовки та вивіски мають різні норми повноти.",
    sources: [{ label: "Fundação Calouste Gulbenkian — Gramática do Português, Vol. II", url: G2 }, { label: "Fundação Calouste Gulbenkian — Gramática do Português, Vol. III", url: G3 }, { label: "Elon.io — Sentence fragments and verbless responses in European Portuguese", url: "https://elon.io/grammar/portuguese-portugal/sentences/sentence-fragments" }, { label: "Ciberdúvidas", url: CIB }]
  }),

  page({
    id: "optative-wish-constructions", slug: "optative-wish-constructions", category: "syntax",
    titleUk: "Оптативні та побажальні конструкції",
    titlePt: "Construções optativas e desiderativas",
    titleEn: "Optative and wish constructions",
    summary: "Граматичні способи виражати побажання, прокляття або бажаний стан.",
    aliases: ["побажальні конструкції", "optative", "wish constructions", "construções optativas"],
    related: ["subjunctive-overview", "speech-acts", "exclamatives", "imperative-affirmative"],
    status: "draft", origin: "handwritten", depth: "high", ukrainianContrast: "high",
    intro: "Побажання в португальській не зводиться до одного «оптативного способу». Бажаний стан може виражатися conjuntivo, лексичними предикатами бажання, вигуковими формулами та іншими конструкціями. Для аналізу потрібно відділяти граматичну форму від комунікативної функції: та сама форма conjuntivo може мати інші значення, а побажання може бути виражене не лише ним.",
    definition: "Оптативна конструкція — висловлення, у якому мовець представляє бажану, очікувану або небажану ситуацію без обов'язкового твердження, що вона є фактом.",
    formulas: [
      { pattern: "Que + conjuntivo!", note: "Типова формула побажання в окремих контекстах." },
      { pattern: "Oxalá + conjuntivo", note: "Лексично виражене побажання; вибір часу/форми залежить від часової та модальної інтерпретації." },
      { pattern: "Tomara que + conjuntivo", note: "Розмовна/експресивна конструкція бажання з підрядним conjuntivo." }
    ],
    uses: [
      { title: "Побажання", body: "Мовець виражає бажану ситуацію без подання її як установленого факту.", examples: [ex("Que tudo corra bem!", "Нехай усе пройде добре!")] },
      { title: "Сильне бажання", body: "Oxalá та tomara que прямо маркують бажання або надію.", examples: [ex("Oxalá ele chegue a tempo.", "Хотілося б, щоб він вчасно приїхав.")] },
      { title: "Експресивне побажання", body: "Формула може бути короткою й інтонаційно самодостатньою.", examples: [ex("Que seja feliz!", "Нехай буде щасливий!")] },
      { title: "Бажання про себе або про іншу особу", body: "Формула Quem me dera може поєднуватися з інфінітивом, коли бажана дія стосується самого мовця: Quem me dera ter mais tempo! Якщо названо іншу особу, можливе підрядне речення з que: Quem me dera que fosses feliz! У випадку однакового суб'єкта інфінітив часто простіший і природніший, хоча варіант із que не слід оголошувати автоматично неграматичним.", examples: [ex("Quem me dera ter mais tempo!", "От би мені мати більше часу!"), ex("Quem me dera que fosses feliz!", "От би ти був/була щасливий/щаслива!")] }
    ],
    examples: [
      ex("Que tudo corra bem!", "Нехай усе пройде добре!", { purpose: "production" }),
      ex("Oxalá ele chegue a tempo.", "Хотілося б, щоб він вчасно приїхав.", { purpose: "comprehension" }),
      ex("Tomara que não chova.", "Сподіваюся, що не буде дощу.", { purpose: "contrast" }),
      ex("Quem me dera ter mais tempo!", "От би мені мати більше часу!", { purpose: "contrast" }),
      ex("Quem me dera que fosses feliz!", "От би ти був/була щасливий/щаслива!", { purpose: "comprehension" })
    ],
    mistakes: [
      mistake("вважати conjuntivo автоматично «способом бажання»", "визначати тригер і комунікативну функцію конструкції", "Conjuntivo має ширший спектр модальних і синтаксичних уживань."),
      mistake("перекладати всі побажання через українське «нехай»", "розрізняти побажання, надію, прокляття та інші прагматичні відтінки", "Український переклад може змінювати формулу, не змінюючи основної функції."),
      mistake("ототожнювати oxalá і tomara que як повністю взаємозамінні формули", "враховувати їхню синтаксичну будову, регістр та лексичну поведінку", "Форми близькі функціонально, але не ідентичні за структурою.")
    ],
    ukrainian: "Українська має «нехай», «хай», «хотілося б», «сподіваюся, що» та інші засоби побажання. Тому корисно порівнювати функції, але не шукати прямого морфологічного відповідника conjuntivo.",
    regional: "Побажальні формули мають різну частотність і стилістичне забарвлення. Розмовні моделі не слід переносити як нейтральні у всі жанри; PT-BR/PT-PT відмінності треба описувати для конкретної формули.",
    sources: [{ label: "Fundação Calouste Gulbenkian — Gramática do Português, Vol. II", url: G2 }, { label: "Fundação Calouste Gulbenkian — Gramática do Português, Vol. III", url: G3 }, { label: "Ciberdúvidas — «Quem me dera que fosses feliz» (frases optativas)", url: "https://ciberduvidas.iscte-iul.pt/consultorio/perguntas/quem-me-dera-que-fosses-feliz/34970" }, { label: "Ciberdúvidas — «Quem me dera» + infinitivo vs. conjuntivo", url: "https://ciberduvidas.iscte-iul.pt/consultorio/perguntas/quem-me-dera--infinitivo-vs-conjuntivosubjuntivo/19256" }, { label: "Universidade de Coimbra — Actos Ilocutórios Expressivos em Português (frases optativas)", url: "https://www.uc.pt/uid/celga/recursosonline/dissertacoes/dissertacoesdemestrado/silveriamariaramospalrilha" }, { label: "Camões — Referencial Camões PLE", url: CAMOES }]
  }),

  page({
    id: "hortative-exhortative-constructions", slug: "hortative-exhortative-constructions", category: "syntax",
    titleUk: "Хортативні та спонукальні конструкції",
    titlePt: "Construções hortativas e exortativas",
    titleEn: "Hortative and exhortative constructions",
    summary: "Як мовець спонукає співрозмовника або групу до спільної дії.",
    aliases: ["спонукальні конструкції", "hortative", "exhortative", "construções exortativas"],
    related: ["imperative-affirmative", "speech-acts", "optative-wish-constructions", "forms-of-address"],
    status: "draft", origin: "handwritten", depth: "high", ukrainianContrast: "high",
    intro: "Хортативність пов'язана зі спонуканням до дії, яку мовець може включати як спільну: «зробімо», «ходімо», «давайте почнемо». Вона перетинається з імперативом, але не тотожна йому: імператив типово адресує дію співрозмовникові, тоді як хортативна конструкція може включати мовця до групи. Португальська використовує кілька граматичних і лексичних засобів залежно від особи та регістру.",
    definition: "Хортативна конструкція — спонукальне висловлення, що пропонує або закликає до спільної дії, часто з включенням мовця до групи виконавців.",
    formulas: [
      { pattern: "Vamos + infinitivo", note: "Поширена модель спонукання до спільної дії; значення залежить від контексту." },
      { pattern: "Vejamos ...", note: "Формальна/книжніша модель першої особи множини з conjuntivo в окремих уживаннях." },
      { pattern: "Que + conjuntivo", note: "У відповідних контекстах може реалізувати спонукання або заклик; значення визначає контекст." }
    ],
    uses: [
      { title: "Пропозиція спільної дії", body: "Мовець включає себе до групи й пропонує виконати дію разом.", examples: [ex("Vamos começar.", "Почнімо.")] },
      { title: "Заклик", body: "Форма може набувати риторичного або публічного характеру, коли адресатів багато.", examples: [ex("Vamos trabalhar juntos.", "Працюймо разом.")] },
      { title: "Організація наступного кроку", body: "У розмові хортативність може просто переходити до запропонованої дії.", examples: [ex("Vejamos o que acontece.", "Подивімося, що станеться.")] },
      { title: "Не кожне vamos є хортативом", body: "Порівняйте Vamos ao mercado, де йдеться про рух до місця, з Vamos começar, де мовець пропонує спільну дію. Вирішальними є значення всієї конструкції та контекст, а не сама форма vamos. Деякі усталені сполуки на зразок vamos ver або vamos dizer можуть також організовувати дискурс, а не буквально описувати рух чи спільну дію.", examples: [ex("Vamos ao mercado.", "Ми йдемо на ринок."), ex("Vamos começar.", "Почнімо.")] }
    ],
    examples: [
      ex("Vamos começar.", "Почнімо.", { purpose: "production" }),
      ex("Vamos trabalhar juntos.", "Працюймо разом.", { purpose: "comprehension" }),
      ex("Vejamos o que acontece.", "Подивімося, що станеться.", { purpose: "contrast" }),
      ex("Vamos ao mercado.", "Ми йдемо на ринок.", { purpose: "contrast" })
    ],
    mistakes: [
      mistake("вважати vamos + infinitivo лише майбутнім часом", "визначати, чи конструкція прогнозує подію, чи пропонує спільну дію", "Той самий формальний матеріал може мати різну функцію залежно від контексту."),
      mistake("ототожнювати хортативність з будь-яким імперативом", "перевіряти, чи включений мовець до групи виконавців", "Це відрізняє типове «почнімо» від прямого наказу співрозмовникові."),
      mistake("передавати всі hortative формули одним українським «давайте»", "аналізувати особу, регістр і комунікативну дію", "Український переклад не відображає всіх структурних відмінностей португальських моделей.")
    ],
    ukrainian: "Українська має «давайте почнемо», «почнімо», «ходімо» та інші спонукальні моделі. Аналогія особливо корисна для поняття спільної дії, але португальські конструкції не слід класифікувати лише за українським перекладом.",
    regional: "Частотність і стилістика моделей типу vamos та vejamos залежать від жанру, регіону й ситуації. Одна конструкція може мати директивне, пропозитивне або дискурсивне прочитання.",
    sources: [{ label: "Fundação Calouste Gulbenkian — Gramática do Português, Vol. II", url: G2 }, { label: "Travis & Silveira — The Role of Frequency in First-Person Plural Variation in Brazilian Portuguese (hortative constructions in Fortaleza speech)", url: "https://openresearch-repository.anu.edu.au/server/api/core/bitstreams/e8011a61-5541-4b53-a5cf-7da712ea6f33/content" }, { label: "Camões — Referencial Camões PLE", url: CAMOES }, { label: "Ciberdúvidas", url: CIB }]
  }),

  page({
    id: "frequency-adverbs", slug: "frequency-adverbs", category: "adverbs",
    titleUk: "Прислівники частотності",
    titlePt: "Advérbios de frequência",
    titleEn: "Frequency adverbs",
    summary: "Як позначати регулярність і повторюваність подій.",
    aliases: ["прислівники частотності", "frequency adverbs", "advérbios de frequência"],
    related: ["adverbs-overview", "adverb-position", "adverb-scope", "time-adverbs"],
    status: "draft", origin: "handwritten", depth: "high", ukrainianContrast: "high",
    intro: "Прислівники частотності описують, як часто або наскільки регулярно відбувається ситуація: sempre, frequentemente, normalmente, às vezes, raramente, nunca. Їхня позиція не є суто механічним правилом «перед або після дієслова»: вона залежить від типу прислівника, заперечення, складеного присудка та інформаційної структури.",
    definition: "Прислівник частотності — прислівникова одиниця, яка характеризує повторюваність або регулярність ситуації.",
    formulas: [
      { pattern: "sempre / normalmente / frequentemente + predicação", note: "Частотність може стосуватися всієї ситуації." },
      { pattern: "às vezes + predicação", note: "Багатослівна прислівникова конструкція зі значенням «іноді»." },
      { pattern: "raramente / nunca + predicação", note: "Низька або нульова частотність; nunca взаємодіє із заперечною системою." }
    ],
    uses: [
      { title: "Регулярність", body: "sempre і normalmente позначають високу або типову регулярність.", examples: [ex("Ela sempre chega cedo.", "Вона завжди приходить рано.")] },
      { title: "Нерегулярна повторюваність", body: "às vezes та de vez em quando позначають періодичні, але не постійні випадки.", examples: [ex("Às vezes trabalho de casa.", "Іноді я працюю з дому.")] },
      { title: "Низька частотність", body: "raramente та quase nunca позначають рідкісні події.", examples: [ex("Ele raramente cozinha.", "Він рідко готує.")] },
      { title: "Нульова частотність", body: "nunca позначає відсутність випадків і взаємодіє з полярністю речення.", examples: [ex("Nunca fumo.", "Я ніколи не курю.")] }
    ],
    examples: [
      ex("Ela sempre chega cedo.", "Вона завжди приходить рано.", { purpose: "production" }),
      ex("Às vezes trabalho de casa.", "Іноді я працюю з дому.", { purpose: "comprehension" }),
      ex("Ele raramente cozinha.", "Він рідко готує.", { purpose: "contrast" }),
      ex("Nunca fumo.", "Я ніколи не курю.", { purpose: "production" })
    ],
    mistakes: [
      mistake("ставити всі прислівники частотності в одну позицію", "визначати тип прислівника, структуру предиката й область дії", "Позиція sempre, às vezes і nunca не повинна описуватися одним механічним правилом."),
      mistake("плутати nunca з простою позитивною частотністю", "аналізувати його як елемент нульової частотності та полярності", "nunca не є португальським відповідником «завжди навпаки»; воно має власну граматичну поведінку."),
      mistake("переносити позицію українського «іноді» без перевірки конструкції", "розрізняти прислівник і прислівникову сполуку", "às vezes має власну синтаксичну структуру.")
    ],
    ukrainian: "Українські «завжди», «зазвичай», «часто», «іноді», «рідко», «ніколи» дають добру семантичну основу для порівняння. Однак позицію треба вчити разом із португальською структурою речення, а не з українським перекладом.",
    regional: "Основний набір прислівників спільний для PT-BR і PT-PT. Позиційні й стилістичні уподобання окремих форм можуть варіювати; це не привід установлювати жорстке регіональне правило для всього класу.",
    sources: [{ label: "Fundação Calouste Gulbenkian — Gramática do Português, Vol. I", url: G1 }, { label: "Camões — Referencial Camões PLE", url: CAMOES }, { label: "Ciberdúvidas", url: CIB }]
  }),

  page({
    id: "attributive-adjectives", slug: "attributive-adjectives", category: "adjectives",
    titleUk: "Атрибутивні прикметники",
    titlePt: "Adjetivos atributivos",
    titleEn: "Attributive adjectives",
    summary: "Як прикметник характеризує іменник усередині іменної групи.",
    aliases: ["атрибутивні прикметники", "attributive adjectives", "adjetivos atributivos"],
    related: ["adjective-agreement", "adjective-position", "adjective-meaning", "noun-gender"],
    status: "draft", origin: "handwritten", depth: "high", ukrainianContrast: "high",
    intro: "Атрибутивний прикметник входить до іменної групи й безпосередньо характеризує іменник: uma casa antiga, um problema difícil. У португальській його позиція відносно іменника може бути значущою для інтерпретації, стилістики або лексикалізації. Тому атрибутивність треба відрізняти від простого факту узгодження роду й числа.",
    definition: "Атрибутивний прикметник — прикметник, який є компонентом іменної групи та модифікує іменник без окремого дієслівного предиката.",
    formulas: [
      { pattern: "Det + N + Adj", note: "Постпозиція прикметника є дуже поширеною." },
      { pattern: "Det + Adj + N", note: "Препозиція можлива для окремих прикметників і може мати семантичний або стилістичний ефект." },
      { pattern: "N + Adj₁ + Adj₂", note: "Кілька прикметників можуть утворювати послідовність із різною структурою та інтерпретацією." }
    ],
    uses: [
      { title: "Класифікація", body: "Прикметник може допомагати класифікувати референт за типом або властивістю.", examples: [ex("um problema técnico", "технічна проблема")] },
      { title: "Описова характеристика", body: "Постпозитивний прикметник часто додає властивість до вже визначеного іменника.", examples: [ex("uma casa antiga", "старий будинок")] },
      { title: "Інтерпретаційний ефект позиції", body: "У деяких лексемах позиція може впливати на те, чи властивість читається більш буквально, оцінно або класифікаційно.", examples: [ex("um grande homem", "велика людина / видатна людина"), ex("um homem grande", "великий на зріст чоловік")] }
    ],
    examples: [
      ex("um problema técnico", "технічна проблема", { purpose: "production" }),
      ex("uma casa antiga", "старий будинок", { purpose: "comprehension" }),
      ex("um grande homem", "видатна людина", { purpose: "contrast" }),
      ex("um homem grande", "великий на зріст чоловік", { purpose: "contrast" })
    ],
    mistakes: [
      mistake("вважати позицію прикметника вільною в усіх випадках", "перевіряти лексему, значення та регістр", "Позиція може бути структурно або семантично обмеженою."),
      mistake("пояснювати будь-яку препозицію як «поетичну»", "спочатку перевіряти лексичне значення й звичайну граматичну модель", "Препозиція може бути нейтральною для певного класу прикметників."),
      mistake("ототожнювати атрибутивність з узгодженням", "розрізняти синтаксичну функцію та морфологічну форму", "Прикметник може узгоджуватися з іменником, але питання атрибутивності стосується його ролі в групі.")
    ],
    ukrainian: "В українській атрибутивні прикметники також входять до іменної групи й узгоджуються з іменником. Головна відмінність для навчання — португальська позиція прикметника може бути тісніше пов'язана з інтерпретацією окремих лексем.",
    regional: "Базові атрибутивні конструкції спільні. Окремі позиційні вподобання, лексикалізовані значення та стилістичні ефекти можуть відрізнятися між різновидами й жанрами.",
    sources: [{ label: "Fundação Calouste Gulbenkian — Gramática do Português, Vol. I", url: G1 }, { label: "Ciberdúvidas", url: CIB }]
  }),

  page({
    id: "predicative-adjectives", slug: "predicative-adjectives", category: "adjectives",
    titleUk: "Предикативні прикметники",
    titlePt: "Adjetivos predicativos",
    titleEn: "Predicative adjectives",
    summary: "Як прикметник стає частиною предиката.",
    aliases: ["предикативні прикметники", "predicative adjectives", "adjetivos predicativos"],
    related: ["adjective-agreement", "ser-estar", "adjective-position", "complex-predicates"],
    status: "draft", origin: "handwritten", depth: "high", ukrainianContrast: "high",
    intro: "Предикативний прикметник не просто стоїть біля іменника: він є частиною присудка й характеризує підмет або, в інших конструкціях, додаток. Типові моделі включають ser/estar + прикметник, але предикативна функція ширша за один дієслівний зв'язок. Важливо розрізняти синтаксичну роль прикметника, вибір дієслова та його узгодження.",
    definition: "Предикативний прикметник — прикметник, який входить до предикативної структури та приписує властивість суб'єкту або іншому учасникові ситуації.",
    formulas: [
      { pattern: "S + ser + Adj", note: "Характеристика через ser; інтерпретація залежить від предиката та контексту." },
      { pattern: "S + estar + Adj", note: "Стан або ситуація, але не універсальне правило «тимчасовості»." },
      { pattern: "V + objeto + Adj", note: "Деякі дієслова дозволяють об'єктно-предикативні конструкції." }
    ],
    uses: [
      { title: "Характеристика суб'єкта", body: "Прикметник є частиною предиката, який приписує властивість підмету.", examples: [ex("A casa é antiga.", "Будинок старий.")] },
      { title: "Стан", body: "estar може вводити предикативний прикметник для опису стану або актуальної ситуації.", examples: [ex("A porta está aberta.", "Двері відчинені.")] },
      { title: "Об'єктна предикація", body: "У деяких конструкціях прикметник характеризує об'єкт як результат або стан дії.", examples: [ex("Considero a proposta importante.", "Я вважаю пропозицію важливою.")] }
    ],
    examples: [
      ex("A casa é antiga.", "Будинок старий.", { purpose: "production" }),
      ex("A porta está aberta.", "Двері відчинені.", { purpose: "comprehension" }),
      ex("Considero a proposta importante.", "Я вважаю пропозицію важливою.", { purpose: "contrast" })
    ],
    mistakes: [
      mistake("ототожнювати предикативний прикметник лише з ser/estar", "визначати синтаксичну роль прикметника в усій предикативній структурі", "Є об'єктно-предикативні та інші моделі."),
      mistake("застосовувати правило «ser = постійне, estar = тимчасове» без контексту", "аналізувати тип предиката, значення та ситуацію", "Вибір ser/estar не зводиться до простої часової опозиції."),
      mistake("не узгоджувати прикметник з референтом", "перевіряти, який компонент прикметник характеризує", "Предикативне узгодження має власний синтаксичний зв'язок.")
    ],
    ukrainian: "Українське «будинок старий», «двері відчинені», «вважаю пропозицію важливою» дає майже пряме функціональне порівняння. Португальська додатково вимагає вибору дієслова й чіткої форми узгодження.",
    regional: "Предикативні конструкції є центральними для обох основних різновидів. Відмінності між PT-BR і PT-PT частіше стосуються конкретних дієслівних моделей, порядку та частотності, а не самої категорії.",
    sources: [{ label: "Fundação Calouste Gulbenkian — Gramática do Português, Vol. II", url: G2 }, { label: "Fundação Calouste Gulbenkian — Gramática do Português, Vol. I", url: G1 }]
  }),

  page({
    id: "compound-adjectives", slug: "compound-adjectives", category: "adjectives",
    titleUk: "Складні прикметники", titlePt: "Adjetivos compostos", titleEn: "Compound adjectives",
    summary: "Структура складених прикметників, їхнє узгодження, написання через дефіс і лексикалізація.",
    aliases: ["складні прикметники", "compound adjectives", "adjetivos compostos"],
    related: ["word-formation-affixes", "adjective-agreement", "adjective-position", "adjective-substantivisation"],
    status: "draft", origin: "handwritten", depth: "high", ukrainianContrast: "high",
    intro: "Складений прикметник утворює одну лексичну або описову одиницю з двох чи більше компонентів. Компоненти можуть бути прикметниковими, іменниковими або іншими основами; написання разом, через дефіс чи окремо залежить від типу утворення та орфографічної конвенції. Не кожне сусідство двох прикметників є складним словом: uma casa grande e bonita — звичайна координація, а luso-brasileiro — складений прикметник.",
    definition: "Складений прикметник — прикметникова одиниця, утворена поєднанням кількох основ або лексичних компонентів, що функціонують як одна характеристика.",
    formation: "Розрізняйте координовані прикметники (claro e objetivo), лексикалізовані складення (luso-brasileiro) та колірні сполуки (azul-escuro, verde-garrafa). Узгодження не зводиться до правила «змінюються обидві частини»: воно залежить від внутрішньої структури й того, чи є другий компонент прикметником, іменником або невідмінюваною основою. У сумнівних випадках перевіряйте словникову фіксацію та чинні орфографічні правила.",
    uses: [
      { title: "Складення з двома прикметниковими компонентами", body: "У низці прозорих сполук обидва компоненти можуть узгоджуватися, але конкретну модель слід перевіряти для лексеми.", examples: [ex("acordo luso-brasileiro / relações luso-brasileiras","португальсько-бразильська угода / португальсько-бразильські відносини"),ex("criança surda-muda / crianças surdas-mudas","глухоніма дитина / глухонімі діти")] },
      { title: "Колірні сполуки", body: "У складених назвах кольорів морфологічна поведінка залежить від структури: другий компонент може бути іменниковим і не змінюватися.", examples: [ex("tecido azul-escuro / tecidos azul-escuros","темно-синя тканина / темно-сині тканини"),ex("sapatos verde-garrafa","взуття пляшково-зеленого кольору")] },
      { title: "Лексикалізовані та невідмінювані компоненти", body: "Окремі складені назви кольорів і термінологічні одиниці зберігають невідмінюваний компонент; не переносіть одну модель на всі сполуки.", examples: [ex("uma camisola cor-de-rosa / camisolas cor-de-rosa","рожева кофта / рожеві кофти")] },
      { title: "Складення проти координації", body: "Координація з'єднує два самостійні прикметники; складений прикметник є однією лексичною одиницею та може мати дефіс.", examples: [ex("um relatório claro e objetivo","зрозумілий і чіткий звіт"),ex("um estudo luso-brasileiro","португальсько-бразильське дослідження")] }
    ],
    examples: [ex("um acordo luso-brasileiro","португальсько-бразильська угода"),ex("duas crianças surdas-mudas","дві глухонімі дитини"),ex("tecidos azul-escuros","темно-сині тканини"),ex("flores cor-de-rosa","рожеві квіти")],
    mistakes: [
      mistake("писати кожне поєднання прикметників через дефіс","відрізняти координацію від лексикалізованого складення","um livro claro e útil — координація, luso-brasileiro — складений прикметник."),
      mistake("автоматично змінювати обидва компоненти кожного складеного прикметника","перевіряти структуру та словникову модель конкретної сполуки","Іменниковий компонент у назві кольору часто не відмінюється."),
      mistake("вважати всі назви кольорів однаково відмінюваними","розрізняти azul-escuro та cor-de-rosa / verde-garrafa","Морфологічна поведінка залежить від структури.")
    ],
    ukrainian: "Українські складні прикметники мають власні моделі написання й узгодження. Не переносіть автоматично українське написання через дефіс на португальську; визначайте, чи це координація, словотвірне складення або стійка назва кольору.",
    brPt: "Загальні принципи складення спільні для PT-BR і PT-PT, але орфографічну форму та продуктивність окремих сполук слід звіряти з актуальним словником і нормою.",
    regional: "Приклади ілюструють типи структур, а не вичерпний список. Для рідкісних і термінологічних форм словникова перевірка обов'язкова.",
    sources: [{ label: "Fundação Calouste Gulbenkian — Gramática do Português, Vol. I", url: "https://gulbenkian.pt/publications/gramatica-do-portugues-vol-i/" }, { label: "Acordo Ortográfico da Língua Portuguesa — Base XV", url: "https://www.portaldalinguaportuguesa.org/acordo.php?action=acordo&version=1990" }]
  }),
  page({
    id: "adjective-substantivisation", slug: "adjective-substantivisation", category: "adjectives",
    titleUk: "Субстантивація прикметників",
    titlePt: "Substantivação dos adjetivos",
    titleEn: "Adjective substantivisation",
    summary: "Як прикметник уживається без явно вираженого іменника.",
    aliases: ["субстантивація прикметників", "adjective substantivisation", "substantivação"],
    related: ["adjective-agreement", "articles-definite", "nominalization", "ellipsis"],
    status: "draft", origin: "handwritten", depth: "high", ukrainianContrast: "high",
    intro: "Прикметник може вживатися без названого іменника, коли референт відновлюється з контексту або коли прикметник уже лексикалізувався як іменна одиниця. У португальській артикль часто відіграє важливу роль у таких конструкціях: o importante, os responsáveis, as mais antigas. Але не кожен прикметник без іменника автоматично стає окремим іменником.",
    definition: "Субстантивація прикметника — уживання прикметникової форми в іменній функції, часто з детермінатором і контекстуально відновлюваним або лексикалізованим референтом.",
    formulas: [
      { pattern: "o/a + Adj", note: "Означений артикль може перетворювати прикметникову групу на номінально функціональний компонент." },
      { pattern: "os/as + Adj", note: "Множина може позначати групу людей або предметів, визначених контекстом." },
      { pattern: "Adj lexicalizado", note: "Деякі форми лексикалізуються й поводяться як самостійні іменні одиниці." }
    ],
    uses: [
      { title: "Абстрактна властивість", body: "Артикль + прикметник може називати властивість або абстрактне поняття.", examples: [ex("O importante é começar.", "Важливо — почати.")] },
      { title: "Група осіб", body: "Множинний прикметник може позначати групу людей, коли тип референтів зрозумілий із контексту.", examples: [ex("Os responsáveis chegaram.", "Відповідальні особи прибули.")] },
      { title: "Контекстуально відновлений іменник", body: "Прикметник може зберігати ознаки узгодження з пропущеним іменником.", examples: [ex("Prefiro a azul.", "Я віддаю перевагу синій [речі/версії].")] }
    ],
    examples: [
      ex("O importante é começar.", "Важливо — почати.", { purpose: "production" }),
      ex("Os responsáveis chegaram.", "Відповідальні особи прибули.", { purpose: "comprehension" }),
      ex("Prefiro a azul.", "Я віддаю перевагу синій [речі/версії].", { purpose: "contrast" })
    ],
    mistakes: [
      mistake("вважати прикметник без іменника автоматично повноцінним іменником", "визначати, чи є контекстуально пропущений іменник, абстрактний референт або лексикалізація", "Синтаксична функція й лексичний статус можуть відрізнятися."),
      mistake("забувати артикль у моделях o importante / os responsáveis", "перевіряти структуру іменної групи", "Артикль часто є частиною номінальної конструкції."),
      mistake("перекладати os + Adj як прикметник без уточнення референта", "відновлювати з контексту, кого або що позначає група", "Українська може вимагати явного іменника в перекладі.")
    ],
    ukrainian: "Українська також уживає субстантивовані прикметники: «старші», «відповідальні», «важливе». Проте португальський артикль робить структуру іменної групи більш явно маркованою, тому його не варто викидати як «зайве слово».",
    regional: "Субстантивація є спільним ресурсом PT-BR і PT-PT. Частотність конкретних моделей та лексикалізація можуть залежати від жанру, контексту й різновиду.",
    sources: [{ label: "Fundação Calouste Gulbenkian — Gramática do Português, Vol. I", url: G1 }, { label: "Fundação Calouste Gulbenkian — Gramática do Português, Vol. II", url: G2 }, { label: "Camões — Referencial Camões PLE", url: CAMOES }]
  })
];
