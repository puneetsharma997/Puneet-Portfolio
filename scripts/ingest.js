/* global process */

import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { MongoClient } from "mongodb";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

// convert file url path into a valid file path string
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const MONGODB_URI = process.env.MONGODB_URI;
const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

// prevent script execution if keys are missing
if (!MONGODB_URI || !GEMINI_API_KEY) {
  console.error("❌ MONGODB_URI ya GEMINI_API_KEY .env me missing hai!");
  process.exit(1);
}

const ai = new GoogleGenAI({ apiKey: GEMINI_API_KEY });
const mongoClient = new MongoClient(MONGODB_URI);

// function to split markdown file on the basis of "##" heading
function splitMarkdownBySections(markdownText) {
  return markdownText
    .split(/\n(?=## )/)
    .map((section) => section.trim())
    .filter((section) => section.length > 0);
}

// main async workflow function executing the entire ingestion pipeline
async function runIngestion() {
  try {
    console.log("📄 Reading RESUME.md file...");

    // construct absolute path to the md file
    const mdPath = path.join(__dirname, "RESUME.md");

    // check if md file exists
    if (!fs.existsSync(mdPath)) {
      console.error("❌ RESUME.md file not found in the current directory!");
      process.exit(1);
    }

    // read the md file
    const markdownContent = fs.readFileSync(mdPath, "utf-8");
    console.log(`✅ RESUME.md read successfully! Total chars: ${markdownContent.length}`);

    // section based chunking
    const chunks = splitMarkdownBySections(markdownContent);
    console.log(`🧩 Total ${chunks.length} chunks/sections identified from resume.`);

    console.log("🔗 Connecting to MongoDB Atlas...");
    await mongoClient.connect();
    const db = mongoClient.db("portfolio_rag");
    const collection = db.collection("resume_chunks");

    // remove any existing records to prevent duplicate chunks on re-runs
    await collection.deleteMany({});
    console.log("🧹 Cleaned old chunks from collection.");

    console.log("🤖 Generating embeddings with Gemini...");
    const documents = [];

    // iterate through each text chunk sequentially
    for (let i = 0; i < chunks.length; i++) {
      const chunk = chunks[i];

      // request gemini api to generate numerical vector embeddings for the chunk
      const response = await ai.models.embedContent({
        model: "gemini-embedding-001",
        contents: chunk,
      });

      // extract the embedding vector from the response
      const embeddingValues = response?.embeddings[0]?.values;

      // construct the database document combining plain text, vector values, and metadata
      documents.push({
        text: chunk,                   // original text segment to feed the LLM later
        embedding: embeddingValues,  // mathematical vector representation for similarity search
        chunkIndex: i,               // sequential index preserving document order
        source: "RESUME.md",       // metadata tag indicating the data origin
        createdAt: new Date(),      // timestamp indicating when the chunk was indexed
      });

      console.log(` - Chunk ${i + 1}/${chunks.length} embedded.`);
    }

    console.log("💾 Inserting chunks with vectors into MongoDB...");
    await collection.insertMany(documents);
    console.log("🎉 SUCCESS! Data has been uploaded on mongodb.");
  }

  catch (error) {
    console.error("❌ Error during ingestion:", error);
  }

  finally {
    await mongoClient.close();
  }
}

runIngestion();