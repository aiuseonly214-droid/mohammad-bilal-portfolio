import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import fs from 'fs';
import path from 'path';
import { supabase, isSupabaseConfigured, getSupabaseServerClient } from '@/lib/supabase';
import { addItem } from '@/lib/db';
import { MediaAsset } from '@/types/database';

const AUTH_COOKIE_NAME = 'mb_admin_session';
const SESSION_TOKEN =
  process.env.ADMIN_SESSION_SECRET || 'mb_local_dev_token_not_for_production';

async function checkAdminAuth(): Promise<boolean> {
  const cookieStore = await cookies();
  const session = cookieStore.get(AUTH_COOKIE_NAME);
  return session?.value === SESSION_TOKEN;
}

export async function POST(req: Request) {
  // ✅ Auth guard: only logged-in admin can upload files
  const isAuth = await checkAdminAuth();
  if (!isAuth) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const formData = await req.formData();
    const file = formData.get('file') as File | null;
    const category = (formData.get('category') as string) || 'general';
    const caption = (formData.get('caption') as string) || '';

    if (!file) {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 });
    }

    // MIME type check
    const allowedTypes = [
      'image/jpeg',
      'image/png',
      'image/webp',
      'image/gif',
      'image/svg+xml',
      'application/pdf',
      'video/mp4'
    ];

    if (!allowedTypes.includes(file.type)) {
      return NextResponse.json({
        error: 'Invalid file format. Allowed types: JPG, PNG, WEBP, GIF, SVG, PDF, MP4'
      }, { status: 400 });
    }

    // Size limit: 10MB
    if (file.size > 10 * 1024 * 1024) {
      return NextResponse.json({ error: 'File size exceeds 10MB limit' }, { status: 400 });
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    const sanitizedName = file.name.replace(/[^a-zA-Z0-9.-]/g, '_');
    const fileName = `${Date.now()}-${sanitizedName}`;

    let fileUrl = '';

    // 1. If Supabase Storage is configured
    const sb = getSupabaseServerClient() || supabase;
    if (isSupabaseConfigured && sb) {
      try {
        const { error: uploadError } = await sb.storage
          .from('portfolio-assets')
          .upload(fileName, buffer, {
            contentType: file.type,
            upsert: false
          });

        if (uploadError) {
          console.warn('Supabase storage upload error:', uploadError.message);
        } else {
          const { data: publicData } = sb.storage
            .from('portfolio-assets')
            .getPublicUrl(fileName);
          fileUrl = publicData.publicUrl;
        }
      } catch (err) {
        console.warn('Supabase upload attempt failed, falling back to local file storage:', err);
      }
    }

    // 2. Local public fallback (with Data URL fallback for read-only serverless environments)
    if (!fileUrl) {
      try {
        const uploadDir = path.join(process.cwd(), 'public', 'uploads');
        if (!fs.existsSync(uploadDir)) {
          fs.mkdirSync(uploadDir, { recursive: true });
        }
        const filePath = path.join(uploadDir, fileName);
        fs.writeFileSync(filePath, buffer);
        fileUrl = `/uploads/${fileName}`;
      } catch (fsErr) {
        if (file.size <= 2 * 1024 * 1024) {
          const base64 = buffer.toString('base64');
          fileUrl = `data:${file.type};base64,${base64}`;
        } else {
          throw fsErr;
        }
      }
    }

    // Record in media assets
    const asset = await addItem<MediaAsset>('media_assets', {
      file_name: file.name,
      file_url: fileUrl,
      file_type: file.type,
      file_size: file.size,
      caption: caption || file.name,
      category: category,
    });

    return NextResponse.json({
      success: true,
      url: fileUrl,
      asset
    });
  } catch (error) {
    console.error('File upload error:', error);
    return NextResponse.json({ error: 'Upload failed' }, { status: 500 });
  }
}

