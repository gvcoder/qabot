'use server';

import { nanoid } from 'nanoid';
import { Message, UploadedFile } from '@/lib/types';
import { openai } from '@/lib/openai';
import { queryVectorStore, addDocumentsToStore, clearStore, deleteFileFromStore } from '@/lib/vector-store';
import { searchWeb } from '@/lib/tavily';
import { extractTextFromPDF, splitTextIntoChunks } from '@/lib/pdf-processor';

export async function chatAction(
  messages: Message[],
  searchEnabled: boolean,
  hasFiles: boolean
) {
  if (!process.env.OPENAI_API_KEY) {
    return {
      id: nanoid(),
      role: 'assistant' as const,
      content: "⚠️ **API Key Missing**: Please set `OPENAI_API_KEY` in your `.env` file and restart the server.",
      createdAt: Date.now(),
    };
  }

  const lastMessage = messages[messages.length - 1].content;
  let context = "";

  // 1. Verify Tavily Key if search is requested
  if (searchEnabled && !process.env.TAVILY_API_KEY) {
    return {
      id: nanoid(),
      role: 'assistant' as const,
      content: "⚠️ **Web Search Key Missing**: Please set `TAVILY_API_KEY` in your `.env` file to enable internet access via Tavily.",
      createdAt: Date.now(),
    };
  }

  // 1. If files are present, retrieve context from ChromaDB
  if (hasFiles) {
    const ragContext = await queryVectorStore(lastMessage);
    if (ragContext) {
      context += `\n\nCONTEXT FROM UPLOADED DOCUMENTS:\n${ragContext}`;
    }
  }

  // 2. If search is enabled, retrieve context from Serper
  if (searchEnabled) {
    const searchContext = await searchWeb(lastMessage);
    if (searchContext) {
      context += `\n\nCONTEXT FROM WEB SEARCH:\n${searchContext}`;
    }
  }

  // 3. Prepare system prompt
  const systemPrompt = `You are QABot, an advanced AI Assistant with specialized access to the internet and local documents. 

IMPORTANT: Your internal knowledge cut-off is older. Use the "CONTEXT FROM WEB SEARCH" provided below to answer real-time or current queries. If the context is there, YOU HAVE ALREADY SEARCHED THE INTERNET. Do not claim you cannot search; instead, summarize the findings accurately from the context.

If "CONTEXT FROM UPLOADED DOCUMENTS" is provided, prioritize it for queries about the user's specific files.

Be concise, technical when needed, and always mention if your answer is based on the search results or local documents.

${context}`;

  // 4. Get response from OpenAI
  const response = await openai.chat.completions.create({
    model: process.env.LLM_MODEL || "gpt-4o",
    messages: [
      { role: "system", content: systemPrompt },
      ...messages.map(m => ({ role: m.role, content: m.content }))
    ],
  });

  const assistantMessage: Message = {
    id: nanoid(),
    role: 'assistant' as const,
    content: response.choices[0].message.content || "I'm sorry, I couldn't process that.",
    createdAt: Date.now(),
  };

  return assistantMessage;
}

export async function uploadAction(formData: FormData): Promise<UploadedFile> {
  if (!process.env.OPENAI_API_KEY) {
    throw new Error('Missing OPENAI_API_KEY in .env file');
  }

  const file = formData.get('file') as File;
  if (!file) throw new Error('No file provided');

  const fileId = nanoid();
  const fileName = file.name;
  const fileSize = file.size;

  try {
    const buffer = Buffer.from(await file.arrayBuffer());
    const text = await extractTextFromPDF(buffer);
    const chunks = splitTextIntoChunks(text, fileId, fileName);

    await addDocumentsToStore(chunks);

    return {
      id: fileId,
      name: fileName,
      size: fileSize,
      type: file.type,
      status: 'ready'
    };
  } catch (error) {
    console.error('Upload error:', error);
    const errorMessage = error instanceof Error ? error.message : 'Unknown error during upload';
    throw new Error(`Failed to process: ${errorMessage}`);
  }
}

export async function removeFileAction(fileId: string) {
  await deleteFileFromStore(fileId);
}

export async function clearAllFilesAction() {
  await clearStore();
}
