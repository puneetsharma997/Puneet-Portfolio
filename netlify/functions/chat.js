
import { getSystemPrompt } from "./utils/prompt.js";
import { stepCountIs, streamText } from "ai";
import { groq } from "@ai-sdk/groq";
import { agentTools } from "./utils/tools.js";

// cors headers
const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

// =======================================================================
// MAIN NETLIFY SERVERLESS FUNCTION HANDLER
export default async (req) => {
  // handle CORS preflight request
  if (req.method === "OPTIONS") {
    return new Response(null, {
      status: 204,
      headers: corsHeaders,
    });
  }

  // allow only POST requests
  if (req.method !== "POST") {
    return new Response(JSON.stringify({ error: "Method not allowed" }), {
      status: 405,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }

  try {
    const { message, history = [] } = await req.json();

    // reject empty or whitespace-only messages
    if (!message || message.trim() === "") {
      return new Response(JSON.stringify({ error: "Message is required" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // sanitize and cap conversation history to the last 6 messages to keep payloads small
    const safeHistory = Array.isArray(history)
      ? history.filter((msg) => (msg.role === "user" || msg.role === "assistant")
        && msg.content).slice(-6)
      : [];

    // run multi-step agentic stream with automatic tool execution
    const result = streamText({
      model: groq("openai/gpt-oss-120b"),
      instructions: getSystemPrompt(),
      messages: [...safeHistory, { role: "user", content: message }],
      tools: agentTools,
      stopWhen: stepCountIs(5), // allows up to 5 reasoning/tool steps automatically
      onError({ error }) {
        console.error("Stream Error:", error);
      },
    });

    // return plain text stream compatible with existing react reader
    const encodedStream = result.textStream.pipeThrough(new TextEncoderStream());

    return new Response(encodedStream, {
      headers: {
        ...corsHeaders,
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-cache",
      },
    });
  }
  catch (error) {
    console.error("Chat Function Error:", error);
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
};