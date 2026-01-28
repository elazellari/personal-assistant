// app/api/agent/route.ts (App Router)
import { createAgent, tool } from "langchain";
import { ChatOpenAI } from "@langchain/openai";
import { NextRequest, NextResponse } from "next/server";
import * as z from "zod";

const searchTool = tool(
  ({ query }: { query: string }) => `Search results for "${query}": LangChain agent info.`,
  {
    name: "search",
    description: "Search current information online",
    schema: z.object({
      query: z.string().describe("Search query")
    })
  }
);

export async function POST(req: NextRequest) {
  try {
    const { messages } = await req.json();
    
    const model = new ChatOpenAI({
      model: "gpt-4o-mini",  // Tool-calling capable model
      temperature: 0
    });

    const agent = createAgent({
      model,
      tools: [searchTool],
      systemPrompt: "You are a helpful research assistant."
    });

    const result = await agent.invoke({ messages });
    
    return NextResponse.json({
      response: result.messages[result.messages.length - 1].content
    });
  } catch (error) {
    return NextResponse.json(
      { error: "Agent failed" },
      { status: 500 }
    );
  }
}