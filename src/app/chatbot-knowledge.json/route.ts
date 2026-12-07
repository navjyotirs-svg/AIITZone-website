import { buildKnowledgeBase } from "@/lib/chatbot/knowledge";

// Emitted as a static file (out/chatbot-knowledge.json) by `next build`.
export const dynamic = "force-static";

export function GET() {
  return Response.json(buildKnowledgeBase());
}
