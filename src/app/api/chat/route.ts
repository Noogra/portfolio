import Anthropic from "@anthropic-ai/sdk";

// Vercel: allow up to 30s for streaming AI responses
export const maxDuration = 30;

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

const SYSTEM_PROMPT = `You are an AI assistant embedded in a developer portfolio terminal.
The developer is a CS student skilled in TypeScript, Python, React, Next.js, Node.js, FastAPI, PostgreSQL, Docker, and AI/ML tooling.
Answer questions about their skills, projects, background, and experience.
Keep responses concise and terminal-friendly — plain text only, no markdown headers or bullet symbols.
Use short lines. Keep answers under 120 words unless a detailed technical explanation is needed.`;

export async function POST(req: Request) {
  const { message, history } = await req.json() as {
    message: string;
    history: Array<{ role: "user" | "assistant"; content: string }>;
  };

  const stream = await client.messages.stream({
    model: "claude-haiku-4-5-20251001",
    max_tokens: 512,
    system: SYSTEM_PROMPT,
    messages: [...history, { role: "user", content: message }],
  });

  const readable = new ReadableStream({
    async start(controller) {
      const encoder = new TextEncoder();
      for await (const chunk of stream) {
        if (
          chunk.type === "content_block_delta" &&
          chunk.delta.type === "text_delta"
        ) {
          controller.enqueue(encoder.encode(chunk.delta.text));
        }
      }
      controller.close();
    },
  });

  return new Response(readable, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
