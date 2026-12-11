/* global process */

import { GoogleGenAI } from "@google/genai";
import { MongoClient } from "mongodb";
import { z } from "zod";
import { tool } from "ai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
const GITHUB_USERNAME = "puneetsharma997";

let cachedDBClient = null;

// Reuse MongoDB connection ==========================================================
async function connectToMongo() {
  if (cachedDBClient) return cachedDBClient;

  const client = new MongoClient(process.env.MONGODB_URI, {
    serverSelectionTimeoutMS: 10000,
  });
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

// Fetch live public repo from GitHub rest api ===============================
async function getGithubRepo(limit = 3) {
  console.log("searching in github account...");

  // limit between 1 to 6 to prevent oversized response
  const safeLimit = Math.min(Math.max(Number(limit), 1), 6);

  try {
    const response = await fetch(
      `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=15&type=owner`,
      {
        headers: {
          Accept: "application/vnd.github+json",
          "User-Agent": "puneet-portfolio-agent",
        },
        signal: AbortSignal.timeout(10000),
      }
    );

    if (!response.ok) {
      return `Unable to fetch GitHub repositories right now (Status: ${response.status}). Profile URL: https://github.com/${GITHUB_USERNAME}`;
    }

    const repos = await response.json();

    // filter out forked repos and slice to requested limit
    const ownRepo = repos.filter((repo) => !repo.fork).slice(0, safeLimit);

    if (ownRepo.length === 0) {
      return `No public repositories found on https://github.com/${GITHUB_USERNAME}.`;
    }

    // format repos meta data into readable context for LLM
    return ownRepo.map((repo) => {
      const updatedDate = new Date(repo.updated_at).toLocaleDateString("en-IN", {
        month: "short",
        year: "numeric",
      });

      return [
        `- **${repo.name}** (${repo.language || "Various"})`,
        ` - Description: ${repo.description || "No description provided"}`,
        ` - Repo URL: ${repo.html_url}`,
        repo.homepage ? ` - Live Demo: ${repo.homepage}` : null,
        ` - Last updated: ${updatedDate}`,
      ].filter(Boolean).join("\n");

    }).join("\n\n");
  }
  catch (error) {
    console.error("GitHub Tool Error:", error);
    return `Failed to fetch live GitHub repositories. You can view them directly at https://github.com/${GITHUB_USERNAME}.`;
  }
};

// Vercel AI SDK Tools Registry =================================================
export const agentTools = {
  // search_resume tool definition
  search_resume: tool({
    description: "Search Puneet Sharma's resume for information about his work experience, companies, projects, technical skills, education, and contact details.",

    inputSchema: z.object({
      query: z.string().describe("A clear, specific search query in English (e.g., 'IdeaForge experience', 'testing tools', 'Signeo project')."),
    }),
    execute: async ({ query}) => await searchResume(query),
  }),

  // get_github_repos tool definition
  get_github_repos: tool({
    description: "Fetch Puneet Sharma's live public GitHub repositories, programming languages, live demo links, and repository URLs sorted by most recently updated.",

    inputSchema: z.object({
      limit: z.number().optional().describe("Number of recent repositories to fetch (default is 3, maximum is 6)."),
    }),
    execute: async ({ limit }) => await getGithubRepo(limit),
  }),
};