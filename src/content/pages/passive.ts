import type { GrammarPage } from "../types";
const p=(id:string,slug:string,t:string,pt:string,en:string,s:string,i:string,teachingNote:string,e:GrammarPage["examples"],r:string[]=[],sources:GrammarPage["sources"]=[]):GrammarPage=>({id,slug,category:"passive",titleUk:t,titlePt:pt,titleEn:en,summary:s,aliases:[t,slug],related:r,intro:teachingNote ? `${i}\n\n${teachingNote}` : i,examples:e,sources});
export const pages:GrammarPage[]=[
p("ser-passive","ser-passive","Пасив із ser","Voz passiva com ser","ser passive","ser + particípio та узгодження.","Пасивна конструкція з ser переносить фокус на пацієнта, а participle узгоджується з ним. Агент може бути виражений por.","Не плутайте пасив із estar + participle, який часто має результативне значення.",[{pt:"A carta foi escrita por Ana.",uk:"Лист був написаний Аною."},{pt:"As cartas foram escritas.",uk:"Листи були написані."},{pt:"A porta foi fechada pelo funcionário.",uk:"Двері були зачинені працівником."},{pt:"A porta está fechada.",uk:"Двері зачинені / перебувають у зачиненому стані."},{pt:"As portas foram fechadas às oito.",uk:"Двері зачинили о восьмій / їх було зачинено о восьмій."}],["participle","agent-expression","agreement-na"]),
p("passive-vs-impersonal","passive-vs-impersonal","Пасив чи безособова конструкція","Passiva e impessoal","Passive vs impersonal","Відмінність пасивного se та безособового se.","У пасиві з se дієслово узгоджується з іменною групою: vendem-se casas. В impessoal se дієслово стоїть в однині, а особа-агент не називається.","Ця відмінність особливо важлива для письмової норми.",[{pt:"Vendem-se casas.",uk:"Продаються будинки."},{pt:"Precisa-se de funcionários.",uk:"Потрібні працівники / потрібні співробітники."}],["se-passive","se-impersonal","se-agreement"]),
p("existential","existential","Екзистенційні конструкції","Construções existenciais","Existential constructions","há, existe, existem та регіональні ter.","há + іменна група виражає існування. У бразильській розмовній мові ter у цьому значенні дуже поширене; формальний розподіл залежить від жанру.","Не переносіть розмовне ter автоматично в усі письмові контексти.",[{pt:"Há muitas pessoas.",uk:"Є багато людей."},{pt:"Tem muita gente aqui.",uk:"Тут багато людей.",variety:"BR",register:"colloquial"}],["haver","ter-haver","agreement-sv"]),
p(
"impersonal-constructions","impersonal","Безособові конструкції","Construções impessoais","Impersonal constructions",
"Безособові дієслова, погодні явища, погодні стани та узгодження.",
"Португальські погодні вислови не зводяться до одного дієслова: власне метеорологічні предикати (chover, nevar, trovejar, ventar, relampejar) уживаються без референтного підмета й у типовому буквальному значенні стоять у третій особі однини (port. terceira pessoa do singular). Поруч існують іменні рамки з fazer, стани з estar + прикметник, прогресивні конструкції estar a + інфінітив у PT-PT та estar + герундій у PT-BR, а також екзистенційне haver.",
"Не додавайте формальний займенник-підмет за англійською моделлю it is raining. Розрізняйте дієслово метеоявища, опис стану погоди та наявність погодного явища.",
[
{pt:"Chove muito no inverno.",uk:"Узимку багато дощить."},
{pt:"Nevou durante a noite.",uk:"Уночі йшов сніг."},
{pt:"Está a trovejar.",uk:"Гримить грім.",variety:"PT"},
{pt:"Está a chover.",uk:"Дощить.",variety:"PT"},
{pt:"Está chovendo há horas.",uk:"Дощить уже кілька годин.",variety:"BR"},
{pt:"Faz frio hoje.",uk:"Сьогодні холодно."},
{pt:"Está frio hoje.",uk:"Сьогодні холодно."},
{pt:"Há nevoeiro na serra.",uk:"У горах туман."},
{pt:"Choveram críticas depois do anúncio.",uk:"Після оголошення посипалися критичні зауваження.",note:"Переносне персональне вживання: іменна група є підметом, тому дієслово узгоджується з нею."}
],
["haver","se-impersonal","agreement-sv","complex-predicates"],
[
{label:"Ciberdúvidas — Os verbos impessoais no ensino de Português como Língua Estrangeira",url:"https://ciberduvidas.iscte-iul.pt/artigos/rubricas/ensino/os-verbos-impessoais-no-ensino-de-portugues-como-lingua-estrangeira-ple/5065"},
{label:"Ciberdúvidas — Fazer para exprimir o estado do tempo",url:"https://ciberduvidas.iscte-iul.pt/consultorio/perguntas/fazer-para-exprimir-o-estado-do-tempo/22335"},
{label:"Instituto Federal Sul-rio-grandense — Português como língua adicional, Módulo 1, Caderno 2",url:"https://idiomas.ifsul.edu.br/conteudo/portugues/modulo_01/pdf/cadernos/caderno_2/POR_M1_C2_imp_aluno.pdf"}
]),
p(
"agent-expression","agent","Агент пасиву","Agente da passiva","Passive agent",
"Функція агенса в пасиві та відмінність між por/de-агентом, причиною, інструментом і комплементом прикметника.",
"Complemento agente da passiva називає учасника, який виконує дію, виражену пасивною предикацією, і в активному відповіднику зазвичай відповідає підметові: O jornalista escreveu o livro → O livro foi escrito pelo jornalista. Найтиповіший маркер — por (por + artigo: pelo, pela, pelos, pelas); de можливе в окремих пасивних або прикметниково-пасивних контекстах, але не є вільною взаємозаміною por. Сам факт прийменника por або de не доводить агентивної функції.",
"Перевірте пасивну рамку й семантичну роль. Причина (destruído pelo terramoto), інструмент (aberto com uma chave), комплемент прикметника (satisfeito com o resultado) та вільний прийменниковий додаток не стають агентом лише через наявність прийменника.",
[
{pt:"O livro foi escrito por um jornalista.",uk:"Книжку написав журналіст.",note:"por вводить агенса; в активному реченні журналіст є підметом."},
{pt:"A decisão foi anunciada ontem.",uk:"Рішення оголосили вчора.",note:"Агент не виражений."},
{pt:"O edifício foi destruído pelo terramoto.",uk:"Будівлю зруйнував землетрус.",note:"У цьому контексті pelo terramoto позначає причину/силу, а не свідомого агенса."},
{pt:"A porta foi aberta com uma chave.",uk:"Двері відчинили ключем.",note:"com uma chave — інструмент, не complemento agente."},
{pt:"Ela está satisfeita com o resultado.",uk:"Вона задоволена результатом.",note:"complemento do adjetivo, не агенс пасиву."},
{pt:"O poeta era admirado pelos leitores.",uk:"Поета шанували читачі.",note:"por + група називає учасника, який виконує дію пасивного дієслова."}
],
["ser-passive","prep-por","prep-de","passive-vs-impersonal"],
[
{label:"Ciberdúvidas — Agente da passiva",url:"https://ciberduvidas.iscte-iul.pt/consultorio/perguntas/agente-da-passiva/7486"},
{label:"Ciberdúvidas — Complemento do adjetivo vs. agente da passiva",url:"https://ciberduvidas.iscte-iul.pt/consultorio/perguntas/complemento-do-adjetivo-vs-agente-da-passiva/35100"},
{label:"Dúvidário da Língua Portuguesa — Complemento oblíquo e complemento agente da passiva",url:"https://www.ispsn.org/sites/default/files/documentos-virtuais/pdf/duvidario_da_lingua_portuguesa_julho_2021_.pdf"}
])
];