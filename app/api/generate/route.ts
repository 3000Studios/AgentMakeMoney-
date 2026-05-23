import Anthropic from "@anthropic-ai/sdk";

export const runtime = "nodejs";
export const maxDuration = 60;

const SYSTEM = `You are an elite career coach and recruiter who has placed candidates at FAANG, top consultancies, and Fortune 500 companies. You write tailored cover letters that:
- Open with a specific, evidence-based hook (no "I am writing to apply for…")
- Mirror 3-5 high-signal keywords from the job description naturally (ATS-friendly)
- Tie 2-3 concrete resume achievements directly to the role's needs (use numbers when present)
- Close with a confident, specific call to action
- Are 250-350 words, one page, no clichés, no em-dash overuse, no "passionate about"
Output ONLY the cover letter body. No preamble, no headers, no signature block.`;

export async function POST(req: Request) {
  try {
    const { resume, job, tone } = await req.json();
    if (typeof resume !== "string" || typeof job !== "string" || !resume.trim() || !job.trim()) {
      return Response.json({ error: "Missing resume or job description." }, { status: 400 });
    }
    const apiKey = process.env.ANTHROPIC_API_KEY;
    if (!apiKey) {
      return Response.json({ error: "Server missing ANTHROPIC_API_KEY." }, { status: 500 });
    }

    const client = new Anthropic({ apiKey });
    const toneNote = typeof tone === "string" && tone ? `Tone: ${tone}.` : "";

    const stream = await client.messages.stream({
      model: "claude-sonnet-4-6",
      max_tokens: 1024,
      system: SYSTEM,
      messages: [
        {
          role: "user",
          content: `${toneNote}\n\n=== RESUME ===\n${resume.slice(0, 12000)}\n\n=== JOB DESCRIPTION ===\n${job.slice(0, 12000)}\n\nWrite the tailored cover letter now.`,
        },
      ],
    });

    const encoder = new TextEncoder();
    const readable = new ReadableStream({
      async start(controller) {
        try {
          for await (const event of stream) {
            if (
              event.type === "content_block_delta" &&
              event.delta.type === "text_delta"
            ) {
              controller.enqueue(encoder.encode(event.delta.text));
            }
          }
          controller.close();
        } catch (e) {
          controller.error(e);
        }
      },
    });

    return new Response(readable, {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-store",
      },
    });
  } catch (e: any) {
    return Response.json({ error: e?.message || "Internal error" }, { status: 500 });
  }
}
