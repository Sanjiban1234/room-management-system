import { NextResponse } from 'next/server';
import { randomUUID } from 'crypto';
import { getSession } from '@/lib/auth';
import { storage } from '@/lib/firebase';
import { checkRateLimit, getClientIp } from '@/lib/rate-limiter';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const MAX_FILE_SIZE = 5 * 1024 * 1024;
const ALLOWED_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp', 'image/gif']);
const EXTENSIONS: Record<string, string> = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp', 'image/gif': 'gif' };

function hasValidImageSignature(bytes: Buffer, type: string) {
  if (type === 'image/jpeg') return bytes.length >= 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
  if (type === 'image/png') return bytes.length >= 8 && bytes.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]));
  if (type === 'image/gif') return bytes.length >= 6 && (bytes.subarray(0, 6).toString() === 'GIF87a' || bytes.subarray(0, 6).toString() === 'GIF89a');
  if (type === 'image/webp') return bytes.length >= 12 && bytes.subarray(0, 4).toString() === 'RIFF' && bytes.subarray(8, 12).toString() === 'WEBP';
  return false;
}

export async function POST(request: Request) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  try {
    const formData = await request.formData();
    const image = formData.get('image');
    if (!(image instanceof File)) return NextResponse.json({ error: 'Choose an image file first.' }, { status: 400 });
    if (!ALLOWED_TYPES.has(image.type)) return NextResponse.json({ error: 'Only JPEG, PNG, WebP, and GIF images are allowed.' }, { status: 400 });
    if (image.size > MAX_FILE_SIZE) return NextResponse.json({ error: 'Image must be 5 MB or smaller.' }, { status: 400 });

    const ip = await getClientIp();
    const rateLimit = await checkRateLimit('admin_image_upload', `${session.adminId}-${ip}`, 20, 15 * 60 * 1000);
    if (!rateLimit.allowed) return NextResponse.json({ error: 'Upload limit reached. Please try again later.' }, { status: 429 });
    const bytes = Buffer.from(await image.arrayBuffer());
    if (!hasValidImageSignature(bytes, image.type)) return NextResponse.json({ error: 'The file contents do not match its image type.' }, { status: 400 });
    const token = randomUUID();
    const fileName = `content/${new Date().toISOString().slice(0, 10)}/${randomUUID()}.${EXTENSIONS[image.type]}`;
    const file = storage.bucket().file(fileName);
    await file.save(bytes, {
      resumable: false,
      metadata: { contentType: image.type, metadata: { firebaseStorageDownloadTokens: token } },
    });
    const bucketName = storage.bucket().name;
    const url = `https://firebasestorage.googleapis.com/v0/b/${encodeURIComponent(bucketName)}/o/${encodeURIComponent(fileName)}?alt=media&token=${token}`;
    return NextResponse.json({ url });
  } catch (error) {
    console.error('Admin image upload failed', error);
    return NextResponse.json({ error: 'Image upload failed. Confirm Firebase Storage is enabled and FIREBASE_STORAGE_BUCKET is correct.' }, { status: 500 });
  }
}
