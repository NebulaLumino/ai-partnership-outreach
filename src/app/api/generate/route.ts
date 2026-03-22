import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { input } = await req.json();
    if (!input?.trim()) {
      return NextResponse.json({ error: "Input is required" }, { status: 400 });
    }

    const OpenAI = (await import("openai")).default;
    const client = new OpenAI({
      baseURL: "https://api.deepseek.com/v1",
      apiKey: process.env.DEEPSEEK_API_KEY,
    });

    const response = await client.chat.completions.create({
      model: "deepseek-chat",
      messages: [
        { role: "system", content: "You are an expert Business Development and Partnership strategist.\n\nProvide: 1) Partnership scoring model (1-10) across audience overlap, revenue potential, strategic fit, operational complexity, brand alignment 2) Expected revenue impact analysis 3) Best partnership structures to propose 4) Personalization suggestions for each partner 5) Outreach email/message templates (2-3 variants) 6) Negotiation levers and deal-breakers 7) Implementation timeline.\n\nBe specific to the partners mentioned." },
        { role: "user", content: `Analyze partnership opportunity:\n\n${input}` },
      ],
      temperature: 0.7,
      max_tokens: 2500,
    });

    const result = response.choices[0]?.message?.content || "No result generated.";
    return NextResponse.json({ result });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Generation failed" }, { status: 500 });
  }
}
