'use client';

import React from 'react';
import { Upload, X, FileText, Search, Loader2 } from 'lucide-react';
import { UploadedFile } from '@/lib/types';
import { formatBytes } from '@/lib/utils';
import { uploadAction, removeFileAction } from '@/app/actions';

interface SidebarProps {
  files: UploadedFile[];
  setFiles: React.Dispatch<React.SetStateAction<UploadedFile[]>>;
  searchEnabled: boolean;
  setSearchEnabled: (val: boolean) => void;
}

export default function Sidebar({ files, setFiles, searchEnabled, setSearchEnabled }: SidebarProps) {
  const [isUploading, setIsUploading] = React.useState(false);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (files.length >= 3) {
      alert('Maximum 3 files allowed');
      return;
    }

    setIsUploading(true);
    try {
      const formData = new FormData();
      formData.append('file', file);
      
      const uploadedFile = await uploadAction(formData);
      setFiles(prev => [...prev, uploadedFile]);
    } catch (error) {
      console.error(error);
      alert('Failed to upload file');
    } finally {
      setIsUploading(false);
    }
  };

  const handleRemoveFile = async (id: string) => {
    try {
      await removeFileAction(id);
      setFiles(prev => prev.filter(f => f.id !== id));
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="sidebar">
      <h1>QABot</h1>

      <div className="section-label">Knowledge Base</div>
      <label className="upload-zone">
        <Upload size={20} style={{ marginBottom: '0.5rem', color: 'var(--accent-blue)' }} />
        {isUploading ? (
          <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
            <Loader2 className="animate-spin" size={16} />
            <span>Indexing...</span>
          </span>
        ) : (
          <span style={{ display: 'block' }}>
            <span style={{ display: 'block' }}>Upload PDF</span>
            <span style={{ fontSize: '0.7rem', display: 'block' }}>(Max 3 files)</span>
          </span>
        )}
        <input 
          type="file" 
          accept=".pdf" 
          hidden 
          onChange={handleFileUpload} 
          disabled={isUploading || files.length >= 3}
        />
      </label>

      <div className="file-list">
        {files.map(file => (
          <div key={file.id} className="file-item">
            <div className="file-info">
              <span className="file-name">{file.name}</span>
              <span className="file-status">{formatBytes(file.size)} • Ready</span>
            </div>
            <button className="remove-btn" onClick={() => handleRemoveFile(file.id)}>
              <X size={16} />
            </button>
          </div>
        ))}
      </div>

      <div className="toggle-container">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <Search size={18} color={searchEnabled ? 'var(--accent-blue)' : 'var(--text-dim)'} />
          <span style={{ fontSize: '0.875rem' }}>Search Web</span>
        </div>
        <label className="switch">
          <input 
            type="checkbox" 
            checked={searchEnabled} 
            onChange={(e) => setSearchEnabled(e.target.checked)} 
          />
          <span className="slider"></span>
        </label>
      </div>
    </div>
  );
}
