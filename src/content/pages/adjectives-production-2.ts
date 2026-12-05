import type { GrammarPage } from "../types";
import { ex, mistake, page } from "../helpers";

const G1 = "https://gulbenkian.pt/publications/gramatica-do-portugues-vol-i/";
const G2 = "https://gulbenkian.pt/publications/gramatica-do-portugues-vol-ii/";
const CAM = "https://www.instituto-camoes.pt/activity/centro-virtual/referencial-camoes-ple";

export const pages: GrammarPage[] = [
  page({
    id: "adjective-coordination", slug: "adjective-coordination", category: "adjectives",
    titleUk: "Однорідні прикметники", titlePt: "Coordenação de adjetivos", titleEn: "Adjective coordination",
    summary: "Як поєднувати прикметники в одній іменній групі, узгоджувати їх із спільним іменником і розрізняти спільне та розподілене означення.",
    aliases: ["однорідні прикметники", "координація прикметників", "adjective coordination", "coordenação de adjetivos"],
    related: ["adjective-agreement", "adjective-position", "attributive-adjectives", "predicative-adjectives", "coordinating", "agreement-na"],
    status: "draft", origin: "handwritten", depth: "high", ukrainianContrast: "high",
    intro: "Два або більше прикметників можуть координуватися в межах однієї іменної групи й характеризувати спільний іменник: uma casa grande e bonita. Кожен прикметник зберігає власну форму та узгоджується відповідно до того, що саме він характеризує. У множині звичайна спільна характеристика має форми множини (casas grandes e bonitas), але існують конструкції, де іменник стоїть у множині, а два прикметники — в однині, бо кожен називає окрему ознаку окремого члена групи (os domingos anterior e posterior ao Natal).\n\nКлючове питання — не механічно «чи всі прикметники мають однакове закінчення?», а «який іменник або який член множини є семантичним носієм кожної ознаки?». Позиція прикметника, сполучник і контекст можуть змінювати сферу дії та породжувати неоднозначність.",
    definition: "Координація прикметників — поєднання двох або більше прикметникових компонентів на одному синтаксичному рівні, які мають спільний зв'язок з іменником або предикативною позицією. У межах іменної групи координовані прикметники можуть спільно характеризувати один референт або розподілятися між різними членами множини.",
    formation: "Базова модель: ART + N + ADJ + e + ADJ. Коли обидва прикметники характеризують той самий іменник, кожен узгоджується з ним: uma casa grande e bonita; duas casas grandes e bonitas. Якщо множинний іменник позначає кілька окремих референтів, а кожен прикметник стосується іншого референта, прикметники можуть залишатися в однині: os domingos anterior e posterior ao Natal; as blusas verde e amarela. Це не довільне порушення узгодження, а розподілене співвіднесення ознак.\n\nЗ ou треба розрізняти включне прочитання (обидва варіанти охоплені висловленням) і виключне (потрібно вибрати один). За виключного вибору безпечніше назвати кожну альтернативу окремою іменною групою: ou a blusa verde ou a blusa amarela. Не переносіть автоматично правила координації прикметників на випадок, коли один прикметник модифікує два координовані іменники: там вирішальними можуть бути позиція прикметника, рід/число найближчого іменника та семантична сфера дії.",
    uses: [
      { title: "Два прикметники — одна спільна характеристика", body: "Коли обидві ознаки належать тому самому референтові, кожен прикметник узгоджується з іменником окремо. Координація не скасовує морфологічного узгодження.", examples: [ex("uma casa grande e bonita", "великий і гарний будинок"), ex("duas casas grandes e bonitas", "два великі й гарні будинки"), ex("um livro curto, claro e útil", "коротка, зрозуміла й корисна книжка")] },
      { title: "Розподілені ознаки в множині", body: "Множинний іменник може поєднувати два прикметники в однині, коли кожен прикметник відповідає окремому членові множини: один недільний день перед Різдвом, інший — після нього; одна блузка зелена, інша — жовта.", examples: [ex("Vamos prolongar o horário nos domingos anterior e posterior ao Natal.", "Ми подовжимо графік роботи в неділю перед Різдвом і в неділю після Різдва."), ex("Gosto das blusas verde e amarela.", "Мені подобаються зелена й жовта блузки.")] },
      { title: "Один іменник — прикметники різних національних/класифікаційних типів", body: "У низці конструкцій один іменник може бути спільним для координованих прикметників; іменник може стояти в однині або множині залежно від того, чи називається одна категорія/сутність, чи кілька її реалізацій.", examples: [ex("A literatura brasileira e portuguesa tem tradições diversas.", "Бразильська й португальська література мають різні традиції.", { note: "Приклад ілюструє спільний іменник із двома прикметниками; у контексті множинних корпусів можливе й literaturas." }), ex("As literaturas brasileira e portuguesa são estudadas no curso.", "Бразильська й португальська літератури вивчаються на курсі.")] },
      { title: "Предикативна координація — інша позиція", body: "Прикметники можуть координуватися після дієслова-зв'язки. Це координація предикативних ознак, а не двох атрибутивних модифікаторів усередині іменної групи.", examples: [ex("O livro é interessante e completo.", "Книжка цікава й повна.")] },
      { title: "Альтернативи з ou", body: "Ou може позначати включну альтернативу або взаємовиключний вибір. У множинній групі форма прикметників сама по собі не завжди знімає неоднозначність, тому за потреби повторіть іменник та артикль.", examples: [ex("As blusas verde ou amarela estão em promoção.", "Зелені або жовті блузки продаються зі знижкою.", { note: "Можливе включне прочитання: і зелені, і жовті блузки." }), ex("Escolhe ou a blusa verde ou a blusa amarela.", "Обери або зелену блузку, або жовту блузку.", { note: "Повтор іменної групи робить виключний вибір прозорим." })] }
    ],
    examples: [
      ex("uma casa grande e bonita", "великий і гарний будинок", { purpose: "production" }),
      ex("duas casas grandes e bonitas", "два великі й гарні будинки", { purpose: "comprehension" }),
      ex("os domingos anterior e posterior ao Natal", "неділя перед Різдвом і неділя після Різдва", { purpose: "contrast" }),
      ex("as blusas verde e amarela", "зелена й жовта блузки", { purpose: "contrast" }),
      ex("As literaturas brasileira e portuguesa são estudadas no curso.", "Бразильська й португальська літератури вивчаються на курсі."),
      ex("O livro é interessante e completo.", "Книжка цікава й повна.", { note: "Предикативна координація; порівняйте з атрибутивною uma casa grande e bonita." })
    ],
    markers: ["adjetivos coordenados", "coordenação adjetival", "concordância", "adjetivo atributivo", "adjetivo predicativo", "escopo", "e", "ou"],
    exceptions: "Не робіть висновку про узгодження лише з того, що іменник має форму множини: у os domingos anterior e posterior прикметники в однині, бо розподіляються між двома окремими неділями. Водночас у duas casas grandes e bonitas обидві ознаки стосуються кожного будинку, тому прикметники стоять у множині. Координація через ou потребує семантичного аналізу включності/виключності. Окрема проблема — один прикметник при двох координованих іменниках: передіменникова позиція зазвичай сприяє узгодженню з найближчим іменником; післяіменникова допускає більше варіантів, зокрема множину для спільного охоплення. Такі конструкції часто неоднозначні й не повинні зливатися з координацією двох прикметників.",
    mistakes: [
      mistake("duas casas grande e bonita", "duas casas grandes e bonitas", "Якщо обидві ознаки стосуються кожного будинку, кожен прикметник узгоджується з множинним casas."),
      mistake("вважати os domingos anterior e posterior помилковою відсутністю множини на прикметниках", "перевірити, чи кожен прикметник розподілений на окремий член множини", "У цьому прикладі anterior характеризує один domingo, а posterior — інший."),
      mistake("ототожнювати coordenated adjectives із coordinated nouns", "розрізняти [N + Adj + e + Adj] та [N + N] з одним спільним прикметником", "Це різні структури з різними умовами узгодження та потенційної неоднозначності."),
      mistake("залишати виключне ou у формі, що допускає включне прочитання", "повторити артикль та іменник у кожній альтернативі", "Повторення іменної групи допомагає однозначно показати вибір між двома референтами.")
    ],
    ukrainian: "Українська також координує прикметники й має розподілені пари на зразок «неділя перед святом і неділя після свята», тому сам принцип координації не є типовою пасткою для україномовного читача. Водночас у португальській важливо уважно відстежувати морфологічні форми кожного прикметника та співвіднесення з окремими членами множини. Не слід штучно вигадувати інтерференційну помилку: головна навчальна складність тут — інтерпретація сфери дії й неоднозначності.",
    brPt: "Основні моделі координації та узгодження описуються для португальської загалом. Наведені джерела охоплюють як запит бразильського автора, так і відповіді португальських мовознавців; вони не засвідчують окремої системної відмінності PT-BR проти PT-PT у самій координації прикметників. Не переносіть на розмовне мовлення твердження про варіантність без окремих корпусних даних.",
    regional: "Ця сторінка описує базові синтаксичні моделі без узагальнення про всі африканські різновиди португальської. Для локальних норм узгодження потрібні окремі джерела й корпусні дані.",
    sources: [
      { label: "Fundação Calouste Gulbenkian — Gramática do Português, Vol. I", url: G1 },
      { label: "Fundação Calouste Gulbenkian — Gramática do Português, Vol. II", url: G2 },
      { label: "Ciberdúvidas — Concordância: adjetivos + nomes coordenados (2023)", url: "https://ciberduvidas.iscte-iul.pt/consultorio/perguntas/concordancia-adjetivos--nomes-coordenados/37392" },
      { label: "Ciberdúvidas — A concordância do adjectivo com dois substantivos coordenados (2011)", url: "https://ciberduvidas.iscte-iul.pt/consultorio/perguntas/a-concordancia-do-adjectivo-com-dois-substantivos-coordenados/29690" },
      { label: "Ciberdúvidas — Adjuntos nominais coordenados (2010)", url: "https://ciberduvidas.iscte-iul.pt/consultorio/perguntas/adjuntos-nominais-coordenados/28643" },
      { label: "Ciberdúvidas — Um nome no plural modificado por dois adjetivos no singular (2020)", url: "https://ciberduvidas.iscte-iul.pt/consultorio/perguntas/um-nome-no-plural-modificado-por-dois-adjetivos-no-singular-na-frase-nos-domingos-anterior-e-posteri/35644" },
      { label: "Ciberdúvidas — Concordância adjetival com conjunto de características e competências (2026)", url: "https://ciberduvidas.iscte-iul.pt/consultorio/perguntas/um-conjunto-de-caracteristicas-e-competencias-igual-ou-equivalente/38892" }
    ]
  }),
  page({
    id: "adjective-intensification", slug: "adjective-intensification", category: "adjectives",
    titleUk: "Підсилення прикметників", titlePt: "Intensificação dos adjetivos", titleEn: "Adjective intensification",
    summary: "Як виражати вищий ступінь ознаки за допомогою прислівників та словотвірних форм.",
    aliases: ["підсилення прикметників", "adjective intensification", "intensificação dos adjetivos"],
    related: ["adverbs-degree", "absolute-superlative", "comparatives", "superlatives"],
    status: "draft", origin: "handwritten", depth: "high", ukrainianContrast: "high",
    intro: "Португальська має кілька засобів посилити прикметникову ознаку: прислівники міри, зокрема muito, та суфіксальні форми на -íssimo. Ці засоби не є повними синонімами: вони можуть відрізнятися за структурою, стилістичним ефектом і лексичною доступністю.",
    definition: "Інтенсифікація прикметника — збільшення ступеня вираженої ознаки за допомогою прислівникового, морфологічного або іншого конструкційного засобу.",
    uses: [
      { title: "Прислівникова інтенсифікація", body: "Muito може посилювати прикметник без зміни його морфологічної форми.", examples: [ex("muito importante", "дуже важливий")] },
      { title: "Суфіксальна форма", body: "Форми на -íssimo виражають високий ступінь ознаки.", examples: [ex("importantíssimo", "надзвичайно важливий")] },
      { title: "Не плутати з порівнянням", body: "Інтенсифікація не обов'язково встановлює порівняння з іншими референтами.", examples: [ex("A solução é muito simples.", "Рішення дуже просте.")] }
    ],
    examples: [ex("muito importante", "дуже важливий", { purpose: "production" }), ex("importantíssimo", "надзвичайно важливий", { purpose: "comprehension" }), ex("A solução é muito simples.", "Рішення дуже просте.", { purpose: "contrast" })],
    mistakes: [mistake("ототожнювати -íssimo з найвищим ступенем у групі", "розрізняти інтенсивність ознаки та порівняння одного референта з групою", "Українські «дуже» і «най-» також розрізняють ці значення, тому корисно використовувати цю позитивну аналогію.", "predicted-l1-transfer", "medium")],
    ukrainian: "Українська має прислівникове підсилення та суфіксальні моделі, тому функціональна відмінність між «дуже» і «най-» добре переноситься. Португальські форми та їхній стиль треба засвоювати окремо.",
    sources: [{ label: "Fundação Calouste Gulbenkian — Gramática do Português, Vol. I", url: G1 }, { label: "Camões — Referencial Camões PLE", url: CAM }]
  }),
  page({
    id: "analytic-adjective-degree", slug: "analytic-degree", category: "adjectives",
    titleUk: "Аналітичне вираження ступеня прикметника", titlePt: "Expressão analítica do grau do adjetivo", titleEn: "Analytic adjective degree",
    summary: "Система аналітичних засобів міри, інтенсивності, рівності та нерівності прикметникової ознаки.",
    aliases: ["аналітичний ступінь прикметника", "analytic adjective degree", "grau analítico", "intensifiers"],
    related: ["comparatives", "superlatives", "absolute-superlative", "adjective-intensification", "adverbs-degree"],
    status: "draft", origin: "handwritten", depth: "high", ukrainianContrast: "high",
    intro: "Ступінь прикметникової ознаки в португальській часто виражається не зміною самого прикметника, а окремими словами та конструкціями. Аналітичні засоби охоплюють порівняння (mais/menos/tão), інтенсивність (muito, bastante, extremamente), надмірність (demasiado, excessivamente) та достатність (suficientemente). Вони відрізняються шкалою, сферою дії, позицією та регістром.",
    definition: "Аналітичний ступінь — вираження міри або порівняльного значення прикметника за допомогою окремого модифікатора чи конструкції, а не лише синтетичної форми прикметника.",
    formation: "Порівняння: mais/menos + прикметник + (do) que; рівність: tão + прикметник + como/quanto; інтенсивність: muito/bastante/extremamente + прикметник; надмірність: demasiado/excessivamente + прикметник; достатність: suficientemente + прикметник. У конструкціях рівності з іменною або дієслівною кількістю вживаються tanto/tanta/tantos/tantas, а не незмінне tão.",
    uses: [
      { title: "Порівняльна перевага й нижчий ступінь", body: "Mais і menos стоять перед прикметником; порівняльний стандарт вводиться do que/que залежно від конструкції.", examples: [ex("A segunda tarefa é mais difícil do que a primeira.","Друге завдання складніше за перше."),ex("Este caminho é menos longo que o outro.","Цей шлях менш довгий, ніж інший.")] },
      { title: "Рівність", body: "Tão модифікує прикметник, а como/quanto вводить стандарт порівняння. Не змішуйте цю модель із tanto + іменник/кількісна структура.", examples: [ex("A sala é tão ampla como a outra.","Зала така ж простора, як інша."),ex("A sala tem tanta luz como a outra.","У залі стільки ж світла, як і в іншій.")] },
      { title: "Інтенсивність", body: "Muito, bastante, extremamente та particularmente підсилюють ознаку без обов'язкового порівняння з іншим референтом.", examples: [ex("O relatório é bastante claro.","Звіт доволі зрозумілий."),ex("A decisão é extremamente importante.","Рішення надзвичайно важливе.")] },
      { title: "Надмірність і достатність", body: "Demasiado/excessivamente подають ознаку як надмірну щодо контекстної норми; suficientemente — як достатню для певної мети.", examples: [ex("A água está demasiado fria.","Вода надто холодна."),ex("O texto é suficientemente claro para os alunos.","Текст достатньо зрозумілий для учнів.")] },
      { title: "Градуйованість прикметника", body: "Не кожен прикметник природно допускає ступенювання. Абсолютні й класифікаційні значення можуть вимагати спеціального контекстуального переосмислення.", examples: [ex("muito provável","дуже ймовірний"),ex("?? muito idêntico","сумнівне без спеціального контексту: idêntico вже виражає тотожність")] }
    ],
    examples: [ex("A proposta é mais simples do que parece.","Пропозиція простіша, ніж здається."),ex("O exercício é tão útil como o anterior.","Вправа така ж корисна, як попередня."),ex("O resultado é muito satisfatório.","Результат дуже задовільний."),ex("A sala não é suficientemente grande.","Зала недостатньо велика.")],
    mistakes: [
      mistake("tanto bonita como a outra","tão bonita como a outra","З прикметником ступінь рівності маркує tão; tanto узгоджується з іменником або кількісною структурою."),
      mistake("ототожнювати muito з найвищим ступенем","розрізняти інтенсивність без групи та відносний суперлатив у групі","Muito bonita не означає «найкрасивіша»."),
      mistake("вважати, що кожен прикметник вільно ступенюється","перевіряти семантичну градуйованість прикметника та контекст","Класифікаційні й абсолютні прикметники мають обмеження.")
    ],
    ukrainian: "Українські «дуже», «досить», «надто», «більш/менш» і «такий самий» дають функціональні відповідники, але португальські моделі розрізняють tão + прикметник і tanto + кількісну групу.",
    brPt: "Основні моделі спільні для PT-BR і PT-PT. Вибір como/quanto, do que/que, позиція окремих прислівників та їхня частотність залежать від конструкції, регістру й різновиду.",
    regional: "Описано загальні стандартні моделі; не всі інтенсифікатори мають однакову частотність у всіх країнах португаломовного простору.",
    sources: [{ label: "Fundação Calouste Gulbenkian — Gramática do Português, Vol. I", url: "https://gulbenkian.pt/publications/gramatica-do-portugues-vol-i/" }, { label: "Camões — Referencial Camões PLE", url: "https://www.instituto-camoes.pt/activity/centro-virtual/referencial-camoes-ple" }]
  })];