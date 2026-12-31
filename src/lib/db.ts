import fs from 'fs';
import path from 'path';
import { supabase, isSupabaseConfigured, getSupabaseServerClient } from './supabase';
import {
  initialProfile,
  initialSettings,
  initialEducation,
  initialSkills,
  initialSoftSkills,
  initialProjects,
  initialCertifications,
  initialAchievements,
  initialExperiences,
  initialResearch,
  initialCommunication,
  initialEvents,
  initialGallery,
  initialCareerGoals,
  initialResumes,
  initialSocialLinks,
  initialMessages,
  initialMediaAssets
} from './initialData';
import {
  Profile,
  WebsiteSettings,
  EducationRecord,
  TechnicalSkill,
  SoftSkill,
  Project,
  Certification,
  Achievement,
  Experience,
  ResearchPublication,
  CommunicationMilestone,
  EventItem,
  GalleryMedia,
  CareerGoal,
  ResumeDocument,
  SocialLink,
  ContactMessage,
  MediaAsset
} from '@/types/database';

interface StoreSchema {
  profile: Profile;
  settings: WebsiteSettings;
  education: EducationRecord[];
  technical_skills: TechnicalSkill[];
  soft_skills: SoftSkill[];
  projects: Project[];
  certifications: Certification[];
  achievements: Achievement[];
  experiences: Experience[];
  research_publications: ResearchPublication[];
  communication_journey: CommunicationMilestone[];
  events: EventItem[];
  gallery_media: GalleryMedia[];
  career_goals: CareerGoal[];
  resumes: ResumeDocument[];
  social_links: SocialLink[];
  contact_messages: ContactMessage[];
  media_assets: MediaAsset[];
}

const getInitialStore = (): StoreSchema => ({
  profile: { ...initialProfile },
  settings: { ...initialSettings },
  education: [...initialEducation],
  technical_skills: [...initialSkills],
  soft_skills: [...initialSoftSkills],
  projects: [...initialProjects],
  certifications: [...initialCertifications],
  achievements: [...initialAchievements],
  experiences: [...initialExperiences],
  research_publications: [...initialResearch],
  communication_journey: [...initialCommunication],
  events: [...initialEvents],
  gallery_media: [...initialGallery],
  career_goals: [...initialCareerGoals],
  resumes: [...initialResumes],
  social_links: [...initialSocialLinks],
  contact_messages: [...initialMessages],
  media_assets: [...initialMediaAssets],
});

// File-backed storage for local persistence
const DATA_DIR = path.join(process.cwd(), '.data');
const STORE_FILE = path.join(DATA_DIR, 'portfolio_store.json');

function readLocalStore(): StoreSchema {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    if (fs.existsSync(STORE_FILE)) {
      const content = fs.readFileSync(STORE_FILE, 'utf-8');
      return JSON.parse(content);
    }
    const initial = getInitialStore();
    fs.writeFileSync(STORE_FILE, JSON.stringify(initial, null, 2), 'utf-8');
    return initial;
  } catch (err) {
    console.error('Error reading local file store:', err);
    return getInitialStore();
  }
}

function writeLocalStore(store: StoreSchema): void {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(STORE_FILE, JSON.stringify(store, null, 2), 'utf-8');
  } catch (err) {
    console.error('Error writing local file store:', err);
  }
}

export type CollectionName = keyof Omit<StoreSchema, 'profile' | 'settings'>;

function setStoreCollection(
  store: StoreSchema,
  tableName: CollectionName,
  items: unknown[]
): void {
  (store as unknown as Record<CollectionName, unknown[]>)[tableName] = items;
}
export async function getProfile(): Promise<Profile> {
  if (isSupabaseConfigured) {
    const sb = getSupabaseServerClient() || supabase;
    if (sb) {
      const { data, error } = await sb.from('profiles').select('*').limit(1).single();
      if (!error && data) return data as Profile;
    }
  }
  const store = readLocalStore();
  return store.profile;
}

export async function updateProfile(data: Partial<Profile>): Promise<Profile> {
  if (isSupabaseConfigured) {
    const sb = getSupabaseServerClient() || supabase;
    if (sb) {
      const { data: updated, error } = await sb
        .from('profiles')
        .upsert({
          id: data.id || '00000000-0000-0000-0000-000000000001',
          ...data,
          updated_at: new Date().toISOString()
        })
        .select()
        .single();
      if (!error && updated) return updated as Profile;
      if (error) console.error('Supabase updateProfile error:', error);
    }
  }
  const store = readLocalStore();
  store.profile = { ...store.profile, ...data, updated_at: new Date().toISOString() };
  writeLocalStore(store);
  return store.profile;
}

export async function getWebsiteSettings(): Promise<WebsiteSettings> {
  if (isSupabaseConfigured) {
    const sb = getSupabaseServerClient() || supabase;
    if (sb) {
      const { data, error } = await sb.from('website_settings').select('*').limit(1).single();
      if (!error && data) return data as WebsiteSettings;
    }
  }
  const store = readLocalStore();
  return store.settings;
}

export async function updateWebsiteSettings(data: Partial<WebsiteSettings>): Promise<WebsiteSettings> {
  if (isSupabaseConfigured) {
    const sb = getSupabaseServerClient() || supabase;
    if (sb) {
      const { data: updated, error } = await sb
        .from('website_settings')
        .upsert({ id: 'current', ...data, updated_at: new Date().toISOString() })
        .select()
        .single();
      if (!error && updated) return updated as WebsiteSettings;
    }
  }
  const store = readLocalStore();
  store.settings = { ...store.settings, ...data, updated_at: new Date().toISOString() };
  writeLocalStore(store);
  return store.settings;
}

// Generic collection getter with public/admin filter
export async function getCollection<T extends object>(
  tableName: keyof Omit<StoreSchema, 'profile' | 'settings'>,
  onlyPublished: boolean = true
): Promise<T[]> {
  if (isSupabaseConfigured) {
    const sb = getSupabaseServerClient() || supabase;
    if (sb) {
      let query = sb.from(tableName).select('*');
      if (onlyPublished) {
        if (tableName === 'social_links') {
          query = query.eq('is_active', true);
        } else if (tableName !== 'contact_messages' && tableName !== 'media_assets') {
          query = query.eq('is_published', true);
        }
      }
      if (tableName !== 'contact_messages' && tableName !== 'media_assets') {
        query = query.order('display_order', { ascending: true });
      }
      const { data, error } = await query;
      if (!error && data) return data as T[];
    }
  }
  const store = readLocalStore();
  const list = (store[tableName] as unknown as T[]) || [];
  let filtered = list;
  if (onlyPublished) {
    filtered = list.filter((item) => {
      const rec = item as { is_published?: boolean; is_active?: boolean };
      if (tableName === 'social_links') return rec.is_active !== false;
      if (tableName === 'contact_messages' || tableName === 'media_assets') return true;
      return rec.is_published !== false;
    });
  }
  return filtered.sort((a, b) => {
    const da = (a as { display_order?: number }).display_order ?? 0;
    const db = (b as { display_order?: number }).display_order ?? 0;
    return da - db;
  });
}

// Allowed fields per Supabase table to prevent schema cache errors on extra form fields
const SOCIAL_LINK_FIELDS = new Set([
  'platform',
  'custom_label',
  'url',
  'icon',
  'display_order',
  'is_active',
]);

function sanitizePayload(
  tableName: keyof Omit<StoreSchema, 'profile' | 'settings'>,
  payload: Record<string, unknown>
): Record<string, unknown> {
  if (tableName !== 'social_links') return payload;
  const clean: Record<string, unknown> = {};
  for (const key of Object.keys(payload)) {
    if (SOCIAL_LINK_FIELDS.has(key) && payload[key] !== undefined) {
      clean[key] = payload[key];
    }
  }
  return clean;
}

// Add item to collection
export async function addItem<T extends { id?: string }>(
  tableName: keyof Omit<StoreSchema, 'profile' | 'settings'>,
  item: Omit<T, 'id' | 'created_at' | 'updated_at'> & { id?: string }
): Promise<T> {
  const now = new Date().toISOString();
  const hasUpdatedAt = tableName !== 'contact_messages' && tableName !== 'media_assets';
  const sanitized = sanitizePayload(tableName, item as Record<string, unknown>);

  if (isSupabaseConfigured) {
    const sb = getSupabaseServerClient() || supabase;
    if (sb) {
      // Omit non-UUID string ids so Postgres gen_random_uuid() handles it
      const supabasePayload: Record<string, unknown> = {
        ...sanitized,
        created_at: now,
        ...(hasUpdatedAt ? { updated_at: now } : {}),
      };
      if (!item.id) {
        delete supabasePayload.id;
      }
      const { data, error } = await sb.from(tableName).insert(supabasePayload).select().single();
      if (!error && data) return data as T;
      if (error) {
        console.error(`Supabase addItem (${tableName}) error:`, error);
        throw new Error(error.message || `Failed to save record in ${tableName}`);
      }
    }
  }

  const newId = item.id || `${tableName.slice(0, 4)}-${Date.now()}`;
  const newItem = {
    ...sanitized,
    id: newId,
    created_at: now,
    ...(hasUpdatedAt ? { updated_at: now } : {}),
  } as unknown as T;

  const store = readLocalStore();
  const list = (store[tableName] as unknown as T[]) || [];
  list.push(newItem);
  setStoreCollection(store, tableName, list);
  writeLocalStore(store);
  return newItem;
}

// Update item in collection
export async function updateItem<T extends { id: string }>(
  tableName: keyof Omit<StoreSchema, 'profile' | 'settings'>,
  id: string,
  updates: Partial<T>
): Promise<T | null> {
  const now = new Date().toISOString();
  const sanitized = sanitizePayload(tableName, updates as Record<string, unknown>);

  if (isSupabaseConfigured) {
    const sb = getSupabaseServerClient() || supabase;
    if (sb) {
      const hasUpdatedAt = tableName !== 'contact_messages' && tableName !== 'media_assets';
      const { data, error } = await sb
        .from(tableName)
        .update({ ...sanitized, ...(hasUpdatedAt ? { updated_at: now } : {}) })
        .eq('id', id)
        .select()
        .single();
      if (!error && data) return data as T;
      if (error) {
        console.error(`Supabase updateItem (${tableName}) error:`, error);
        throw new Error(error.message || `Failed to update record in ${tableName}`);
      }
    }
  }

  const store = readLocalStore();
  const list = (store[tableName] as unknown as T[]) || [];
  const index = list.findIndex((i) => i.id === id);
  if (index === -1) return null;

  list[index] = { ...list[index], ...sanitized, updated_at: now };
  setStoreCollection(store, tableName, list);
  writeLocalStore(store);
  return list[index];
}

// Delete item from collection
export async function deleteItem(
  tableName: keyof Omit<StoreSchema, 'profile' | 'settings'>,
  id: string
): Promise<boolean> {
  if (isSupabaseConfigured) {
    const sb = getSupabaseServerClient() || supabase;
    if (sb) {
      const { error } = await sb.from(tableName).delete().eq('id', id);
      if (!error) return true;
      console.error(`Supabase deleteItem (${tableName}) error:`, error);
      throw new Error(error.message || `Failed to delete record in ${tableName}`);
    }
  }

  const store = readLocalStore();
  const list = (store[tableName] as unknown as { id: string }[]) || [];
  const filtered = list.filter((i) => i.id !== id);
  setStoreCollection(store, tableName, filtered);
  writeLocalStore(store);
  return true;
}

// Helper to get project by slug
export async function getProjectBySlug(slug: string): Promise<Project | null> {
  if (isSupabaseConfigured) {
    const sb = getSupabaseServerClient() || supabase;
    if (sb) {
      const { data, error } = await sb.from('projects').select('*').eq('slug', slug).single();
      if (!error && data) return data as Project;
    }
  }
  const store = readLocalStore();
  return store.projects.find((p) => p.slug === slug) || null;
}

// Public dashboard summary statistics calculated dynamically from DB
export async function getDashboardStats() {
  const [
    projects,
    certifications,
    achievements,
    education,
    experiences,
    technical_skills,
    soft_skills,
    gallery_media,
    contact_messages,
    resumes
  ] = await Promise.all([
    getCollection<Project>('projects', false),
    getCollection<Certification>('certifications', false),
    getCollection<Achievement>('achievements', false),
    getCollection<EducationRecord>('education', false),
    getCollection<Experience>('experiences', false),
    getCollection<TechnicalSkill>('technical_skills', false),
    getCollection<SoftSkill>('soft_skills', false),
    getCollection<GalleryMedia>('gallery_media', false),
    getCollection<ContactMessage>('contact_messages', false),
    getCollection<ResumeDocument>('resumes', false),
  ]);

  return {
    totalProjects: projects.length,
    publishedProjects: projects.filter(p => p.is_published).length,
    totalCertifications: certifications.length,
    publishedCertifications: certifications.filter(c => c.is_published).length,
    totalAchievements: achievements.length,
    totalEducation: education.length,
    totalExperiences: experiences.length,
    totalSkills: technical_skills.length,
    totalSoftSkills: soft_skills.length,
    totalGalleryMedia: gallery_media.length,
    totalMessages: contact_messages.length,
    unreadMessages: contact_messages.filter(m => !m.is_read).length,
    totalResumes: resumes.length,
    activeResumes: resumes.filter(r => r.is_active && r.is_published).length,
    persistentStorage: isSupabaseConfigured,
  };
}

