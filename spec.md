# Specifications: RAG-enabled Chatbot

## 1. Project Goal
Build a modern, efficient, and fast-loading web application that functions as a Chatbot. It allows users to gain insights from uploaded PDF documents using Retrieval-Augmented Generation (RAG) or perform specialized web searches using the Serper API.

## 2. Target Users
End-users looking for quick answers from their local documents or the live web via an AI interface.

## 3. Product Vision
- **Simple and Efficient:** A clean "ChatGPT-style" interface that prioritizes speed and usability.
- **RAG Capability:** Users can upload up to 3 PDF files that are indexed in ChromaDB for context-aware querying.
- **General Knowledge:** The chatbot can handle general queries when no files are present.
- **Web-Augmented Chat:** Optional web search capability powered by Serper API for real-time data retrieval.

## 4. Feature Requirements

### 4.1 Chat Interface
- **Message History:** Interactive chat window displaying user messages and AI responses in a conversational format.
- **Markdown Support:** Responses should support markdown (lists, code blocks, bold text).
- **Streaming Responses:** (Recommended) Implement streaming for a more responsive user experience.

### 4.2 Document Management (RAG)
- **PDF Upload:** Max 3 files per session.
- **File Limit:** Suggested limit of 5-10MB per file for performance.
- **Vector Storage:** Documents are chunked and stored in ChromaDB using OpenAI embeddings.
- **Context Retrieval:** Queries are processed by retrieving the most relevant chunks from ChromaDB before sending to the LLM.

### 4.3 Web Search
- **Toggle switch:** A "Search Web" toggle in the UI.
- **Integration:** When enabled, the chatbot uses Serper API to fetch relevant web data to augment its answers.

### 4.4 Configuration (.env)
The application must support the following environment variables:
- `OPENAI_API_KEY`: For LLM and Embeddings.
- `SERPER_API_KEY`: For web search functionality.
- `LLM_MODEL`: Configuration for the specific LLM (e.g., `gpt-4o`, `gpt-3.5-turbo`).
- `CHROMA_URL`: Connection string for the ChromaDB instance. (e.g., `http://localhost:8000`)

## 5. Non-Functional Requirements
- **Performance:** Fast initial load and low latency in chat responses.
- **Security:** API keys must remain server-side and never be exposed to the client.
- **Scalability:** The architecture should allow for more files/storage in the future.
- **UX/UI:** Premium aesthetic using modern fonts, gradients, and a clean sidebar layout.

## 6. Technical Stack
- **Frontend/Backend:** Next.js (TypeScript).
- **Styling:** Vanilla CSS.
- **LLM/Embeddings:** OpenAI (via OpenAI Node.js SDK).
- **Vector Database:** ChromaDB (via `chromadb-js`).
- **Web Search:** Serper API.
