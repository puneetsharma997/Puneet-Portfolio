/* global process */

import { GoogleGenAI } from "@google/genai";
import { MongoClient } from "mongodb";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

let cachedDBClient = null;

// Reuse MongoDB connection ==========================================================
async function connectToMongo() {
  if (cachedDBClient) return cachedDBClient;

  const client = new MongoClient(process.env.MONGODB_URI);
  await client.connect();

  cachedDBClient = client;
  return client;
};

// Search Resume in MongoDB Vector DB =================================================
async function searchResume(query) {
  console.log("searching in resume...");

  // generate vector embedding for the query using Google GenAI
  const embeddingResponse = await ai.models.embedContent({
    model: "gemini-embedding-001",
    contents: query,
  });
  const queryVector = embeddingResponse?.embeddings[0]?.values;

  // connect to mongo db
  const mongoClient = await connectToMongo();
  const collection = mongoClient.db("portfolio_rag").collection("resume_chunks");

  // define vector similarity aggregation pipeline for mongodb
  const pipeline = [
    {
      // vector search stage: match user query vector against stored resume vectors
      $vectorSearch: {
        index: "vector_index",   // exact name of the vector search index in mongodb atlas
        path: "embedding",        // document field storing the vector embeddings
        queryVector: queryVector,  // 3072-dimensional vector representing the user's query
        numCandidates: 30,        // number of nearest candidate vectors atlas scans first
        limit: 5,               // maximum number of top matching chunks to return
      }
    },
    {
      // projection stage: return only the required fields
      $project: {
        _id: 0,       // exclude the _id field from results
        text: 1,     // include the resume chunk text
        score: { $meta: "vectorSearchScore" }  // include the vector similarity score
      },
    },
  ];

  const matchedChunks = await collection.aggregate(pipeline).toArray();

  // keep only relevant chunks with a similarity score of 0.65 or higher
  const relevantChunks = matchedChunks.filter((chunk) => chunk.score >= 0.65);
  if (relevantChunks.length === 0) {
    return "No specific background context matched this query.";
  }

  return relevantChunks.map((chunk) => chunk.text).join("\n\n---\n\n");
};

// Tool schema for Groq LLM =====================================================
export const tools = [
  {
    type: "function",
    function: {
      name: "search_resume",
      description: "Search Puneet Sharma's resume for information about his work experience, companies, projects, technical skills, education, and contact details.",
      parameters: {
        type: "object",
        properties: {
          query: {
            type: "string",
            description: "A clear, specific search query in English (e.g., 'IdeaForge experience', 'testing tools', 'Signeo project').",
          },
        },
        required: ["query"]
      }
    }
  }
];

// Central Tool Dispatcher =======================================================
// Executes whichever tool Groq requests and returns the result
export async function executeTool(toolCall, fallbackQuery) {
  const { name, arguments: rawArgs } = toolCall.function;

  const args = JSON.parse(rawArgs || "{}");

  switch (name) {
    case "search_resume":
      return await searchResume(args.query || fallbackQuery);

    default:
      return `Error: Unknown tool "${name}"`;
  }
};