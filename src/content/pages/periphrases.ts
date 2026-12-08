import type { GrammarPage } from "../types";
const p=(id:string,slug:string,t:string,pt:string,en:string,s:string,i:string,teachingNote:string,e:GrammarPage["examples"],r:string[]=[]):GrammarPage=>({id,slug,category:"periphrases",titleUk:t,titlePt:pt,titleEn:en,summary:s,aliases:[t,slug],related:r,intro:teachingNote ? `${i}\n\n${teachingNote}` : i,examples:e});
export const pages:GrammarPage[]=[
{
  id: "ter-de",
  slug: "ter-de",
  category: "periphrases",
  titleUk: "ter de / ter que + infinitivo",
  titlePt: "Ter de / ter que + infinitivo",
  titleEn: "ter de / ter que + infinitive",
  summary: "Модальна необхідність та обов'язок; варіантність ter de / ter que і конструкція з відносним que.",
  aliases: ["ter de", "ter que", "ter de + infinitivo", "ter que + infinitivo", "necessidade", "obrigação"],
  related: ["modality-overview", "haver-de", "poder-dever-querer", "infinitive-prepositions"],
  intro: "Ter de + infinitivo виражає необхідність, обов'язок або вимушеність: Tenho de sair. У сучасній португальській ter que + infinitivo також широко вживається з тим самим модальним значенням: Tenho que sair. Не оголошуйте цей варіант автоматично помилковим: історичні прескриптивні застереження співіснують із сучасним узусом і граматичними описами, які визнають обидві форми.",
  definition: "Модальна перифраза ter + de/que + infinitivo, що подає дію як необхідну, обов'язкову або таку, яку мовець вважає належною до виконання. Окремо існує конструкція ter + (algo/muito/nada) + que + infinitivo, де que може бути відносним елементом зі значенням «що / яке треба зробити».",
  formation: "Особова форма ter + de або que + простий інфінітив: tenho de/que sair; tiveste de/que esperar; terá de/que decidir; teríamos de/que conversar. Відмінюється ter, а основне дієслово залишається в інфінітиві.",
  uses: [
    {
      title: "Необхідність або обов'язок: ter de",
      body: "Ter de + infinitivo — прозорий і традиційно рекомендований спосіб виразити необхідність, обов'язок чи вимушеність. У формальному тексті це часто безпечний нейтральний вибір, але не єдина можлива форма.",
      examples: [
        { pt: "Tenho de entregar o relatório hoje.", uk: "Я маю / мушу сьогодні здати звіт.", variety: "PT" },
        { pt: "Tivemos de cancelar a viagem.", uk: "Нам довелося скасувати подорож." }
      ]
    },
    {
      title: "Модальне ter que",
      body: "Ter que + infinitivo також може виражати обов'язок або необхідність і в багатьох сучасних контекстах функціонує як варіант ter de. Його не слід автоматично виправляти як помилку; оцінка залежить від норми, жанру та редакційної політики.",
      examples: [
        { pt: "Tenho que entregar o relatório hoje.", uk: "Я маю / мушу сьогодні здати звіт.", variety: "BR" },
        { pt: "Temos que conversar com calma.", uk: "Нам треба спокійно поговорити." }
      ]
    },
    {
      title: "Que як відносний елемент: «мати що зробити»",
      body: "Не кожне ter que + infinitivo є модальною перифразою. У Tenho muito que fazer слово que має відносне прочитання: «маю багато [справ], які треба зробити». Кількісне слово або заперечний компонент допомагає побачити цю структуру.",
      examples: [
        { pt: "Tenho muito que fazer.", uk: "У мене багато чого треба зробити." },
        { pt: "Não tenho nada que comer.", uk: "Мені нічого їсти / у мене немає нічого, що можна з'їсти." },
        { pt: "Ainda há três tarefas que temos que concluir.", uk: "Є ще три завдання, які ми маємо завершити." }
      ]
    },
    {
      title: "Регіональне поширення та регістр",
      body: "Обидві модальні форми засвідчені в PT-PT і PT-BR. У загальних описах для Бразилії часто відзначають перевагу ter que, тоді як у європейському різновиді в багатьох формальних контекстах помітніше ter de; це тенденції частотності, а не географічні заборони. В одному обмеженому підрахунку журналістських текстів PT-PT за 2012–2019 роки автор отримав співвідношення 70% ter de і 30% ter que. Це не універсальна статистика: вибірка не охоплює всі часи, не розділяє усне й писемне мовлення та не контролює регістр. Не переносіть ці відсотки на всю мову або на PT-BR.",
      examples: [
        { pt: "No português europeu, tenho de sair é uma escolha muito corrente.", uk: "У європейській португальській tenho de sair — дуже звичний вибір.", variety: "PT" },
        { pt: "No português brasileiro, tenho que sair é uma formulação muito frequente.", uk: "У бразильській португальській tenho que sair — дуже частотне формулювання.", variety: "BR" }
      ]
    },
    {
      title: "Час і спосіб",
      body: "Часова перспектива задається формою ter, а не інфінітивом. Модальна інтерпретація зберігається в різних часах і способах, якщо її підтримує контекст.",
      examples: [
        { pt: "Tive de / tive que sair mais cedo.", uk: "Мені довелося піти раніше." },
        { pt: "Se tivesse de / tivesse que escolher, ficaria aqui.", uk: "Якби мені довелося обирати, я залишився / залишилася б тут." }
      ]
    }
  ],
  examples: [
    { pt: "Tenho de estudar hoje.", uk: "Я мушу сьогодні вчитися.", variety: "PT" },
    { pt: "Tenho que estudar hoje.", uk: "Я мушу сьогодні вчитися.", variety: "BR" },
    { pt: "Tenho muito que estudar.", uk: "Мені ще багато чого вчити." }
  ],
  mistakes: [
    { wrong: "вважати ter que + infinitivo завжди помилкою", right: "розрізняти модальне ter que та відносне que; враховувати сучасний узус і регістр", why: "Модальне ter que давно засвідчене, а сучасні граматичні описи визнають його вживання поряд із ter de." },
    { wrong: "вважати ter de і ter que завжди різними за значенням", right: "у модальному вживанні визнавати їхню значну семантичну близькість", why: "Різниця часто стосується переваги форми, регістру або редакційної традиції; окреме відносне que має іншу структуру." },
    { wrong: "Tenho muito que fazer = Tenho de fazer muito", right: "читати кількісне muito як частину конструкції «багато справ, які треба зробити»", why: "Тут que має відносне прочитання, а не є сполучним елементом модальної перифрази." },
    { wrong: "переносити 70% / 30% на всі різновиди португальської", right: "обмежувати цифри конкретною журналістською вибіркою PT-PT 2012–2019 років", why: "Підрахунок не охоплює всі часи, стилі, усне мовлення або всі регіони." }
  ],
  ukrainian: "Українські «мусити», «мати», «доводитися», «треба» передають модальне значення залежно від контексту. Не перекладайте de або que окремо: спершу визначте, чи йдеться про необхідність, чи про «щось, що треба зробити».",
  brPt: "У PT-BR ter que часто є звичним варіантом вираження обов'язку; ter de також можливе, зокрема в окремих формальніших контекстах. Не подавайте жодну з форм як єдину правильну для всіх мовців.",
  regional: "Обидві модальні конструкції відомі в PT-PT і PT-BR. Частотні переваги залежать від жанру, часу, регіону та редакційної норми; доступний підрахунок 70% / 30% стосується лише обмеженої журналістської вибірки PT-PT.",
  sources: [
    { label: "Ciberdúvidas — «Ter de» vs. «ter que» (2016), історія та нормативні оцінки", url: "https://ciberduvidas.iscte-iul.pt/consultorio/perguntas/ter-de-vs-ter-que/34000" },
    { label: "Ciberdúvidas — «Ter de» x «ter que» (2025), обмежений корпусний підрахунок і сучасний узус", url: "https://ciberduvidas.iscte-iul.pt/artigos/rubricas/idioma/ter-de-x-ter-que/5707" },
    { label: "Direção-Geral da Educação — «Ter que…» ou «ter de…?»", url: "https://estudoautonomo.dge.mec.pt/recurso/portugues-num-minuto-ter-que-ou-ter-de" },
    { label: "Dicio — «Ter de ou ter que», сучасний бразильський лексикографічний опис", url: "https://www.dicio.com.br/ter-de-ou-ter-que/" }
  ],
  depth: "high"
},
{
  id: "haver-de",
  slug: "haver-de",
  category: "periphrases",
  titleUk: "haver de + infinitivo",
  titlePt: "Haver de + infinitivo",
  titleEn: "haver de + infinitive",
  summary: "Конструкція haver de + infinitivo для наміру, очікуваної майбутньої події, обов'язку та модального відтінку.",
  aliases: ["haver de", "hei de", "haver de + infinitivo"],
  related: ["modality-overview", "futuro", "ter-de"],
  intro: "Haver de + infinitivo — аналітична конструкція, у якій особова форма haver поєднується з de та інфінітивом. Значення залежить від контексту: це може бути намір, обіцянка, очікувана подія, необхідність або відтінок неминучості. Її не слід ототожнювати з простим майбутнім у всіх випадках.",
  definition: "Модально-часова конструкція haver + de + infinitivo, що кодує майбутньо орієнтовану подію або ставлення мовця до її здійснення.",
  formation: "Особова форма haver + de + infinitivo: hei de voltar, hás de compreender, há de acontecer, havemos de encontrar. У сучасній мові найчастіше трапляються форми теперішнього haver; часовий та модальний відтінок визначає контекст.",
  uses: [
    {title:"Намір або обіцянка",body:"Мовець подає майбутню дію як заплановану або таку, що має відбутися.",examples:[{pt:"Hei de voltar.",uk:"Я ще повернуся / я маю повернутися."},{pt:"Havemos de encontrar uma solução.",uk:"Ми неодмінно знайдемо рішення."}]},
    {title:"Очікувана подія",body:"Конструкція може описувати подію, яку мовець вважає очікуваною або такою, що має настати.",examples:[{pt:"Há de chover amanhã.",uk:"Завтра, мабуть, буде дощ / має бути дощ."},{pt:"Um dia há de perceber.",uk:"Одного дня він/вона це зрозуміє."}]},
    {title:"Модальна необхідність",body:"У деяких контекстах конструкція наближається до «мати зробити», але не є механічним синонімом ter de.",examples:[{pt:"Hás de terminar o trabalho.",uk:"Ти маєш закінчити роботу / тобі належить закінчити роботу."}]},
    {title:"Регістр і стиль",body:"Haver de часто має книжніший, формальніший або риторичний відтінок, хоча не обмежене одним жанром.",examples:[{pt:"Havemos de vencer esta dificuldade.",uk:"Ми подолаємо цю трудність / нам належить її подолати."}]}
  ],
  examples:[{pt:"Hei de voltar.",uk:"Я ще повернуся."},{pt:"Há de ser verdade.",uk:"Мабуть, це правда / це має бути правдою."}],
  mistakes:[
    {wrong:"перекладати haver de завжди як «буду»",right:"визначати намір, очікування чи необхідність за контекстом",why:"Конструкція має модально-часовий спектр."},
    {wrong:"haver de = ter de у всіх випадках",right:"розрізняти конструкції",why:"Обидві можуть виражати необхідність, але їхні стилістичні та семантичні відтінки не тотожні."}
  ],
  ukrainian:"Українське «маю зробити», «повинен зробити», «ще зроблю» частково перекриває haver de, але кожен відповідник додає свій модальний відтінок. Перекладайте функцію конструкції в контексті, а не її компоненти окремо.",
  brPt:"Конструкція відома в обох основних різновидах, але її частотність і стилістичне забарвлення можуть відрізнятися. Не подавайте її як суто PT-PT або суто PT-BR явище.",
  regional:"Haver de має широку літературну й нормативну традицію в португаломовному просторі; конкретна частотність варіює за жанром і різновидом.",
  sources:[{label:"Camões — Referencial Camões PLE",url:"https://www.instituto-camoes.pt/activity/centro-virtual/referencial-camoes-ple"}],
  depth:"high"
},
p("acabar-de","acabar-de","acabar de + infinitivo","Acabar de + infinitivo","acabar de + infinitive","Нещодавно завершена дія.","acabar de + infinitivo позначає подію, що відбулася щойно або безпосередньо перед моментом відліку.","Не плутайте з простим завершеним часом.",[{pt:"Acabei de chegar.",uk:"Я щойно прийшов/прийшла."}],["aspect-overview","infinitive-prepositions"]),
{
 id:"voltar-a",slug:"voltar-a",category:"periphrases",
 titleUk:"voltar a + infinitivo",titlePt:"Voltar a + infinitivo",titleEn:"voltar a + infinitive",
 summary:"Конструкція повторної дії: voltar a + infinitivo = знову зробити.",
 aliases:["voltar a","знову","повторна дія"],
 related:["aspect-overview","infinitive-prepositions"],
 intro:"Voltar a + infinitivo виражає повторення попередньої або вже знайомої дії. Дієслово voltar буквально означає «повертатися», але з інфінітивом конструкція набуває аспектового значення «зробити знову».",
 definition:"Конструкція позначає відновлення або повторне виконання дії.",
 formation:"voltar у потрібному часі + a + infinitivo: volto a ler, voltou a chover, voltaremos a tentar.",
 uses:[
  {title:"Повторна дія",body:"Найтиповіше значення — дія відбувається ще раз.",examples:[{pt:"Voltei a ler o livro.",uk:"Я знову почав/ла читати книжку."},{pt:"Ela voltou a ligar.",uk:"Вона знову подзвонила."}]},
  {title:"Повторення процесу",body:"Конструкція може описувати повторне виникнення події або стану, зокрема безособово.",examples:[{pt:"Voltou a chover.",uk:"Знову почався дощ."}]},
  {title:"Часова форма voltar",body:"Саме voltar відмінюється за часом і особою; infinitivo залишається в простій формі.",examples:[{pt:"Vamos voltar a tentar.",uk:"Ми знову спробуємо."}]}
 ],
 examples:[{pt:"Ele voltou a estudar português.",uk:"Він знову почав вивчати португальську."},{pt:"Não quero voltar a cometer o mesmo erro.",uk:"Я не хочу знову припуститися тієї самої помилки."}],
 mistakes:[
  {wrong:"voltou de chover для «знову почався дощ»",right:"voltou a chover",why:"Аспектову конструкцію повторення утворює voltar a + infinitivo."},
  {wrong:"voltou a chovendo",right:"voltou a chover",why:"Після a тут потрібен infinitivo, не gerúndio."}
 ],
 ukrainian:"Українське «знову» часто є окремим прислівником, тому легко пропустити аспектову конструкцію. В українському перекладі можливі «знову», «знову почав», «повторно», залежно від контексту.",
 brPt:"Конструкція нормативна в PT-BR і PT-PT. Вибір між voltar a та простим повтором із прислівником залежить від стилю й контексту.",
 regional:"Базове значення повторення спільне для португаломовних різновидів.",
 depth:"high"
},
p("comecar-a","comecar-a","começar a + infinitivo","Começar a + infinitivo","começar a + infinitive","Початок дії.","começar a + infinitivo позначає початок ситуації або процесу. Це фазова перифраза.","Відрізняйте її від простого початку об'єкта: починається саме дія.",[{pt:"Começou a chover.",uk:"Почався дощ."}],["aspect-overview","infinitive-prepositions"]),
p("ir-infinitive","ir-infinitive","ir + infinitivo","Ir + infinitivo","ir + infinitive","Плановане або близьке майбутнє.","ir + infinitivo широко вживається для майбутніх ситуацій, особливо в розмовній мові. Часова перспектива залежить від форми ir.","Не плутайте його з буквальним рухом: vou estudar може не означати «іду вчитися».",[{pt:"Vou estudar amanhã.",uk:"Я завтра вчитимуся / збираюся вчитися."}],["futuro","verb-system"]),
p("other-periphrases","other","Інші перифрази","Outras perífrases","Other periphrases","andar a, ficar a, vir a та estar para: додаткові перифрастичні моделі.","Португальська має низку перифрастичних конструкцій, у яких допоміжне або напівдопоміжне дієслово додає фазове, аспектуальне чи часово-модальне значення. andar a + infinitivo може позначати тривалу або повторювану дію; ficar a + infinitivo — стан або дію, що продовжується після певної події; vir a + infinitivo — розвиток до результату; estar para + infinitivo — близькість або підготовленість до дії залежно від контексту.","Не перекладайте ці моделі механічно за значенням окремого дієслова: перифраза утворює власну конструктивну інтерпретацію. Розподіл окремих моделей також залежить від різновиду португальської.",[{pt:"Ando a estudar português.",uk:"Я зараз активно / останнім часом вивчаю португальську.",variety:"PT"},{pt:"Ficou a trabalhar até tarde.",uk:"Він / вона залишився працювати допізна."},{pt:"Veio a descobrir a verdade.",uk:"Зрештою він / вона дізнався / дізналася правду."},{pt:"O comboio está para chegar.",uk:"Потяг має ось-ось прибути."}],["progressive-br-pt","aspect-overview","complex-predicates","estar-a-infinitive"])
];