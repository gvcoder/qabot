'use client';

import React from 'react';
import Sidebar from '@/components/Sidebar';
import ChatInterface from '@/components/ChatInterface';
import { Message, UploadedFile } from '@/lib/types';
import { clearAllFilesAction } from './actions';

export default function Home() {
  const [files, setFiles] = React.useState<UploadedFile[]>([]);
  const [searchEnabled, setSearchEnabled] = React.useState(false);
  const [messages, setMessages] = React.useState<Message[]>([]);

  // Clear remote storage on fresh mount if needed, or handle session cleanup
  React.useEffect(() => {
    // Optional: clearAllFilesAction();
  }, []);

  return (
    <main>
      <Sidebar 
        files={files} 
        setFiles={setFiles} 
        searchEnabled={searchEnabled} 
        setSearchEnabled={setSearchEnabled} 
      />
      <ChatInterface 
        messages={messages} 
        setMessages={setMessages} 
        searchEnabled={searchEnabled} 
        hasFiles={files.length > 0} 
      />
    </main>
  );
}
