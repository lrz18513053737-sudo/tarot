import { NextResponse } from "next/server";
import { requestChatJson } from "../../../lib/ai";
import { getQuestionType, type QuestionTypeId } from "../../../lib/tarot";

export const runtime = "nodejs";

type ValidationResult = {
  valid: boolean;
  reason: string;
  suggestion?: string;
  normalizedQuestion?: string;
  mode: "ai" | "local";
};

const CATEGORY_GUIDE: Record<QuestionTypeId, string> = {
  trend: "发展趋势：询问某件具体事情在一段时间中的过去、现在和未来走向",
  action: "行动决策：询问面对某一明确局面应该如何推进、应对或改善",
  love: "感情关系：询问自己、另一位明确对象以及双方关系的状态",
  choice: "二选一：必须明确写出选择A和选择B两个可比较选项",
  self: "自我困惑：询问反复情绪、内在卡点、行为模式或深层原因"
};

export async function POST(request: Request) {
  let body: { question?: unknown; questionType?: unknown };
  try {
    body = (await request.json()) as typeof body;
  } catch {
    return NextResponse.json({ error: "请求格式不正确。" }, { status: 400 });
  }

  const question = typeof body.question === "string" ? body.question.trim() : "";
  const questionType = getQuestionType(body.questionType);
  if (!questionType) return NextResponse.json({ error: "请先选择问题类型。" }, { status: 400 });
  if (question.length < 4 || question.length > 240) {
    return NextResponse.json<ValidationResult>({
      valid: false,
      reason: question.length < 4 ? "问题信息太少，无法判断你的真实意图。" : "问题超过 240 字，请缩小到一个核心问题。",
      suggestion: "写清楚具体对象、当前情境以及你真正想了解的部分。",
      mode: "local"
    });
  }

  const obvious = localValidate(questionType.id, question);
  if (!obvious.valid) return NextResponse.json(obvious);

  try {
    const ai = await requestChatJson<Omit<ValidationResult, "mode">>([
      {
        role: "system",
        content: `你是塔罗网站的问题校验器，不负责占卜。严格判断用户输入是否为有意义、可理解、信息基本充分的问题，并且是否符合所选类别。拒绝随机字符、重复字符、无意义口号、纯测试输入、违法伤害请求、要求确定预测死亡/疾病/彩票号码的问题。不要因为语法不完美而拒绝正常问题。只返回 JSON：{"valid":boolean,"reason":"简洁原因","suggestion":"如何修改，可为空","normalizedQuestion":"仅在有效时润色但不改变原意"}。类别定义：${CATEGORY_GUIDE[questionType.id]}`
      },
      { role: "user", content: JSON.stringify({ category: questionType.label, question }) }
    ]);
    return NextResponse.json<ValidationResult>({
      valid: Boolean(ai.valid),
      reason: ai.reason || (ai.valid ? "问题清晰且与所选类型一致。" : "问题暂不符合抽牌条件。"),
      suggestion: ai.suggestion,
      normalizedQuestion: ai.valid ? ai.normalizedQuestion || question : undefined,
      mode: "ai"
    });
  } catch {
    return NextResponse.json(obvious);
  }
}

function localValidate(type: QuestionTypeId, question: string): ValidationResult {
  const compact = question.replace(/\s/g, "");
  const unique = new Set(compact).size;
  const junk = /^(测试|不知道|随便|无所谓|哈哈+|呵呵+|啊+|额+|123+|abc+|asdf+|qwer+)[？?！!。.]*$/i;
  if (junk.test(compact) || unique <= 2 || !/[\u4e00-\u9fffA-Za-z]/.test(compact)) {
    return { valid: false, reason: "输入内容缺少可识别的真实问题，暂时不能抽牌。", suggestion: "请描述一个正在发生的具体情境，以及你想了解什么。", mode: "local" };
  }
  if (/(彩票|中奖号码|死亡时间|什么时候死|确诊|治好|违法|伤害别人)/.test(question)) {
    return { valid: false, reason: "该问题不适合通过塔罗进行判断。", suggestion: "请改为关注你能采取的现实行动；医疗、法律或安全问题应咨询专业人士。", mode: "local" };
  }
  if (type === "choice" && !/(A|Ｂ|B|选项|还是|或者|与|和).*(A|B|选择|方案|机会)/i.test(question)) {
    return { valid: false, reason: "二选一问题没有清楚写出两个可比较的选项。", suggestion: "请使用“选择 A……，还是选择 B……”的形式重新输入。", mode: "local" };
  }
  const hints: Record<QuestionTypeId, RegExp> = {
    trend: /(发展|未来|过去|现在|趋势|走向|接下来|之后|会不会|如何变化)/,
    action: /(应该|如何|怎么|行动|推进|改善|解决|应对|建议|决定)/,
    love: /(感情|关系|对方|他|她|伴侣|恋爱|复合|暧昧|我们)/,
    choice: /(A|B|还是|二选一|选项|选择|方案)/i,
    self: /(自己|内心|困惑|焦虑|情绪|原因|为什么|卡住|模式|成长)/
  };
  if (!hints[type].test(question)) {
    return { valid: false, reason: `问题内容与“${getQuestionType(type)?.label}”类型不够匹配。`, suggestion: `请按“${CATEGORY_GUIDE[type]}”重新组织问题，或改选更合适的类型。`, mode: "local" };
  }
  return { valid: true, reason: "问题清晰且与所选类型一致。", suggestion: "抽牌前可默念问题一次，并把注意力放在你能够理解和行动的部分。", normalizedQuestion: question, mode: "local" };
}
