# Puneet Sharma - Developer Portfolio & Agentic RAG Assistant

Personal developer portfolio built with **React**, **Vite**, **Sass**, and **Framer Motion**, featuring an embedded **Agentic RAG AI Assistant** powered by the **Vercel AI SDK**, **Groq**, **MongoDB Atlas Vector Search**, and **real-time NDJSON streaming**.

🔗 **Live Demo:** [puneet-sharma.netlify.app](https://puneet-sharma.netlify.app/)

---

## Key Features

- **Agentic RAG Chatbot:** Autonomous AI assistant embedded directly into the portfolio that answers questions about my experience, skills, and projects without hallucinating.
- **Multi-Step Tool Calling:** Uses Vercel AI SDK (`streamText` + `stepCountIs(5)`) to dynamically invoke tools based on user intent:
  - `search_resume` — Runs semantic vector search against resume chunks stored in MongoDB Atlas.
  - `get_github_repos` — Fetches live public repository details and links via the GitHub REST API.
- **Live Agent Status UI (NDJSON Streaming):** Streams structured newline-delimited JSON events (`status` and `text`) from a Netlify Serverless Function, displaying real-time tool execution updates (*"Searching resume..."*, *"Fetching GitHub repos..."*) before streaming the final markdown response token by token.
- **Automated Ingestion Pipeline:** Custom Node.js script that splits `RESUME.md` by section headings, generates embeddings with Gemini (`gemini-embedding-001`), and indexes them into MongoDB Atlas.
- **Interactive Frontend:** Smooth animations with Framer Motion, Lottie illustrations, parallax background effects, responsive layout, and direct LinkedIn & Gmail contact integration.

---

## Architecture Overview

```text
User Query (React Chat UI)
        │
        ▼  POST /.netlify/functions/chat
Netlify Serverless Function (Vercel AI SDK + Groq)
        │
        ├──► Tool: search_resume ──► Gemini Embeddings ──► MongoDB Atlas Vector Search
        │
        ├──► Tool: get_github_repos ──► GitHub REST API
        │
        ▼  NDJSON Stream ({ type: "status" } & { type: "text" })
React Frontend (Buffered Stream Parser + ReactMarkdown)