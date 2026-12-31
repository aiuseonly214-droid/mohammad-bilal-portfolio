import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { checkAdminAuth } from '@/lib/auth';
import {
  getProfile,
  updateProfile,
  getWebsiteSettings,
  updateWebsiteSettings,
  getCollection,
  addItem,
  updateItem,
  deleteItem,
  getDashboardStats,
  type CollectionName
} from '@/lib/db';
import { normalizeSocialUrl, getIconForPlatform } from '@/lib/url';

const VALID_COLLECTIONS = new Set<CollectionName>([
  'education',
  'technical_skills',
  'soft_skills',
  'projects',
  'certifications',
  'achievements',
  'experiences',
  'research_publications',
  'communication_journey',
  'events',
  'gallery_media',
  'career_goals',
  'resumes',
  'social_links',
  'contact_messages',
  'media_assets',
]);

function isValidCollection(value: string): value is CollectionName {
  return VALID_COLLECTIONS.has(value as CollectionName);
}

const TABLE_ALLOWED_FIELDS: Record<string, Set<string>> = {
  education: new Set(['qualification', 'institution_name', 'course_stream', 'board_university', 'start_year', 'completion_year', 'grade_percentage_cgpa', 'location', 'description', 'supporting_document_url', 'institution_logo_url', 'display_order', 'is_published']),
  technical_skills: new Set(['skill_name', 'category', 'proficiency_level', 'proficiency_percentage', 'duration_experience', 'description', 'related_project_title', 'display_order', 'is_published']),
  soft_skills: new Set(['title', 'description', 'real_life_evidence', 'associated_achievement', 'image_url', 'display_order', 'is_published']),
  projects: new Set(['slug', 'title', 'short_description', 'detailed_description', 'category', 'problem_statement', 'objectives', 'technologies_used', 'tools_frameworks', 'key_features', 'thumbnail_url', 'screenshots', 'github_url', 'live_demo_url', 'start_date', 'completion_date', 'status', 'key_learnings', 'future_improvements', 'documentation_url', 'display_order', 'is_featured', 'is_published']),
  certifications: new Set(['title', 'issuing_organisation', 'issue_date', 'expiry_date', 'credential_id', 'verification_url', 'certificate_pdf_url', 'certificate_image_url', 'description', 'category', 'display_order', 'is_featured', 'is_published']),
  achievements: new Set(['title', 'category', 'awarding_organisation', 'event_name', 'date', 'description', 'recognition_details', 'photo_url', 'document_url', 'display_order', 'is_published']),
  experiences: new Set(['organisation', 'designation', 'employment_type', 'start_date', 'end_date', 'is_current', 'responsibilities', 'skills_developed', 'major_contributions', 'supporting_certificate_url', 'organisation_logo_url', 'related_photos', 'display_order', 'is_published']),
  research_publications: new Set(['title', 'abstract', 'research_area', 'authors', 'publication_or_conference', 'submission_status', 'publication_date', 'doi_or_url', 'paper_pdf_url', 'supporting_images', 'description', 'display_order', 'is_published']),
  communication_journey: new Set(['milestone_title', 'milestone_type', 'event_name', 'date', 'description', 'key_learning', 'media_url', 'media_type', 'display_order', 'is_published']),
  events: new Set(['title', 'category', 'organisation', 'date', 'venue', 'description', 'participation_type', 'photo_urls', 'video_url', 'supporting_doc_url', 'display_order', 'is_published']),
  gallery_media: new Set(['title', 'media_type', 'media_url', 'thumbnail_url', 'event_category', 'caption', 'description', 'upload_date', 'is_featured', 'display_order', 'is_published']),
  career_goals: new Set(['category', 'title', 'description', 'target_timeline', 'display_order', 'is_published']),
  resumes: new Set(['title', 'target_role', 'description', 'file_url', 'file_size', 'upload_date', 'is_active', 'is_featured', 'display_order', 'is_published']),
  social_links: new Set(['platform', 'custom_label', 'url', 'icon', 'display_order', 'is_active']),
  contact_messages: new Set(['is_read']),
};

function sanitizeRecord(resource: string, payload: Record<string, unknown>, isCreate: boolean): Record<string, unknown> {
  const allowed = TABLE_ALLOWED_FIELDS[resource];
  const result: Record<string, unknown> = {};

  for (const [key, value] of Object.entries(payload)) {
    if (allowed && !allowed.has(key)) continue;
    if (value === undefined) continue;
    result[key] = value;
  }

  if (resource === 'social_links') {
    const platform = typeof result.platform === 'string' ? result.platform.trim() : undefined;
    if (platform !== undefined) {
      result.platform = platform;
    }
    if (typeof result.custom_label === 'string') {
      result.custom_label = result.custom_label.trim();
    }
    if (typeof result.url === 'string') {
      const normalized = normalizeSocialUrl(result.url, platform);
      if (!normalized && isCreate) {
        throw new Error('Please enter a valid link URL.');
      }
      if (normalized) {
        result.url = normalized;
      }
    }
    if (platform && !result.icon) {
      result.icon = getIconForPlatform(platform);
    }
    if (isCreate && result.is_active === undefined) {
      result.is_active = true;
    }
  }

  if (resource === 'projects') {
    if (typeof result.github_url === 'string' && result.github_url.trim()) {
      result.github_url = normalizeSocialUrl(result.github_url, 'github');
    }
    if (typeof result.live_demo_url === 'string' && result.live_demo_url.trim()) {
      result.live_demo_url = normalizeSocialUrl(result.live_demo_url);
    }
  }

  if (resource === 'certifications' && typeof result.verification_url === 'string' && result.verification_url.trim()) {
    result.verification_url = normalizeSocialUrl(result.verification_url);
  }

  return result;
}

function refreshCache() {
  try {
    revalidatePath('/', 'layout');
    revalidatePath('/');
  } catch (e) {
    console.error('Failed to revalidate cache:', e);
  }
}

export async function GET(req: Request) {
  const isAuth = await checkAdminAuth();
  if (!isAuth) {
    return NextResponse.json({ error: 'Unauthorized access' }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const resource = searchParams.get('resource');

  try {
    if (resource === 'stats') {
      const stats = await getDashboardStats();
      return NextResponse.json({ data: stats });
    }

    if (resource === 'profile') {
      const profile = await getProfile();
      return NextResponse.json({ data: profile });
    }

    if (resource === 'settings') {
      const settings = await getWebsiteSettings();
      return NextResponse.json({ data: settings });
    }

    if (!resource) {
      return NextResponse.json({ error: 'Resource parameter required' }, { status: 400 });
    }

    if (!isValidCollection(resource)) {
      return NextResponse.json({ error: 'Invalid resource name' }, { status: 400 });
    }

    const records = await getCollection(resource, false);
    return NextResponse.json({ data: records });
  } catch (error) {
    console.error(`Admin GET ${resource} error:`, error);
    return NextResponse.json({ error: 'Failed to fetch resource' }, { status: 500 });
  }
}

export async function POST(req: Request) {
  const isAuth = await checkAdminAuth();
  if (!isAuth) {
    return NextResponse.json({ error: 'Unauthorized access' }, { status: 401 });
  }

  try {
    const body = await req.json();
    const { resource, item } = body;

    if (!resource || !item) {
      return NextResponse.json({ error: 'Resource and item data required' }, { status: 400 });
    }

    if (resource === 'profile') {
      const updated = await updateProfile(item);
      refreshCache();
      return NextResponse.json({ data: updated });
    }

    if (resource === 'settings') {
      const updated = await updateWebsiteSettings(item);
      refreshCache();
      return NextResponse.json({ data: updated });
    }

    if (typeof resource !== 'string' || !isValidCollection(resource)) {
      return NextResponse.json({ error: 'Invalid resource name' }, { status: 400 });
    }

    const sanitized = sanitizeRecord(resource, item as Record<string, unknown>, true);
    const created = await addItem(resource, sanitized);
    refreshCache();
    return NextResponse.json({ data: created });
  } catch (error) {
    console.error('Admin POST error:', error);
    const message = error instanceof Error ? error.message : 'Failed to create item';
    return NextResponse.json({ error: message }, { status: 400 });
  }
}

export async function PUT(req: Request) {
  const isAuth = await checkAdminAuth();
  if (!isAuth) {
    return NextResponse.json({ error: 'Unauthorized access' }, { status: 401 });
  }

  try {
    const body = await req.json();
    const { resource, id, updates } = body;

    if (!resource || !updates) {
      return NextResponse.json({ error: 'Resource and updates required' }, { status: 400 });
    }

    if (resource === 'profile') {
      const updated = await updateProfile(updates);
      refreshCache();
      return NextResponse.json({ data: updated });
    }

    if (resource === 'settings') {
      const updated = await updateWebsiteSettings(updates);
      refreshCache();
      return NextResponse.json({ data: updated });
    }

    if (!id) {
      return NextResponse.json({ error: 'ID is required for collection updates' }, { status: 400 });
    }

    if (typeof resource !== 'string' || !isValidCollection(resource)) {
      return NextResponse.json({ error: 'Invalid resource name' }, { status: 400 });
    }

    const sanitized = sanitizeRecord(resource, updates as Record<string, unknown>, false);
    const updated = await updateItem(resource, id, sanitized);
    if (!updated) {
      return NextResponse.json({ error: 'Item not found' }, { status: 404 });
    }

    refreshCache();
    return NextResponse.json({ data: updated });
  } catch (error) {
    console.error('Admin PUT error:', error);
    const message = error instanceof Error ? error.message : 'Failed to update item';
    return NextResponse.json({ error: message }, { status: 400 });
  }
}

export async function DELETE(req: Request) {
  const isAuth = await checkAdminAuth();
  if (!isAuth) {
    return NextResponse.json({ error: 'Unauthorized access' }, { status: 401 });
  }

  try {
    const { searchParams } = new URL(req.url);
    const resource = searchParams.get('resource');
    const id = searchParams.get('id');

    if (!resource || !id) {
      return NextResponse.json({ error: 'Resource and id required' }, { status: 400 });
    }

    if (!isValidCollection(resource)) {
      return NextResponse.json({ error: 'Invalid resource name' }, { status: 400 });
    }

    const success = await deleteItem(resource, id);
    refreshCache();
    return NextResponse.json({ success });
  } catch (error) {
    console.error('Admin DELETE error:', error);
    return NextResponse.json({ error: 'Failed to delete item' }, { status: 500 });
  }
}

