type ChatMessage = { role: "system" | "user"; content: string };

type ChatCompletion = {
  choices?: Array<{ message?: { content?: string } }>;
};

export async function requestChatJson<T>(messages: ChatMessage[]): Promise<T> {
  const apiUrl = process.env.AI_API_URL;
  const apiKey = process.env.AI_API_KEY;
  const model = process.env.AI_MODEL || "gpt-5.6-sol";

  if (!apiUrl || !apiKey) {
    throw new Error("AI 服务尚未配置");
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 45000);

  try {
    const response = await fetch(apiUrl, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model,
        messages,
        temperature: 0.35,
        response_format: { type: "json_object" }
      }),
      cache: "no-store",
      signal: controller.signal
    });

    if (!response.ok) {
      const detail = await response.text();
      throw new Error(`AI 服务返回 ${response.status}：${detail.slice(0, 100)}`);
    }

    const data = (await response.json()) as ChatCompletion;
    const content = data.choices?.[0]?.message?.content;
    if (!content) throw new Error("AI 未返回有效内容");

    const cleaned = content
      .trim()
      .replace(/^```(?:json)?\s*/i, "")
      .replace(/\s*```$/, "");
    return JSON.parse(cleaned) as T;
  } finally {
    clearTimeout(timeout);
  }
}
