/* global process */

import { MongoClient } from "mongodb";
import { GoogleGenAI } from "@google/genai";
import Groq from "groq-sdk";
import { getSystemPrompt } from "./prompt.js";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

let cachedDBClient = null;

// cors headers
const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

// function to reuse mongo db connection
async function connectToMongo() {
  if (cachedDBClient) return cachedDBClient;

  const client = new MongoClient(process.env.MONGODB_URI);
  await client.connect();

  cachedDBClient = client;
  return client;
}

// netlify serverless function handler
export default async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, {
      status: 204,
      headers: corsHeaders,
    });
  }

  if (req.method !== "POST") {
    return new Response(JSON.stringify({ error: "Method not allowed" }), {
      status: 405,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }

  try {
    const { message } = await req.json();

    // validate empty message
    if (!message || message.trim() === "") {
      return new Response(JSON.stringify({ error: "Message is required" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // generate vector embedding for the message using google gen ai
    const embeddingResponse = await ai.models.embedContent({
      model: "gemini-embedding-001",
      contents: message,
    });

    const queryVector = embeddingResponse?.embeddings[0]?.values;

    // connect db
    const mongoClient = await connectToMongo();
    const collection = mongoClient.db("portfolio_rag").collection("resume_chunks");

    // define vector similarity aggregation pipeline for mongodb
    const pipeline = [
      {
        // vector search stage - match user query vector with resume vectors
        $vectorSearch: {
          index: "vector_index",    // mongodb atlas par banaye gaye index ka exact naam
          path: "embedding",        // collection ke document mein kis field mein vector hai
          queryVector: queryVector,  // user ke sawaal ka 3072 numbers wala vector
          numCandidates: 30,        // atlas pehle 30 nearest vectors scan karega
          limit: 5,
        }
      },
      {
        // projection stage: only pick required fields
        $project: {
          _id: 0,             // remove _id field from the result
          text: 1,            // retain the text from resume chunk
          score: { $meta: "vectorSearchScore" }  // include the similarity score in the result
        },
      },
    ];

    const matchedChunks = await collection.aggregate(pipeline).toArray();

    const contextText = matchedChunks.map((chunk) => chunk.text).join("\n\n---\n\n");

    // send context and prompt to groq llm
    const stream = await groq.chat.completions.create({
      model: "openai/gpt-oss-120b",
      messages: [
        {
          role: "system",
          content: getSystemPrompt(contextText),
        },
        {
          role: "user",
          content: message,
        },
      ],
      stream: true,
    });

    // convert string characters to binary bytes
    const textEncoder = new TextEncoder();

    // readableStream banate hain taaki browser ko token-by-token stream mil sake
    const readableStream = new ReadableStream({
      async start(controller) {

        // iterate every new token chunk from groq
        for await (const chunk of stream) {
          const content = chunk?.choices[0]?.delta?.content || "";
          if (content) {
            // token ko binary format mein pack karke stream pipe mein bhej do
            controller.enqueue(textEncoder.encode(content));
          }
        }

        // poora answer khatam hote hi stream pipeline safely close kar do
        controller.close();
      }
    });

    // send the readableStream as response to the browser
    return new Response(readableStream, {
      headers: {
        ...corsHeaders,
        "Content-Type": "text/plain; charset=utf-8", // Plain text stream format
        "Cache-Control": "no-cache",  // Browser ko cache karne se rokta hai taaki real-time data dikhe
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