/* global process */

import Groq from "groq-sdk";
import { getSystemPrompt } from "./utils/prompt.js";
import { executeTool, tools } from "./utils/tools.js";

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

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

    // Build the full message array combining system instructions, recent history, and current query
    const conversationMessages = [
      {
        role: "system",
        content: getSystemPrompt()
      },
      ...safeHistory,
      {
        role: "user",
        content: message,
      }
    ];

    // initial LLM call to decide whether to reply directly or invoke a tool
    const initialResponse = await groq.chat.completions.create({
      model: "openai/gpt-oss-120b",
      messages: conversationMessages,
      tools: tools,
      tool_choice: "auto",
    });

    const responseMsg = initialResponse?.choices[0]?.message;

    // return the response directly if no tool calls were requested
    if (!responseMsg?.tool_calls || responseMsg?.tool_calls?.length === 0) {
      return new Response(responseMsg.content || "", {
        headers: {
          ...corsHeaders,
          "Content-Type": "text/plain; charset=utf-8",
          "Cache-Control": "no-cache",
        }
      })
    }

    // execute requested tool calls and append their results to the conversation context
    conversationMessages.push(responseMsg);
    for (const toolCall of responseMsg.tool_calls) {
      const toolResult = await executeTool(toolCall, message);

      conversationMessages.push({
        role: "tool",
        tool_call_id: toolCall.id,
        name: toolCall.function.name,
        content: toolResult,
      });
    }

    // stream the final LLM response using the retrieved tool data
    const stream = await groq.chat.completions.create({
      model: "openai/gpt-oss-120b",
      messages: conversationMessages,
      stream: true,
    });

    // encoder to convert string tokens into UTF-8 byte chunks
    const textEncoder = new TextEncoder();

    // create a ReadableStream to deliver tokens to the client in real time
    const readableStream = new ReadableStream({
      async start(controller) {

        // read each streamed token chunk from Groq
        for await (const chunk of stream) {
          const content = chunk?.choices[0]?.delta?.content || "";
          if (content) {
            // encode and push the token chunk into the response stream
            controller.enqueue(textEncoder.encode(content));
          }
        }

        // close the stream cleanly once all tokens have been sent
        controller.close();
      }
    });

    // return the streaming response to the browser
    return new Response(readableStream, {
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
// ================================================================================