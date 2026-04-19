import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

function getClient() {
  return new OpenAI({
    baseURL: "https://api.deepseek.com/v1",
    apiKey: process.env.OPENAI_API_KEY ?? "sk-dummy",
  });
}

export async function POST(req: NextRequest) {
  try {
    const { country, interviewContext, documents } = await req.json();

    const prompt = `You are an AI immigration interview simulation trainer. Help users practice for their ${interviewContext} at ${country} immigration.

Details:
- Destination Country: ${country}
- Interview Context: ${interviewContext}
- Supporting Documents: ${documents}

Provide a comprehensive simulation:
1. 10 most common ${interviewContext} interview questions at ${country} border/visa office with ideal answer structures
2. Follow-up questions that officers typically ask based on your answers
3. Red flag answers that lead to denial (things to absolutely avoid saying)
4. Confident body language and tone tips for the interview
5. What documents to have ready and how to present them without being asked
6. Cultural context differences — how ${country} immigration officers differ from others
7. Scenario-based practice: walk through 3 common situations (new job, family visit, returning resident)
8. Questions to ask the officer that show preparation without being confrontational

Format with Q&A pairs, bold the "avoid" answers, and use numbered lists.`;

    const client = getClient();
    const completion = await client.chat.completions.create({
      model: "deepseek-chat",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.7,
      max_tokens: 1200,
    });

    return NextResponse.json({ result: completion.choices[0].message.content });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
