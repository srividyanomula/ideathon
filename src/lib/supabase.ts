import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { DEFAULT_WINNERS } from '../data/winners';
import type { WinnerEntry, WinnerPosition, WinnerRecordRow } from '../types/winner';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

export const isSupabaseConfigured = Boolean(
  supabaseUrl &&
    supabaseAnonKey &&
    !supabaseUrl.includes('your-project-id') &&
    !supabaseAnonKey.includes('your-supabase-anon-key')
);

export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(supabaseUrl!, supabaseAnonKey!)
  : null;

function mergeWithDefaults(
  entries: Partial<WinnerEntry>[],
  base: WinnerEntry[] = DEFAULT_WINNERS
): WinnerEntry[] {
  return ([1, 2, 3] as WinnerPosition[]).map((pos) => {
    const fallback = base.find((item) => item.position === pos)!;
    const found = entries.find((item) => item.position === pos);
    if (!found) return fallback;
    return {
      ...fallback,
      ...found,
      position: pos,
      teamMembers:
        Array.isArray(found.teamMembers) && found.teamMembers.length > 0
          ? found.teamMembers
          : fallback.teamMembers,
    };
  });
}

export async function fetchPublishedWinners(): Promise<{
  winners: WinnerEntry[];
  source: 'supabase' | 'default';
}> {
  if (!supabase) {
    return { winners: DEFAULT_WINNERS, source: 'default' };
  }

  const { data, error } = await supabase
    .from('ideathon_winners')
    .select('position, published_data, is_published, updated_at')
    .eq('is_published', true)
    .order('position', { ascending: true });

  if (error || !data || data.length === 0) {
    return { winners: DEFAULT_WINNERS, source: 'default' };
  }

  const publishedEntries = (data as WinnerRecordRow[])
    .map((row): WinnerEntry | null =>
      row.published_data
        ? { ...row.published_data, position: row.position, updatedAt: row.updated_at }
        : null
    )
    .filter((entry): entry is WinnerEntry => entry !== null);

  if (publishedEntries.length === 0) {
    return { winners: DEFAULT_WINNERS, source: 'default' };
  }

  return {
    winners: mergeWithDefaults(publishedEntries),
    source: 'supabase',
  };
}

export async function fetchAdminWinnerRows(): Promise<{
  drafts: WinnerEntry[];
  published: WinnerEntry[];
  isPublishedMap: Record<WinnerPosition, boolean>;
  error?: string;
}> {
  if (!supabase) {
    return {
      drafts: DEFAULT_WINNERS,
      published: DEFAULT_WINNERS,
      isPublishedMap: { 1: false, 2: false, 3: false },
      error: 'Supabase is not configured.',
    };
  }

  const { data, error } = await supabase
    .from('ideathon_winners')
    .select('position, published_data, draft_data, is_published, updated_at')
    .order('position', { ascending: true });

  if (error) {
    return {
      drafts: DEFAULT_WINNERS,
      published: DEFAULT_WINNERS,
      isPublishedMap: { 1: false, 2: false, 3: false },
      error: error.message,
    };
  }

  const rows = (data ?? []) as WinnerRecordRow[];
  const draftList = rows
    .map((r): WinnerEntry | null =>
      r.draft_data ? { ...r.draft_data, position: r.position, updatedAt: r.updated_at } : null
    )
    .filter((x): x is WinnerEntry => x !== null);
  const pubList = rows
    .map((r): WinnerEntry | null =>
      r.published_data
        ? { ...r.published_data, position: r.position, updatedAt: r.updated_at }
        : null
    )
    .filter((x): x is WinnerEntry => x !== null);

  const isPublishedMap: Record<WinnerPosition, boolean> = { 1: false, 2: false, 3: false };
  for (const row of rows) {
    isPublishedMap[row.position] = row.is_published;
  }

  return {
    drafts: mergeWithDefaults(draftList),
    published: mergeWithDefaults(pubList),
    isPublishedMap,
  };
}

export async function verifyAdminAccess(): Promise<{ isAdmin: boolean; email?: string; error?: string }> {
  if (!supabase) {
    return { isAdmin: false, error: 'Supabase is not configured.' };
  }
  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError || !user) {
    return { isAdmin: false, error: userError?.message || 'Not signed in.' };
  }

  const { data, error } = await supabase
    .from('admin_users')
    .select('user_id, email')
    .eq('user_id', user.id)
    .maybeSingle();

  if (error || !data) {
    return {
      isAdmin: false,
      email: user.email,
      error: 'Your account is authenticated, but not authorized in admin_users.',
    };
  }

  return { isAdmin: true, email: data.email };
}

export async function saveDraftWinners(
  entries: WinnerEntry[],
  userId: string
): Promise<{ error?: string }> {
  if (!supabase) return { error: 'Supabase is not configured.' };

  const now = new Date().toISOString();
  const payload = entries.map((entry) => ({
    position: entry.position,
    draft_data: entry,
    updated_at: now,
    updated_by: userId,
  }));

  const { error } = await supabase
    .from('ideathon_winners')
    .upsert(payload, { onConflict: 'position' });

  return error ? { error: error.message } : {};
}

export async function publishWinners(
  entries: WinnerEntry[],
  userId: string
): Promise<{ error?: string }> {
  if (!supabase) return { error: 'Supabase is not configured.' };

  const now = new Date().toISOString();
  const payload = entries.map((entry) => ({
    position: entry.position,
    draft_data: entry,
    published_data: entry,
    is_published: true,
    updated_at: now,
    updated_by: userId,
  }));

  const { error } = await supabase
    .from('ideathon_winners')
    .upsert(payload, { onConflict: 'position' });

  return error ? { error: error.message } : {};
}

export async function uploadProjectImage(
  file: File,
  position: WinnerPosition
): Promise<{ url?: string; error?: string }> {
  if (!supabase) return { error: 'Supabase is not configured.' };

  const ext = file.name.split('.').pop() || 'png';
  const filePath = `position-${position}-${Date.now()}.${ext}`;

  const { error: uploadError } = await supabase.storage
    .from('project-images')
    .upload(filePath, file, { upsert: true });

  if (uploadError) {
    return { error: uploadError.message };
  }

  const { data } = supabase.storage.from('project-images').getPublicUrl(filePath);
  return { url: data.publicUrl };
}
