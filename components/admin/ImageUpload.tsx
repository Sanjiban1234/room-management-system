'use client';

import { useRef, useState } from 'react';
import { Button } from '@/components/ui/Button';

export default function ImageUpload({ value, onUploaded }: { value: string; onUploaded: (url: string) => void }) {
  const input = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');

  const upload = async (file?: File) => {
    if (!file) return;
    setUploading(true); setError('');
    try {
      const data = new FormData(); data.append('image', file);
      const response = await fetch('/api/admin/upload', { method: 'POST', body: data });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'Upload failed.');
      onUploaded(result.url);
    } catch (uploadError) { setError(uploadError instanceof Error ? uploadError.message : 'Upload failed.'); }
    finally { setUploading(false); if (input.current) input.current.value = ''; }
  };

  return <div className="image-upload"><input ref={input} type="file" accept="image/jpeg,image/png,image/webp,image/gif" hidden onChange={(event) => upload(event.target.files?.[0])} /><Button type="button" variant="secondary" disabled={uploading} onClick={() => input.current?.click()}>{uploading ? 'Uploading…' : 'Upload image'}</Button><span className="text-muted">JPEG, PNG, WebP, or GIF — max 5 MB</span>{error && <p className="content-message" role="alert">{error}</p>}{value && <img className="admin-image-preview" src={value} alt="Uploaded image preview" />}</div>;
}
