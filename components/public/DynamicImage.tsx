'use client';
import { useState } from 'react';
export default function DynamicImage({ src, alt, className = '' }: { src?: string; alt: string; className?: string }) { const [failed, setFailed] = useState(!src); return failed ? <div className={`image-fallback ${className}`} role="img" aria-label={`${alt} unavailable`}>Image unavailable</div> : <img className={className} src={src} alt={alt} onError={() => setFailed(true)} />; }
