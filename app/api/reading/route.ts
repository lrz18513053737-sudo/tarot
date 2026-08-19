import { NextResponse } from "next/server";
import { requestChatJson } from "../../../lib/ai";
import { buildLocalReading, normalizeReading, type Reading } from "../../../lib/reading";
import { getQuestionType, TAROT_DECK, type DrawnCard, type Spread } from "../../../lib/tarot";

export const runtime = "nodejs";

type ReadingBody = {
  question?: unknown;
  questionType?: unknown;
  depth?: unknown;
  spread?: { title?: unknown; positions?: unknown };
  cards?: unknown;
};

type ApiResult = { mode: "ai" | "local"; notice?: string; reading: Reading };

export async function POST(request: Request) {
  let body: ReadingBody;
  try {
    body = (await request.json()) as ReadingBody;
  } catch {
    return NextResponse.json({ error: "请求格式不正确。" }, { status: 400 });
  }

  const question = typeof body.question === "string" ? body.question.trim() : "";
  const questionType = getQuestionType(body.questionType);
  const title = typeof body.spread?.title === "string" ? body.spread.title.trim() : "塔罗牌阵";
  const positions = Array.isArray(body.spread?.positions)
    ? body.spread.positions.filter((item): item is string => typeof item === "string")
    : [];
  const cards = normalizeCards(body.cards, positions);

  if (!questionType || question.length < 4 || question.length > 240) {
    return NextResponse.json({ error: "问题无效，请返回上一步重新校验。" }, { status: 400 });
  }
  if (![1, 3, 10].includes(cards.length) || cards.length !== positions.length) {
    return NextResponse.json({ error: "牌阵数据不完整，请重新抽牌。" }, { status: 400 });
  }

  const spread: Spread = {
    id: questionType.id,
    title,
    subtitle: "根据所选问题类型与占卜深度生成",
    positions: (positions.length === 3 ? positions : [positions[0], positions[1] || positions[0], positions[2] || positions[0]]) as [string, string, string]
  };
  const fallback = buildLocalReading({ question, questionType, spread, cards });

  try {
    const ai = await requestChatJson<Reading>([
      {
        role: "system",
        content: `你是一位成熟、克制且有洞察力的中文塔罗解读师。塔罗用于整理感受与发现盲点，不做确定预言，不制造恐惧，不承诺医疗、法律、财务或重大人生结果。必须结合每张牌的牌位、正逆位、关键词与用户问题，避免套话。只返回 JSON：{"overview":"3至5句话的整体脉络","cardReadings":[{"position":"牌位","cardName":"牌名","orientation":"upright或reversed","meaning":"结合问题的具体解读"}],"advice":"1至3条可执行建议，以自然段表达","reflection":"一个值得用户继续思考的问题","caution":"简短理性提醒"}。cardReadings 数量和输入牌数完全一致。`
      },
      {
        role: "user",
        content: JSON.stringify({
          question,
          questionType: questionType.label,
          spread: { title, positions },
          cards: cards.map((card) => ({
            position: card.position,
            name: card.name,
            englishName: card.nameEn,
            orientation: card.orientation,
            keywords: card.orientation === "upright" ? card.keywords : card.shadow,
            essence: card.essence
          }))
        })
      }
    ]);
    return NextResponse.json<ApiResult>({ mode: "ai", reading: normalizeReading(ai, fallback) });
  } catch (error) {
    const reason = error instanceof Error ? error.message : "AI 服务暂时不可用";
    return NextResponse.json<ApiResult>({
      mode: "local",
      notice: `${reason}，已自动切换为本地基础解读。`,
      reading: fallback
    });
  }
}

function normalizeCards(value: unknown, positions: string[]): DrawnCard[] {
  if (!Array.isArray(value)) return [];
  const deck = new Map(TAROT_DECK.map((card) => [card.id, card]));
  const seen = new Set<string>();
  const result: DrawnCard[] = [];
  for (let index = 0; index < value.length; index += 1) {
    const raw = value[index] as { id?: unknown; orientation?: unknown; position?: unknown };
    if (!raw || typeof raw.id !== "string" || seen.has(raw.id)) return [];
    const base = deck.get(raw.id);
    if (!base) return [];
    const position = typeof raw.position === "string" ? raw.position : positions[index];
    if (!position || position !== positions[index]) return [];
    seen.add(raw.id);
    result.push({ ...base, orientation: raw.orientation === "reversed" ? "reversed" : "upright", position });
  }
  return result;
}
