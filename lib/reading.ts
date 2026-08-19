import type { DrawnCard, QuestionType, Spread } from "./tarot";

export type CardInterpretation = {
  position: string;
  cardName: string;
  orientation: "upright" | "reversed";
  meaning: string;
};

export type Reading = {
  overview: string;
  cardReadings: CardInterpretation[];
  advice: string;
  reflection: string;
  caution: string;
};

export type ReadingContext = {
  question: string;
  questionType: QuestionType;
  spread: Spread;
  cards: DrawnCard[];
};

export function buildLocalReading(context: ReadingContext): Reading {
  const primary = context.cards[0];
  const tension = context.cards[1] ?? primary;
  const action = context.cards[context.cards.length - 1] ?? primary;
  const typeLabel = context.questionType.label;
  const names = context.cards.map((card) => card.name).join("、");

  return {
    overview: `围绕“${context.question}”，${context.spread.title}抽出的${context.cards.length}张牌（${names}）共同提示：先理解${primary.name}呈现的核心能量，再辨认当前的限制，最后把牌面线索转化为你能执行的现实行动。`, 
    cardReadings: context.cards.map((card) => ({
      position: card.position,
      cardName: card.name,
      orientation: card.orientation,
      meaning: `${orientationLabel(card.orientation)}的${card.name}落在“${card.position}”，重点是${joinWords(
        card.orientation === "upright" ? card.keywords : card.shadow
      )}。${card.essence}`
    })),
    advice: buildAdvice(typeLabel, primary, tension, action),
    reflection: `如果把问题缩小到今天可以做的一步，你最愿意先调整什么：${action.keywords[0]}，还是${tension.shadow[0]}？`,
    caution:
      "塔罗适合帮助你整理感受和看见盲点，但不应替代法律、医疗、财务或重大人生决定中的专业意见。"
  };
}

export function normalizeReading(value: unknown, fallback: Reading): Reading {
  if (!value || typeof value !== "object") {
    return fallback;
  }

  const source = value as Partial<Reading>;
  const cardReadings = Array.isArray(source.cardReadings)
    ? source.cardReadings
        .map((item) => {
          if (!item || typeof item !== "object") {
            return undefined;
          }
          const card = item as Partial<CardInterpretation>;
          if (
            typeof card.position !== "string" ||
            typeof card.cardName !== "string" ||
            typeof card.meaning !== "string"
          ) {
            return undefined;
          }
          return {
            position: card.position,
            cardName: card.cardName,
            orientation:
              card.orientation === "reversed" ? "reversed" : "upright",
            meaning: card.meaning
          };
        })
        .filter(Boolean)
    : fallback.cardReadings;

  return {
    overview:
      typeof source.overview === "string" && source.overview.trim()
        ? source.overview.trim()
        : fallback.overview,
    cardReadings:
      cardReadings.length === fallback.cardReadings.length
        ? (cardReadings as CardInterpretation[])
        : fallback.cardReadings,
    advice:
      typeof source.advice === "string" && source.advice.trim()
        ? source.advice.trim()
        : fallback.advice,
    reflection:
      typeof source.reflection === "string" && source.reflection.trim()
        ? source.reflection.trim()
        : fallback.reflection,
    caution:
      typeof source.caution === "string" && source.caution.trim()
        ? source.caution.trim()
        : fallback.caution
  };
}

function buildAdvice(
  typeLabel: string,
  primary: DrawnCard,
  tension: DrawnCard,
  action: DrawnCard
): string {
  return `针对${typeLabel}，先承认${primary.keywords[0]}正在影响你的判断，再检查${tension.shadow[0]}是否让你看不清事实。接下来 24 到 72 小时内，把${action.keywords[0]}变成一个具体动作，而不是继续停留在想象里。`;
}

function orientationLabel(orientation: "upright" | "reversed"): string {
  return orientation === "upright" ? "正位" : "逆位";
}

function joinWords(words: string[]): string {
  return words.join("、");
}
