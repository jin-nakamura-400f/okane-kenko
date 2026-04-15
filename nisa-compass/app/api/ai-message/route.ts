import Anthropic from "@anthropic-ai/sdk";

const anthropic = new Anthropic();

export async function POST() {
  const holdings = [
    { name: "オルカン", change: -0.8 },
    { name: "S&P500", change: -1.2 },
    { name: "日経平均", change: +0.3 },
  ];

  const holdingsSummary = holdings
    .map((h) => `${h.name}(${h.change > 0 ? "+" : ""}${h.change}%)`)
    .join("、");

  const prompt = `以下のユーザーの保有銘柄と本日の市場状況を踏まえて、投資初心者に向けた「今日のひとこと」を生成してください。

保有銘柄: ${holdingsSummary}
本日の状況: オルカン-0.8%、S&P500-1.2%でやや下落、日経平均+0.3%で小幅上昇

ルール:
- 100文字以内
- 「〜ですね」「〜でしょう」など柔らかいトーン
- 下落時は「慌てなくて大丈夫」という安心感を必ず入れる
- 専門用語を使わない
- 絵文字を1〜2個使う
- 特定銘柄の売買は推奨しない`;

  const stream = anthropic.messages.stream({
    model: "claude-sonnet-4-20250514",
    max_tokens: 200,
    messages: [{ role: "user", content: prompt }],
  });

  const encoder = new TextEncoder();
  const readableStream = new ReadableStream({
    async start(controller) {
      for await (const event of stream) {
        if (
          event.type === "content_block_delta" &&
          event.delta.type === "text_delta"
        ) {
          controller.enqueue(encoder.encode(event.delta.text));
        }
      }
      controller.close();
    },
  });

  return new Response(readableStream, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Transfer-Encoding": "chunked",
    },
  });
}
