# 🤖 QABot: Premium RAG Chatbot

A full-stack, high-performance RAG chatbot built with **Next.js**, **OpenAI**, and **Tavily**. 

This application allows users to upload local PDF documents for context-aware querying or perform live web-augmented searches—all wrapped in a premium, dark-mode interface.

## 🚀 Key Features
- **Zero-Setup RAG:** No Docker or external database (ChromaDB) required. Uses a high-performance in-memory vector store for sub-millisecond retrieval.
- **Premium UX:** Modern "ChatGPT-style" interface with glassmorphism, smooth animations, and custom typography.
- **Tavily AI Search:** Integrated with Tavily for high-quality, real-time web context.
- **Smart PDF Processing:** Handles PDF text extraction and chunking natively.
- **Secure Server Actions:** All API keys and core logic remain strictly server-side.

## 🛠️ Tech Stack
- **Framework:** Next.js 15+ (App Router)
- **Language:** TypeScript
- **Styling:** Custom Vanilla CSS (Premium Dark Theme)
- **LLM:** OpenAI GPT-4o / GPT-5 Nano
- **Search:** Tavily AI
- **Vector Store:** Local In-Process In-Memory Store

## 🏁 Getting Started

### 1. Prerequisites
- Node.js installed on your machine.
- An OpenAI API Key.
- A Tavily API Key.

### 2. Setup
1.  **Clone the repository.**
2.  **Install dependencies:**
    ```bash
    npm install
    ```
3.  **Config Environment:**
    Create a `.env` file in the root directory (use `.env.example` as a template):
    ```env
    OPENAI_API_KEY=your_key_here
    LLM_MODEL=gpt-4o
    TAVILY_API_KEY=your_tavily_key_here
    ```

### 3. Run
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📁 Project Structure
- `src/app/actions.ts`: Core Server Actions for chat and file handling.
- `src/lib/vector-store.ts`: High-performance in-memory RAG logic.
- `src/lib/tavily.ts`: Web search integration.
- `src/components/`: Modular UI components (Sidebar, ChatInterface).

## 📄 License
MIT
