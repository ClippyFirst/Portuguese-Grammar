import type { GrammarPage } from "../types";
import { ex, mistake, page } from "../helpers";

const GULBENKIAN_III = "https://gulbenkian.pt/publications/gramatica-do-portugues-vol-iii/";
const DGE_DT = "https://area.dge.mec.pt/gramatica/DT_2008.pdf";

export const pages: GrammarPage[] = [
  page({
    id: "minimal-answers", slug: "minimal-answers", category: "syntax",
    titleUk: "Короткі відповіді й еліптичні репліки", titlePt: "Respostas curtas e fragmentos de resposta", titleEn: "Short answers and answer fragments",
    summary: "Полярні відповіді sim/não, повтор дієслова та фрагментарні відповіді на спеціальні питання.",
    aliases: ["мінімальні відповіді", "minimal answers", "respostas mínimas", "sim não", "answer fragments", "respostas fragmentárias", "короткі відповіді"],
    related: ["polar-questions", "question-negation", "ellipsis", "emphatic-affirmation", "spoken-discourse", "minimal-yes-no-answers"],
    status: "review", origin: "handwritten", depth: "high", ukrainianContrast: "high",
    intro: "Коротка відповідь часто містить лише нову або контрастивну інформацію, а решта відновлюється з попереднього питання чи ситуації. На полярне питання можна відповісти sim/não або повторити дієслово; на спеціальне — іменною, прийменниковою, часовою чи іншою групою: «— A quem telefonaste? — À Maria». Такі respostas fragmentárias є нормальними в діалозі, а не помилковими неповними реченнями. Межа між синтаксичним еліпсисом і самостійним фрагментарним висловленням залежить від аналізу та контексту.",
    definition: "Фрагментарна відповідь — репліка, яка реалізує лише потрібний у контексті компонент (NP, PP, часову/місцеву групу, частку або дієслівний повтор), тоді як решта пропозиції відновлюється з питання чи ситуації. Мінімальна відповідь на полярне питання є одним із підтипів.",
    formation: "Для спеціального питання відповідь часто зберігає лише фокусований компонент: «— Quem trouxe o bolo? — A Ana»; «— Onde estiveste? — Em Lisboa»; «— A quem telefonaste? — À Maria». У «— A Luísa veio de comboio? — Não, de carro» контрастна PP зберігає прийменник і нову інформацію, а підмет та дієслово відновлюються з питання. У «— Queres café? — Sim» або «— O Zé saiu? — Não» відповідь може аналізуватися як полярна частка з пропозиційним обсягом; не кожна така відповідь має ту саму структуру, що й NP-фрагмент. Повтор дієслова («— Não vais sair? — Vou») може заперечити негативне припущення. Не переносіть англійську модель yes/no механічно.",
    uses: [
      { title: "Проста позитивна відповідь", body: "Sim підтверджує позитивний полюс питання.", examples: [ex("— Queres café? — Sim.", "— Хочеш кави? — Так.", { purpose: "production" })] },
      { title: "Проста негативна відповідь", body: "Não заперечує позитивний полюс питання.", examples: [ex("— Vens amanhã? — Não.", "— Ти прийдеш завтра? — Ні.", { purpose: "production" })] },
      { title: "Відповідь із повтором", body: "Повтор дієслова зменшує залежність від інтонації та контексту й може чіткіше сформулювати позицію мовця.", examples: [ex("— Queres café? — Sim, quero.", "— Хочеш кави? — Так, хочу.", { purpose: "contrast" })] },
      { title: "Негативне питання", body: "У питаннях із não потрібно уважно визначати, яку пропозицію підтверджує sim або заперечує não.", examples: [ex("— Não vais? — Não.", "— Ти не йдеш? — Ні.", { purpose: "comprehension" })] },
      { title: "Повтор дієслова як відповідь", body: "Повтор особової форми дієслова може підтверджувати позитивний полюс або заперечувати негативне припущення. Це не просто повна версія sim: дієслівна відповідь має власні властивості полярності.", examples: [ex("— Vais sair? — Vou.", "— Ти підеш? — Піду."), ex("— Não vais sair? — Vou.", "— Ти не підеш? — Піду; навпаки, піду.")] },
      { title: "Фрагменти у відповідь на спеціальні питання", body: "Питальне слово задає тип потрібної інформації, тому відповідь може бути лише іменною, прийменниковою, локативною або часовою групою. Повна клауза граматично можлива, але часто зайво повторює вже відоме.", examples: [ex("— Quem trouxe o bolo? — A Ana.", "— Хто приніс торт? — Ана."), ex("— Onde estiveste? — Em Lisboa.", "— Де ти був/була? — У Лісабоні."), ex("— A quem telefonaste? — À Maria.", "— Кому ти телефонував/телефонувала? — Марії."), ex("— Quando é a reunião? — Amanhã.", "— Коли зустріч? — Завтра.")] },
      { title: "Контрастні та коригувальні фрагменти", body: "Відповідь може зберігати лише контрастний компонент, а не всю предикацію. Прийменник залишається, якщо він потрібний для зв'язку.", examples: [ex("— A Luísa veio de comboio? — Não, de carro.", "— Луїза приїхала потягом? — Ні, машиною."), ex("— Viramos à direita? — Não, à esquerda.", "— Повертаємо праворуч? — Ні, ліворуч.")] },
      { title: "Відновлюваність і межі еліпсису", body: "Пропущений матеріал має відновлюватися з попередньої репліки або ситуації. Водночас не кожне коротке слово є еліпсисом: sim, não, pois, claro можуть функціонувати як самостійні частки чи дискурсивні маркери. У науковому описі можливі різні аналізи фрагментів, тому важливо показати контекст.", examples: [ex("— O Zé saiu? — Não.", "— Жозе вийшов? — Ні."), ex("— O que comeste? — Uma sandes.", "— Що ти їв/їла? — Бутерброд.")] }
    ],
    examples: [
      ex("— Queres café? — Sim.", "— Хочеш кави? — Так.", { purpose: "production" }),
      ex("— Vens amanhã? — Não.", "— Ти прийдеш завтра? — Ні.", { purpose: "production" }),
      ex("— Queres café? — Sim, quero.", "— Хочеш кави? — Так, хочу.", { purpose: "contrast" }),
      ex("— Não vais? — Não.", "— Ти не йдеш? — Ні.", { purpose: "comprehension" }),
      ex("— A quem telefonaste? — À Maria.", "— Кому ти телефонував/телефонувала? — Марії."),
      ex("— A Luísa veio de comboio? — Não, de carro.", "— Луїза приїхала потягом? — Ні, машиною."),
      ex("— Onde estiveste? — Em Lisboa.", "— Де ти був/була? — У Лісабоні.")
    ],
    mistakes: [
      mistake("вважати sim і não механічними перекладами українських «так» і «ні» в кожному контексті", "визначати полюс питання та зміст, який підтверджується або заперечується", "Особливо в негативних питаннях коротка відповідь потребує контексту.", "editorial", "high"),
      mistake("вважати короткі відповіді неповними помилковими реченнями", "перевіряти, чи пропущена інформація відновлюється з питання або ситуації", "Фрагментарні відповіді є нормальною організацією діалогу.", "editorial", "high"),
      mistake("вважати кожну коротку репліку синтаксичним еліпсисом", "відрізняти фрагмент відповіді, полярну частку й дискурсивний маркер", "Не всі короткі відповіді мають однаковий синтаксичний аналіз.", "editorial", "high")
    ],
    ukrainian: "Українська також широко використовує фрагментарні відповіді: «— Де ти був? — У Львові», «— Хто прийшов? — Олена». Тому короткі PP/NP-відповіді мають прозорий функціональний відповідник. Особливу увагу приділяйте полярності негативних питань і португальському повтору дієслова.",
    regional: "Моделі мінімальних відповідей залежать від розмовного контексту, інтонації та регістру. PT-BR і PT-PT мають спільну базову систему sim/não, але прагматичні переваги конкретних реплік можуть відрізнятися.",
    brPt: "Відповіді з повтором дієслова засвідчені в обох різновидах, але їхні взаємодії з частками та конкретними типами питань потребують окремого аналізу. У PT-BR досліджено також відповіді é/повтор é: залежно від послідовності розмови вони можуть лише слабко підтверджувати нову інформацію, тоді як повтор іншого дієслова виражає більш зобов’язувальне підтвердження. Не зводьте це до правила «Бразилія говорить X, Португалія Y».",
    sources: [
      { label: "Fundação Calouste Gulbenkian — Gramática do Português, Vol. III", url: GULBENKIAN_III },
      { label: "Dicionário Terminológico — Direção-Geral da Educação", url: DGE_DT },
      { label: "Mary A. Kato, Ana Maria Martins & Jairo Nunes — The Syntax of Portuguese, Chapter 7: Affirmation, Negation, and yes/no Questions and Answers", url: "https://www.cambridge.org/core/books/abs/syntax-of-portuguese/affirmation-negation-and-yesno-questions-and-answers/61259157C530EA23AD2B4869C1A8A044" },
      { label: "Responding to Polar Questions in Brazilian Portuguese: É-responses and repeats", url: "https://doi.org/10.1075/slsi.35.03har" },
      { label: "André Eliseu — Sintaxe do Português, secção sobre respostas fragmentárias", url: "https://www.ispsn.org/sites/default/files/documentos-virtuais/pdf/sintaxe_do_portugues_andre_eliseu_z-library.pdf" },
      { label: "Ciberdúvidas — Orações coordenadas elípticas", url: "https://ciberduvidas.iscte-iul.pt/consultorio/perguntas/oracoes-coordenadas-elipticas/37858" },
      { label: "Ana Lúcia Santos — Minimal Answers: Ellipsis, syntax and discourse in the acquisition of European Portuguese", url: "https://www.benjamins.com/catalog/lald.48" }
    ]
  })
];
