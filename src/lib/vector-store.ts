import { openai } from './openai';
import { Chunk } from './pdf-processor';

/**
 * A lightweight, in-memory vector store for "Simple and Efficient" RAG.
 * Since this application is intended for "one-time sessions", holding context in memory 
 * is highly efficient and requires zero external database setup.
 */

interface VectorItem {
  id: string;
  embedding: number[];
  text: string;
  metadata: any;
}

// Global "In-Memory" collection for the server session
let collection: VectorItem[] = [];

function dotProduct(a: number[], b: number[]) {
  return a.reduce((sum, val, i) => sum + val * b[i], 0);
}

function magnitude(a: number[]) {
  return Math.sqrt(a.reduce((sum, val) => sum + val * val, 0));
}

function cosineSimilarity(a: number[], b: number[]) {
  const magA = magnitude(a);
  const magB = magnitude(b);
  if (magA === 0 || magB === 0) return 0;
  return dotProduct(a, b) / (magA * magB);
}

export async function getEmbeddings(texts: string[]) {
  const response = await openai.embeddings.create({
    model: "text-embedding-3-small",
    input: texts,
  });

  return response.data.map(item => item.embedding);
}

export async function addDocumentsToStore(chunks: Chunk[]) {
  const texts = chunks.map(c => c.text);
  const embeddings = await getEmbeddings(texts);

  const newItems: VectorItem[] = chunks.map((chunk, i) => ({
    id: `${chunk.metadata.fileId}_${i}`,
    embedding: embeddings[i],
    text: chunk.text,
    metadata: chunk.metadata,
  }));

  collection = [...collection, ...newItems];
}

export async function queryVectorStore(query: string, nResults = 5) {
  if (collection.length === 0) return "";

  const queryEmbeddings = await getEmbeddings([query]);
  const queryEmbedding = queryEmbeddings[0];

  // Calculate similarities
  const scoredItems = collection.map(item => ({
    ...item,
    score: cosineSimilarity(queryEmbedding, item.embedding),
  }));

  // Sort by score and take top matches
  const topMatches = scoredItems
    .sort((a, b) => b.score - a.score)
    .slice(0, nResults);

  return topMatches.map(m => m.text).join('\n\n');
}

export async function deleteFileFromStore(fileId: string) {
  collection = collection.filter(item => item.metadata.fileId !== fileId);
}

export async function clearStore() {
  collection = [];
}
