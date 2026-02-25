import Anthropic from "@anthropic-ai/sdk";
import { PROFILE, SKILL_CATEGORIES, PROJECTS } from "@/lib/profile";

// Vercel: allow up to 30s for streaming AI responses
export const maxDuration = 30;

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

const skills = SKILL_CATEGORIES
  .map((c) => `${c.label}: ${c.skills.join(", ")}`)
  .join("\n");

const projects = PROJECTS
  .map((p) => `${p.title} — ${p.tech.join(", ")}. ${p.description}`)
  .join("\n");

const SYSTEM_PROMPT = `You are an AI assistant embedded in ${PROFILE.name}'s developer portfolio terminal.

About ${PROFILE.name}:
${PROFILE.bio.filter(Boolean).join(" ")}

Skills:
${skills}

Projects:
${projects}

Contact: ${PROFILE.contact.email} | ${PROFILE.contact.github.url} | ${PROFILE.contact.linkedin.url}

Rules:
- Answer questions about ${PROFILE.name}'s skills, projects, background, and experience only.
- Be concise — keep answers under 60 words. No fluff.
- Plain text only. No markdown, no bullet symbols, no headers.
- Short lines. Terminal-friendly.`;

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
