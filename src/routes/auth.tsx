import { createFileRoute, useNavigate } from '@tanstack/react-router';
import { useQueryClient } from '@tanstack/react-query';
import { useEffect, useState, type FormEvent } from 'react';
import { LockKeyhole, LogOut } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { useStaffSession } from '@/lib/staff-session';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
export const Route = createFileRoute('/auth')({
 staticData: { sitemap: false },
 validateSearch: (s: Record<string, unknown>): { denied?: boolean } => s['denied'] === true || s['denied'] === 'true' ? { denied: true } : {},
 head: () => ({ meta: [{ title: 'Staff sign in | Lomia Energy' }, { name: 'description', content: 'Authorised Lomia Energy staff access for installation and after-sales records.' }, { property: 'og:title', content: 'Lomia Energy staff sign in' }, { property: 'og:description', content: 'Private staff access to Lomia Energy operations.' }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary' }, { name: 'robots', content: 'noindex,nofollow' }] }),
 component: StaffAuth,
});
function StaffAuth() {
 const { denied } = Route.useSearch(); const { user, loading } = useStaffSession(); const navigate = useNavigate(); const qc = useQueryClient();
 const [mode, setMode] = useState<'login' | 'signup' | 'reset'>('login'); const [busy, setBusy] = useState(false); const [message, setMessage] = useState(''); const [error, setError] = useState('');
 useEffect(() => { if (!loading && user && !denied) void navigate({ to: '/admin', replace: true }); }, [user, loading, denied, navigate]);
 async function submit(e: FormEvent<HTMLFormElement>) {
  e.preventDefault(); const f = new FormData(e.currentTarget); setBusy(true); setError(''); setMessage('');
  const email = String(f.get('email') ?? ''); const password = String(f.get('password') ?? '');
  try {
   if (mode === 'reset') { const result = await supabase.auth.resetPasswordForEmail(email, { redirectTo: `${window.location.origin}/reset-password` }); if (result.error) throw result.error; setMessage('Check your email for the password reset link.'); }
   else if (mode === 'signup') { const result = await supabase.auth.signUp({ email, password, options: { emailRedirectTo: `${window.location.origin}/auth`, data: { full_name: String(f.get('name') ?? '') } } }); if (result.error) throw result.error; setMessage('Check your email to confirm your account. Staff access requires an authorised email.'); }
   else { const result = await supabase.auth.signInWithPassword({ email, password }); if (result.error) throw result.error; await navigate({ to: '/admin', replace: true }); }
  } catch (err) { setError(err instanceof Error ? err.message : 'Sign in failed. Please try again.'); } finally { setBusy(false); }
 }
 async function oauth(provider: 'google') { setBusy(true); setError(''); try { const { error } = await supabase.auth.signInWithOAuth({ provider, options: { redirectTo: `${window.location.origin}/auth` } }); if (error) setError(error.message); } catch { setError('Could not open sign in. Please try again.'); } finally { setBusy(false); } }
 async function signOut() { await qc.cancelQueries(); qc.clear(); await supabase.auth.signOut(); await navigate({ to: '/auth', search: {}, replace: true }); }
 return <div className="flex min-h-screen flex-col bg-background">
  <header className="border-b bg-card px-6 py-5"><img src="/images/lomia-logo.png" alt="Lomia Energy" className="h-12 w-auto" /></header>
  <main className="mx-auto w-full max-w-md px-6 py-16">
   <LockKeyhole className="mb-5 size-8 text-sun" /><h1 className="text-3xl font-bold text-navy">Lomia Energy staff</h1>
   {user && denied ? <div className="mt-6 space-y-5"><p role="alert" className="text-sm text-muted-foreground">This account does not have staff access. Sign in with an authorised email or ask your administrator to add it.</p><Button onClick={signOut} variant="outline"><LogOut />Sign out</Button></div> : <>
   <div className="mt-6 flex gap-2"><Button variant={mode === 'login' ? 'default' : 'ghost'} onClick={() => { setMode('login'); setMessage(''); setError(''); }}>Sign in</Button><Button variant={mode === 'signup' ? 'default' : 'ghost'} onClick={() => { setMode('signup'); setMessage(''); setError(''); }}>Create staff account</Button></div>
   <form onSubmit={submit} className="mt-6 space-y-4">
    {mode === 'signup' && <div><Label htmlFor="name">Staff name</Label><Input id="name" name="name" required maxLength={120} autoComplete="name" className="mt-1.5" /></div>}
    <div><Label htmlFor="email">Email</Label><Input id="email" name="email" type="email" required autoComplete="email" className="mt-1.5" /></div>
    {mode !== 'reset' && <div><Label htmlFor="password">Password</Label><Input id="password" name="password" type="password" required minLength={8} autoComplete={mode === 'signup' ? 'new-password' : 'current-password'} className="mt-1.5" /></div>}
    {error && <p role="alert" className="text-sm text-destructive">{error}</p>}{message && <p role="status" className="text-sm text-success">{message}</p>}
    <Button type="submit" disabled={busy || loading} className="w-full">{busy ? 'Please wait…' : mode === 'signup' ? 'Create account' : mode === 'reset' ? 'Send reset link' : 'Sign in'}</Button>
   </form>
   {mode === 'login' && <Button variant="link" onClick={() => setMode('reset')} className="mt-2 px-0">Forgot password?</Button>}
   {mode !== 'reset' && <div className="mt-6 space-y-3 border-t pt-6">
    <Button variant="outline" className="google-sign-in w-full" disabled={busy} onClick={() => oauth('google')}><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24"><path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"/><path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"/><path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"/><path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"/></svg>Continue with Google</Button>
   </div>}
   </>}
  </main>
 </div>;
}
