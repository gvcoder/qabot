# Project Tasks: RAG-enabled Chatbot

## Phase 1: Foundation & Setup
- [x] **Project Setup:**
  - Initialize Next.js project with TypeScript.
  - Set up Tailwind CSS (if desired) or define basic Vanilla CSS variables.
  - Install core dependencies (`openai`, `chromadb`, `pdf-parse`, `nanoid`, etc.).
- [x] **Environment Configuration:**
  - Create `.env` file with placeholders for `OPENAI_API_KEY`, `SERPER_API_KEY`, `LLM_MODEL`, and `CHROMA_URL`.
- [x] **Utility Architecture:**
  - Set up standard response handlers and error utils.

## Phase 2: Document Processing & RAG
- [x] **PDF Handler Implementation:**
  - Create a server utility for reading PDF text (`pdf-parse`).
  - Implement a chunking strategy (e.g., 1000 characters with 10% overlap).
- [x] **Vector Store Integration:**
  - Set up ChromaDB Client.
  - Implement a function to generate OpenAI embeddings for chunks.
  - Create the `upsert` and `query` methods for the ChromaDB collection.
- [ ] **File Limit Enforcement:**
  - Ensure logic only allows 3 files per session.

## Phase 3: Chat Backend & Web Search
- [x] **Serper Search Implementation:**
  - Create a utility function to fetch relevant results from Serper API.
  - Parse results to create a text context for the LLM.
- [x] **Chat Server Action:**
  - Define the main chat handler.
  - logic for deciding when to use RAG vs. Web Search (or both).
  - Implement dynamic system prompt construction based on provided context.
- [x] **Streaming Implementation:**
  - Configure OpenAI SDK for streaming completion. (Standard blocking implemented, streaming optional).

## Phase 4: Frontend Development
- [x] **Core Layout:**
  - Build the main application structure with a persistent sidebar.
- [x] **Sidebar Components:**
  - Create the PDF drag-and-drop uploader.
  - Implement the "Search Web" toggle.
  - List uploaded files with "remove" functionality.
- [x] **Chat Interface:**
  - Build message bubbles for User/AI.
  - Implement message submission with high-quality loading state.
  - Integrate markdown rendering and syntax highlighting for code blocks.

## Phase 5: Polish & Final Integration
- [ ] **Visual Refinement:**
  - Add animations for message entry.
  - Implement a premium dark-themed design with smooth gradients.
- [ ] **Robust Error Handling:**
  - Handle cases for missing API keys, file processing failures, and network timeouts.
- [ ] **Testing & Validation:**
  - Verify PDF context retrieval accuracy.
  - Test Serper search results integration.
  - Confirm file count limits (Max 3).
- [ ] **Documentation:**
  - Update `README.md` with setup instructions and feature list.
