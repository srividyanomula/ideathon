import { useCallback, useEffect, useState, type FormEvent } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  Eye,
  Lock,
  LogOut,
  Rocket,
  Save,
  ShieldCheck,
  Upload,
  X,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { ClubLogo } from '../components/ClubLogo';
import { ProjectDetailsSection } from '../components/ProjectDetailsSection';
import { WinnersShowcase } from '../components/WinnersShowcase';
import { DEFAULT_WINNERS } from '../data/winners';
import {
  fetchAdminWinnerRows,
  isSupabaseConfigured,
  publishWinners,
  saveDraftWinners,
  supabase,
  uploadProjectImage,
  verifyAdminAccess,
} from '../lib/supabase';
import type { WinnerEntry, WinnerPosition } from '../types/winner';

export function AdminDashboardPage() {
  const [authLoading, setAuthLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);
  const [adminEmail, setAdminEmail] = useState('');
  const [userId, setUserId] = useState('');
  const [authError, setAuthError] = useState('');

  // Login form state
  const [emailInput, setEmailInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [signingIn, setSigningIn] = useState(false);

  // Editor state
  const [activePosition, setActivePosition] = useState<WinnerPosition>(1);
  const [drafts, setDrafts] = useState<WinnerEntry[]>(DEFAULT_WINNERS);
  const [isPublishedMap, setIsPublishedMap] = useState<Record<WinnerPosition, boolean>>({
    1: false,
    2: false,
    3: false,
  });
  const [saving, setSaving] = useState(false);
  const [publishing, setPublishing] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  // Live Preview modal state
  const [showPreview, setShowPreview] = useState(false);
  const [previewSelectedProject, setPreviewSelectedProject] = useState<WinnerEntry | null>(null);

  const loadAdminSessionAndData = useCallback(async () => {
    setAuthError('');

    if (!isSupabaseConfigured || !supabase) {
      setIsAdmin(false);
      setAuthLoading(false);
      return;
    }

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      setIsAdmin(false);
      setAuthLoading(false);
      return;
    }

    const access = await verifyAdminAccess();
    if (!access.isAdmin) {
      setIsAdmin(false);
      setAuthError(access.error || 'Unauthorized account.');
      setAuthLoading(false);
      return;
    }

    setIsAdmin(true);
    setAdminEmail(access.email || user.email || '');
    setUserId(user.id);

    const rows = await fetchAdminWinnerRows();
    if (rows.error) {
      setStatusMessage({ type: 'error', text: rows.error });
    } else {
      setDrafts(rows.drafts);
      setIsPublishedMap(rows.isPublishedMap);
    }
    setAuthLoading(false);
  }, []);

  useEffect(() => {
    let active = true;
    const init = async () => {
      if (active) {
        await loadAdminSessionAndData();
      }
    };
    void init();
    return () => {
      active = false;
    };
  }, [loadAdminSessionAndData]);

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    if (!supabase) return;
    setSigningIn(true);
    setAuthError('');

    const { error } = await supabase.auth.signInWithPassword({
      email: emailInput.trim(),
      password: passwordInput,
    });

    if (error) {
      setAuthError(error.message);
      setSigningIn(false);
      return;
    }

    setSigningIn(false);
    await loadAdminSessionAndData();
  };

  const handleSignOut = async () => {
    if (!supabase) return;
    await supabase.auth.signOut();
    setIsAdmin(false);
    setUserId('');
    setAdminEmail('');
    setPasswordInput('');
  };

  const currentEntry = drafts.find((d) => d.position === activePosition) || drafts[0];

  const updateCurrentEntry = (patch: Partial<WinnerEntry>) => {
    setDrafts((prev) =>
      prev.map((item) => (item.position === activePosition ? { ...item, ...patch } : item))
    );
  };

  const handleMembersChange = (raw: string) => {
    const members = raw
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    updateCurrentEntry({ teamMembers: members });
  };

  const handleImageUpload = async (file: File | undefined) => {
    if (!file) return;
    setUploadingImage(true);
    setStatusMessage(null);

    const result = await uploadProjectImage(file, activePosition);
    if (result.error) {
      setStatusMessage({ type: 'error', text: `Image upload failed: ${result.error}` });
    } else if (result.url) {
      updateCurrentEntry({ projectImageUrl: result.url });
      setStatusMessage({ type: 'success', text: 'Project image uploaded to Supabase Storage.' });
    }
    setUploadingImage(false);
  };

  const handleSaveDraft = async () => {
    if (!userId) return;
    setSaving(true);
    setStatusMessage(null);
    const { error } = await saveDraftWinners(drafts, userId);
    if (error) {
      setStatusMessage({ type: 'error', text: `Save failed: ${error}` });
    } else {
      setStatusMessage({
        type: 'success',
        text: 'Draft saved! Use Preview to inspect before publishing.',
      });
    }
    setSaving(false);
  };

  const handlePublish = async () => {
    if (!userId) return;
    setPublishing(true);
    setStatusMessage(null);
    const { error } = await publishWinners(drafts, userId);
    if (error) {
      setStatusMessage({ type: 'error', text: `Publish failed: ${error}` });
    } else {
      setIsPublishedMap({ 1: true, 2: true, 3: true });
      setStatusMessage({
        type: 'success',
        text: 'Published! All three winning positions are now live on the public webpage.',
      });
    }
    setPublishing(false);
  };

  return (
    <div className="bg-certificate-backdrop min-h-screen text-white">
      {/* Top Bar */}
      <header className="border-b border-[#8B2EFF]/25 bg-[#0a0612]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-[#DCD0FF] transition-colors hover:border-[#B56BFF] hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Public Site</span>
            </Link>
            <ClubLogo
              variant="emblem"
              className="hidden h-8 w-8 drop-shadow-[0_0_12px_rgba(139,46,255,0.5)] sm:block"
            />
            <div>
              <h1 className="font-display text-base font-bold text-white sm:text-lg">
                IDEATHON 2026 <span className="text-[#B56BFF]">Admin Portal</span>
              </h1>
              <p className="font-mono-tech text-[10px] tracking-wider text-[#DCD0FF]/65 uppercase">
                EDC · NIAT × CDU
              </p>
            </div>
          </div>

          {isAdmin && (
            <div className="flex items-center gap-3">
              <span className="hidden text-xs text-[#DCD0FF]/80 sm:inline">{adminEmail}</span>
              <button
                type="button"
                onClick={handleSignOut}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-[#DCD0FF] transition-colors hover:border-red-400/50 hover:text-white"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span>Sign Out</span>
              </button>
            </div>
          )}
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        {!isSupabaseConfigured ? (
          <div className="glass-panel mx-auto max-w-2xl rounded-3xl border border-amber-400/40 p-8">
            <div className="flex items-start gap-3">
              <AlertTriangle className="mt-0.5 h-6 w-6 shrink-0 text-amber-300" />
              <div>
                <h2 className="font-display text-xl font-bold text-white">
                  Supabase Configuration Required
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#DCD0FF]/85">
                  To enable secure Admin authentication and persistent database storage, connect your Supabase project:
                </p>
                <ol className="mt-4 list-inside list-decimal space-y-2 text-sm text-[#DCD0FF]/90">
                  <li>
                    Run the SQL in <code className="rounded bg-white/10 px-1.5 py-0.5 text-xs">supabase/schema.sql</code> in your Supabase SQL Editor.
                  </li>
                  <li>
                    Create an admin user in Supabase Auth and insert their <code className="rounded bg-white/10 px-1.5 py-0.5 text-xs">user_id</code> and <code className="rounded bg-white/10 px-1.5 py-0.5 text-xs">email</code> into <code className="rounded bg-white/10 px-1.5 py-0.5 text-xs">public.admin_users</code>.
                  </li>
                  <li>
                    Copy <code className="rounded bg-white/10 px-1.5 py-0.5 text-xs">.env.example</code> to <code className="rounded bg-white/10 px-1.5 py-0.5 text-xs">.env</code> and set <code className="rounded bg-white/10 px-1.5 py-0.5 text-xs">VITE_SUPABASE_URL</code> and <code className="rounded bg-white/10 px-1.5 py-0.5 text-xs">VITE_SUPABASE_ANON_KEY</code>.
                  </li>
                </ol>
              </div>
            </div>
          </div>
        ) : authLoading ? (
          <div className="py-24 text-center text-sm text-[#DCD0FF]/75">
            Verifying administrator session...
          </div>
        ) : !isAdmin ? (
          /* Secure Admin Login Form */
          <div className="glass-panel mx-auto max-w-md rounded-3xl border border-[#8B2EFF]/40 p-8 neon-violet-glow">
            <div className="mb-6 flex flex-col items-center text-center">
              <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl border border-[#B56BFF]/50 bg-[#17082B] text-[#B56BFF]">
                <Lock className="h-5 w-5" />
              </div>
              <h2 className="font-display text-2xl font-bold text-white">Admin Sign In</h2>
              <p className="mt-1 text-xs text-[#DCD0FF]/75">
                Authorized EDC NIAT × CDU administrators only.
              </p>
            </div>

            {authError && (
              <div className="mb-4 rounded-xl border border-red-400/40 bg-red-500/10 p-3 text-xs text-red-200">
                {authError}
              </div>
            )}

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label htmlFor="admin-email" className="mb-1.5 block text-xs font-medium text-[#DCD0FF]">
                  Email Address
                </label>
                <input
                  id="admin-email"
                  type="email"
                  required
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  placeholder="admin@niat-cdu.edu"
                  className="w-full rounded-xl border border-[#8B2EFF]/35 bg-[#050505]/80 px-4 py-2.5 text-sm text-white placeholder:text-white/30 focus:border-[#B56BFF] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="admin-password" className="mb-1.5 block text-xs font-medium text-[#DCD0FF]">
                  Password
                </label>
                <input
                  id="admin-password"
                  type="password"
                  required
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-xl border border-[#8B2EFF]/35 bg-[#050505]/80 px-4 py-2.5 text-sm text-white placeholder:text-white/30 focus:border-[#B56BFF] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={signingIn}
                className="w-full cursor-pointer rounded-xl bg-[#8B2EFF] py-3 text-sm font-semibold text-white shadow-[0_0_24px_rgba(139,46,255,0.5)] transition-all hover:bg-[#9d4dff] disabled:opacity-50"
              >
                {signingIn ? 'Signing In...' : 'Sign In to Dashboard'}
              </button>
            </form>
          </div>
        ) : (
          /* Authenticated Admin Editor */
          <div className="space-y-6">
            {/* Action Bar */}
            <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#8B2EFF]/35 bg-[#17082B]/55 p-5 sm:flex-row sm:items-center">
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="h-5 w-5 text-[#B56BFF]" />
                <div>
                  <h2 className="font-display text-lg font-bold text-white">
                    Winner Management Console
                  </h2>
                  <p className="text-xs text-[#DCD0FF]/75">
                    Edit all three positions, preview live layout, and publish directly to the public page.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setShowPreview(true)}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-white/20 bg-white/5 px-4 py-2 text-xs font-semibold text-white transition-colors hover:border-[#B56BFF]"
                >
                  <Eye className="h-4 w-4 text-[#B56BFF]" />
                  <span>Preview Changes</span>
                </button>

                <button
                  type="button"
                  onClick={handleSaveDraft}
                  disabled={saving}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#8B2EFF]/60 bg-[#17082B] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#8B2EFF]/30 disabled:opacity-50"
                >
                  <Save className="h-4 w-4 text-[#B56BFF]" />
                  <span>{saving ? 'Saving...' : 'Save Draft'}</span>
                </button>

                <button
                  type="button"
                  onClick={handlePublish}
                  disabled={publishing}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[#8B2EFF] px-5 py-2 text-xs font-semibold text-white shadow-[0_0_24px_rgba(139,46,255,0.55)] transition-all hover:bg-[#9d4dff] disabled:opacity-50"
                >
                  <Rocket className="h-4 w-4" />
                  <span>{publishing ? 'Publishing...' : 'Publish Live'}</span>
                </button>
              </div>
            </div>

            {statusMessage && (
              <div
                className={`flex items-center gap-2 rounded-xl border px-4 py-3 text-sm ${
                  statusMessage.type === 'success'
                    ? 'border-emerald-400/40 bg-emerald-500/10 text-emerald-200'
                    : 'border-red-400/40 bg-red-500/10 text-red-200'
                }`}
              >
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                <span>{statusMessage.text}</span>
              </div>
            )}

            {/* Position Selector Tabs */}
            <div className="grid grid-cols-3 gap-3">
              {([1, 2, 3] as WinnerPosition[]).map((pos) => {
                const entry = drafts.find((d) => d.position === pos);
                const active = activePosition === pos;
                return (
                  <button
                    key={pos}
                    type="button"
                    onClick={() => setActivePosition(pos)}
                    className={`cursor-pointer rounded-2xl border p-4 text-left transition-all ${
                      active
                        ? 'border-[#B56BFF] bg-[#8B2EFF]/20 shadow-[0_0_24px_rgba(139,46,255,0.35)]'
                        : 'border-white/10 bg-white/[0.03] hover:border-[#8B2EFF]/50'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono-tech text-xs font-bold text-[#B56BFF] uppercase">
                        {pos === 1 ? '1st Place' : pos === 2 ? '2nd Place' : '3rd Place'}
                      </span>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                          isPublishedMap[pos]
                            ? 'bg-emerald-500/20 text-emerald-300'
                            : 'bg-amber-500/20 text-amber-300'
                        }`}
                      >
                        {isPublishedMap[pos] ? 'Published' : 'Draft'}
                      </span>
                    </div>
                    <p className="mt-1 truncate font-display text-sm font-semibold text-white">
                      {entry?.teamName}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Editor Form */}
            <div className="glass-panel rounded-3xl border border-[#8B2EFF]/35 p-6 sm:p-8">
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#DCD0FF]">
                    Position Title
                  </label>
                  <input
                    type="text"
                    value={currentEntry.rankTitle}
                    onChange={(e) => updateCurrentEntry({ rankTitle: e.target.value })}
                    className="w-full rounded-xl border border-[#8B2EFF]/35 bg-[#050505]/80 px-4 py-2.5 text-sm text-white focus:border-[#B56BFF] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#DCD0FF]">
                    Badge Label (e.g., CHAMPION, RUNNER-UP)
                  </label>
                  <input
                    type="text"
                    value={currentEntry.badgeLabel}
                    onChange={(e) => updateCurrentEntry({ badgeLabel: e.target.value })}
                    className="w-full rounded-xl border border-[#8B2EFF]/35 bg-[#050505]/80 px-4 py-2.5 text-sm text-white focus:border-[#B56BFF] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#DCD0FF]">
                    Winner Name(s)
                  </label>
                  <input
                    type="text"
                    value={currentEntry.winnerNames}
                    onChange={(e) => updateCurrentEntry({ winnerNames: e.target.value })}
                    className="w-full rounded-xl border border-[#8B2EFF]/35 bg-[#050505]/80 px-4 py-2.5 text-sm text-white focus:border-[#B56BFF] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#DCD0FF]">
                    Team Name
                  </label>
                  <input
                    type="text"
                    value={currentEntry.teamName}
                    onChange={(e) => updateCurrentEntry({ teamName: e.target.value })}
                    className="w-full rounded-xl border border-[#8B2EFF]/35 bg-[#050505]/80 px-4 py-2.5 text-sm text-white focus:border-[#B56BFF] focus:outline-none"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="mb-1.5 block text-xs font-medium text-[#DCD0FF]">
                    Team Member Names (comma-separated)
                  </label>
                  <input
                    type="text"
                    value={currentEntry.teamMembers.join(', ')}
                    onChange={(e) => handleMembersChange(e.target.value)}
                    className="w-full rounded-xl border border-[#8B2EFF]/35 bg-[#050505]/80 px-4 py-2.5 text-sm text-white focus:border-[#B56BFF] focus:outline-none"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="mb-1.5 block text-xs font-medium text-[#DCD0FF]">
                    Project Title
                  </label>
                  <input
                    type="text"
                    value={currentEntry.projectTitle}
                    onChange={(e) => updateCurrentEntry({ projectTitle: e.target.value })}
                    className="w-full rounded-xl border border-[#8B2EFF]/35 bg-[#050505]/80 px-4 py-2.5 text-sm text-white focus:border-[#B56BFF] focus:outline-none"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="mb-1.5 block text-xs font-medium text-[#DCD0FF]">
                    Project Description
                  </label>
                  <textarea
                    rows={3}
                    value={currentEntry.projectDescription}
                    onChange={(e) => updateCurrentEntry({ projectDescription: e.target.value })}
                    className="w-full rounded-xl border border-[#8B2EFF]/35 bg-[#050505]/80 px-4 py-2.5 text-sm text-white focus:border-[#B56BFF] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#DCD0FF]">
                    Problem Being Addressed
                  </label>
                  <textarea
                    rows={3}
                    value={currentEntry.problemAddressed}
                    onChange={(e) => updateCurrentEntry({ problemAddressed: e.target.value })}
                    className="w-full rounded-xl border border-[#8B2EFF]/35 bg-[#050505]/80 px-4 py-2.5 text-sm text-white focus:border-[#B56BFF] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#DCD0FF]">
                    Proposed Solution
                  </label>
                  <textarea
                    rows={3}
                    value={currentEntry.proposedSolution}
                    onChange={(e) => updateCurrentEntry({ proposedSolution: e.target.value })}
                    className="w-full rounded-xl border border-[#8B2EFF]/35 bg-[#050505]/80 px-4 py-2.5 text-sm text-white focus:border-[#B56BFF] focus:outline-none"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="mb-1.5 block text-xs font-medium text-[#DCD0FF]">
                    Project Image URL or Upload
                  </label>
                  <div className="flex flex-col gap-3 sm:flex-row">
                    <input
                      type="url"
                      value={currentEntry.projectImageUrl}
                      onChange={(e) => updateCurrentEntry({ projectImageUrl: e.target.value })}
                      placeholder="https://..."
                      className="flex-1 rounded-xl border border-[#8B2EFF]/35 bg-[#050505]/80 px-4 py-2.5 text-sm text-white focus:border-[#B56BFF] focus:outline-none"
                    />
                    <label className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#8B2EFF]/50 bg-[#17082B] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#8B2EFF]/30">
                      <Upload className="h-4 w-4 text-[#B56BFF]" />
                      <span>{uploadingImage ? 'Uploading...' : 'Upload Image'}</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        disabled={uploadingImage}
                        onChange={(e) => handleImageUpload(e.target.files?.[0])}
                      />
                    </label>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Live Preview Modal */}
      {showPreview && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 overflow-y-auto bg-[#050505]/95 backdrop-blur-lg"
        >
          <div className="sticky top-0 z-50 flex items-center justify-between border-b border-[#8B2EFF]/30 bg-[#17082B]/90 px-6 py-4 backdrop-blur-md">
            <div>
              <span className="font-mono-tech text-xs font-bold tracking-widest text-[#B56BFF] uppercase">
                Draft Preview Mode
              </span>
              <p className="text-xs text-[#DCD0FF]/80">
                Inspecting unpublished changes before publishing live.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={handlePublish}
                disabled={publishing}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[#8B2EFF] px-4 py-2 text-xs font-semibold text-white hover:bg-[#9d4dff]"
              >
                <Rocket className="h-4 w-4" />
                <span>{publishing ? 'Publishing...' : 'Publish Live'}</span>
              </button>
              <button
                type="button"
                onClick={() => setShowPreview(false)}
                className="inline-flex cursor-pointer items-center gap-1 rounded-xl border border-white/20 bg-white/5 px-3 py-2 text-xs font-semibold text-white hover:bg-white/10"
              >
                <X className="h-4 w-4" />
                <span>Close Preview</span>
              </button>
            </div>
          </div>

          <WinnersShowcase
            winners={drafts}
            revealedPositions={{ 1: true, 2: true, 3: true }}
            onAnnouncePosition={() => {}}
            onRevealAll={() => {}}
            onResetReveal={() => {}}
            onSelectProject={setPreviewSelectedProject}
          />
          <ProjectDetailsSection
            winners={drafts}
            selectedProject={previewSelectedProject}
            onSelectProject={setPreviewSelectedProject}
          />
        </div>
      )}
    </div>
  );
}
