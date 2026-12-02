import type { GrammarPage } from "../types";
import { ex, mistake, page } from "../helpers";

const GULBENKIAN_III = "https://gulbenkian.pt/publications/gramatica-do-portugues-vol-iii/";
const DGE_DT = "https://area.dge.mec.pt/gramatica/DT_2008.pdf";

export const pages: GrammarPage[] = [
  page({
    id: "minimal-answers", slug: "minimal-answers", category: "syntax",
    titleUk: "Мінімальні відповіді так/ні", titlePt: "Respostas mínimas sim/não", titleEn: "Minimal yes/no answers",
    summary: "Короткі відповіді на полярні питання та їхній зв'язок з еліпсисом, підтвердженням і запереченням.",
    aliases: ["мінімальні відповіді", "minimal answers", "respostas mínimas", "sim não"],
    related: ["polar-questions", "question-negation", "ellipsis", "emphatic-affirmation"],
    status: "review", origin: "handwritten", depth: "high", ukrainianContrast: "high",
    intro: "На полярне питання португальською можна відповісти часткою sim/não або повторити дієслово з попередньої репліки. Ці варіанти не є повністю взаємозамінними: повтор дієслова може виразити як згоду, так і заперечення попереднього негативного припущення, тоді як sim має власні обмеження щодо полярності питання. Тому коротку відповідь треба тлумачити разом із формою питання та дискурсивним контекстом.",
    definition: "Мінімальна відповідь — коротка репліка на полярне питання; вона може містити sim/não, повтор особової форми дієслова або коротке розширення, що уточнює позицію мовця.",
    formation: "Для питання «Queres café?» можливі «Sim.» і «Não.». Повтор дієслова також є самостійною відповіддю: «— Vais sair? — Vou.» Особливо важливою є негативна передумова в негативному полярному питанні: «— Não vais sair? — Vou.» заперечує очікування, закладене в питанні, тоді як «— Não vais sair? — Não.» підтверджує негативний полюс. Не переносіть англійську модель yes/no механічно: у португальській повтор дієслова може бути вирішальним для вираження позитивної незгоди з негативним питанням.",
    uses: [
      { title: "Проста позитивна відповідь", body: "Sim підтверджує позитивний полюс питання.", examples: [ex("— Queres café? — Sim.", "— Хочеш кави? — Так.", { purpose: "production" })] },
      { title: "Проста негативна відповідь", body: "Não заперечує позитивний полюс питання.", examples: [ex("— Vens amanhã? — Não.", "— Ти прийдеш завтра? — Ні.", { purpose: "production" })] },
      { title: "Відповідь із повтором", body: "Повтор дієслова зменшує залежність від інтонації та контексту й може чіткіше сформулювати позицію мовця.", examples: [ex("— Queres café? — Sim, quero.", "— Хочеш кави? — Так, хочу.", { purpose: "contrast" })] },
      { title: "Негативне питання", body: "У питаннях із não потрібно уважно визначати, яку пропозицію підтверджує sim або заперечує não.", examples: [ex("— Não vais? — Não.", "— Ти не йдеш? — Ні.", { purpose: "comprehension" })] },
      { title: "Повтор дієслова як відповідь", body: "Повтор особової форми дієслова може підтверджувати позитивний полюс або заперечувати негативне припущення. Це не просто повна версія sim: дієслівна відповідь має власні властивості полярності.", examples: [ex("— Vais sair? — Vou.", "— Ти підеш? — Піду."), ex("— Não vais sair? — Vou.", "— Ти не підеш? — Піду; навпаки, піду.")] }
    ],
    examples: [
      ex("— Queres café? — Sim.", "— Хочеш кави? — Так.", { purpose: "production" }),
      ex("— Vens amanhã? — Não.", "— Ти прийдеш завтра? — Ні.", { purpose: "production" }),
      ex("— Queres café? — Sim, quero.", "— Хочеш кави? — Так, хочу.", { purpose: "contrast" }),
      ex("— Não vais? — Não.", "— Ти не йдеш? — Ні.", { purpose: "comprehension" })
    ],
    mistakes: [
      mistake("вважати sim і não механічними перекладами українських «так» і «ні» в кожному контексті", "визначати полюс питання та зміст, який підтверджується або заперечується", "Особливо в негативних питаннях коротка відповідь потребує контексту.", "editorial", "high"),
      mistake("вважати повтор дієслова обов'язково неприродним", "використовувати sim/não самостійно або з повтором залежно від потреби уточнення", "Повна коротка репліка може бути цілком природною.", "predicted-l1-transfer", "medium")
    ],
    ukrainian: "Українські «так» і «ні» дуже близькі до португальських sim і não за базовою функцією, тому тут можливий сильний позитивний перенос. Основна зона уваги — негативні питання та ситуації, де інтонація або контекст визначають, що саме підтверджується.",
    regional: "Моделі мінімальних відповідей залежать від розмовного контексту, інтонації та регістру. PT-BR і PT-PT мають спільну базову систему sim/não, але прагматичні переваги конкретних реплік можуть відрізнятися.",
    brPt: "Відповіді з повтором дієслова засвідчені в обох різновидах, але їхні взаємодії з частками та конкретними типами питань потребують окремого аналізу. У PT-BR досліджено також відповіді é/повтор é: залежно від послідовності розмови вони можуть лише слабко підтверджувати нову інформацію, тоді як повтор іншого дієслова виражає більш зобов’язувальне підтвердження. Не зводьте це до правила «Бразилія говорить X, Португалія Y».",
    sources: [
      { label: "Fundação Calouste Gulbenkian — Gramática do Português, Vol. III", url: GULBENKIAN_III },
      { label: "Dicionário Terminológico — Direção-Geral da Educação", url: DGE_DT },
      { label: "Mary A. Kato, Ana Maria Martins & Jairo Nunes — The Syntax of Portuguese, Chapter 7: Affirmation, Negation, and yes/no Questions and Answers", url: "https://www.cambridge.org/core/books/abs/syntax-of-portuguese/affirmation-negation-and-yesno-questions-and-answers/61259157C530EA23AD2B4869C1A8A044" },
      { label: "Responding to Polar Questions in Brazilian Portuguese: É-responses and repeats", url: "https://doi.org/10.1075/slsi.35.03har" }
    ]
  })
];
