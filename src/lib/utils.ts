import { type ClassValue, clsx } from 'clsx';
// We'll use a simple utility for class merging if needed, 
// but since we are using Vanilla CSS, we might not need complex tailwind-merge logic.

export function formatBytes(bytes: number, decimals = 2) {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
}

export function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(' ');
}
