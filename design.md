# Architecture & Design: RAG-enabled Chatbot

## 1. System Overview
The application follows a full-stack Next.js architecture, utilizing **Server Actions** for secure API communication and **Direct Client-side UI Rendering** for a smooth user experience.

## 2. Architecture Diagram

```mermaid
graph TD
    A[End User] -->|Browses| B[Next.js UI]
    B -->|Upload PDF| C[Upload Server Action]
    C -->|Chunk & Embed| D[OpenAI Embeddings]
    D -->|Store| E[ChromaDB Client]

    A -->|User Query| F[Chat Server Action]
    F -->|Retrieval| E
    F -->|Optional: Web Search| G[Serper API]
    F -->|Augmentation| H[Next.js Backend Context Builder]
    H -->|Prompt + Context| I[OpenAI Chat Completion API]
    I -->|Response Streaming| B
```

## 3. Component Breakdown

### 3.1 Frontend (Client Components)
- **Layout:** A two-pane layout (Sidebar + Main Chat).
- **Sidebar:**
  - File uploader (Max 3 PDFs).
  - List of uploaded files with status (Indexing, Uploaded).
  - Search toggle.
- **Chat Window:**
  - Message bubble list.
  - Markdown renderer.
  - User input with auto-expanding textarea.

### 3.2 Backend (Server Components/Actions)
- **PDF Processor:**
  - Uses `pdf-parse` or similar for text extraction.
  - Implements recursive character text splitting for chunking.
- **RAG Handler:**
  - Interfaces with ChromaDB for similarity search.
  - Performs retrieval based on the current user query.
- **Search Handler:**
  - Fetches and parses results from Serper API when the toggle is active.
- **LLM Handler:**
  - Manages the interaction with OpenAI, including system prompts and context injection.

## 4. UI/UX Design

### 4.1 Visual Style
- **Aesthetic:** Modern, dark-mode focused with subtle glassmorphism effects.
- **Color Palette:**
  - Background: Deep Charcoal (`#121212`).
  - Accents: Electric Blue (`#3B82F6`) and Vibrant Teal (`#14B8A6`).
- **Typography:** Using "Inter" or "Roboto" for high readability.

### 4.2 Interactive Patterns
- **Hover effects:** Subtle glow for sidebar items and search toggle.
- **Transitions:** Smooth fade-in for new messages.
- **Responsive Layout:** Sidebar collapses on mobile for a single-column view.

## 5. Security & Data Integrity
- **One-time session:** Data is stored in ChromaDB in a temporary collection that can be cleared on session end (or when user clicks "Clear All").
- **API Safety:** All OpenAI and Serper requests are handled in Server Actions to ensure API keys remain hidden.
- **Input Validation:** Enforces strict limits on PDF size and quantity on the server.
