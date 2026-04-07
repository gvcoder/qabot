export type Role = 'user' | 'assistant' | 'system';

export interface Message {
  id: string;
  role: Role;
  content: string;
  createdAt: number;
}

export interface ChatSession {
  messages: Message[];
  files: UploadedFile[];
  searchEnabled: boolean;
}

export interface UploadedFile {
  id: string;
  name: string;
  size: number;
  type: string;
  status: 'uploading' | 'indexing' | 'ready' | 'error';
}

export interface SearchResult {
  title: string;
  link: string;
  snippet: string;
}
