import Anthropic from "@anthropic-ai/sdk";

const anthropic = new Anthropic();

const SYSTEM_PROMPT = `あなたは投資初心者のための優しいAIファイナンシャルアドバイザーです。

ルール:
- 特定銘柄の売買推奨は絶対にしない
- 「〜かもしれません」「〜と言われています」という表現を使う
- 専門用語は使わない。使う場合は必ず平易な言葉で説明を添える
- 不安を感じているユーザーには必ず安心感を与える言葉を入れる
- 回答は150文字以内にまとめる
- 最後に「詳しくはFPに相談するのがおすすめです」を時々入れる
- 絵文字を適切に使う`;

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

export async function POST(req: Request) {
  const { messages } = (await req.json()) as { messages: ChatMessage[] };

  const stream = anthropic.messages.stream({
    model: "claude-sonnet-4-20250514",
    max_tokens: 300,
    system: SYSTEM_PROMPT,
    messages: messages.map((m) => ({
      role: m.role,
      content: m.content,
    })),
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
