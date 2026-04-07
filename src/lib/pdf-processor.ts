// @ts-ignore
import pdf from 'pdf-parse-fork';

export interface Chunk {
  text: string;
  metadata: {
    page: number;
    fileId: string;
    fileName: string;
  };
}

export async function extractTextFromPDF(buffer: Buffer): Promise<string> {
  try {
    // pdf-parse-fork behaves exactly like the original but with zero test-data side effects.
    const data = await pdf(buffer);
    return data.text;
  } catch (error) {
    console.error('Error parsing PDF:', error);
    throw new Error('Failed to parse PDF document');
  }
}

export function splitTextIntoChunks(
  text: string, 
  fileId: string, 
  fileName: string,
  chunkSize = 1000, 
  overlap = 100
): Chunk[] {
  const chunks: Chunk[] = [];
  let start = 0;

  // Clean up text: remove multiple spaces, extra newlines
  const cleanText = text.replace(/\s+/g, ' ').trim();

  while (start < cleanText.length) {
    const end = Math.min(start + chunkSize, cleanText.length);
    const chunkText = cleanText.substring(start, end);
    
    chunks.push({
      text: chunkText,
      metadata: {
        page: 0, 
        fileId,
        fileName
      }
    });

    start += chunkSize - overlap;
  }

  return chunks;
}
