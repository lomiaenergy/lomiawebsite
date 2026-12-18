import { createFileRoute, Link } from '@tanstack/react-router';
import { useEffect, useState, type FormEvent } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
export const Route = createFileRoute('/reset-password')({
 staticData: { sitemap: false },
 head: () => ({ meta: [{ title: 'Reset staff password | Lomia Energy' }, { name: 'description', content: 'Set a new password for your Lomia Energy staff account.' }, { property: 'og:title', content: 'Reset Lomia Energy staff password' }, { property: 'og:description', content: 'Secure staff account recovery.' }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary' }, { name: 'robots', content: 'noindex,nofollow' }] }),
 component: ResetPassword,
});
function ResetPassword() {
 const [valid, setValid] = useState(false); const [error, setError] = useState(''); const [saved, setSaved] = useState(false); const [busy, setBusy] = useState(false);
 useEffect(() => { const recovery = new URLSearchParams(window.location.hash.slice(1)).get('type') === 'recovery' || sessionStorage.getItem('lomia-password-recovery') === 'true'; if (!recovery) { setError('Open the password reset link from your email.'); return; } void supabase.auth.getUser().then(({ data, error }) => { setValid(Boolean(data.user) && !error); if (error) setError('This reset link has expired. Request a new one.'); }); }, []);
 async function submit(e: FormEvent<HTMLFormElement>) { e.preventDefault(); const f = new FormData(e.currentTarget); const password = String(f.get('password')); if (password !== String(f.get('confirm'))) { setError('The passwords do not match.'); return; } setBusy(true); const { error } = await supabase.auth.updateUser({ password }); if (error) setError(error.message); else { sessionStorage.removeItem('lomia-password-recovery'); setError(''); setSaved(true); } setBusy(false); }
 return <main className="mx-auto max-w-md px-6 py-16"><img src="/images/lomia-logo.png" alt="Lomia Energy" className="mb-10 h-12 w-auto" /><h1 className="text-3xl font-bold">Reset password</h1>{saved ? <div className="mt-6"><p className="text-success">Your password has been updated.</p><Button className="mt-4" asChild><Link to="/admin">Open admin</Link></Button></div> : <form onSubmit={submit} className="mt-6 space-y-4"><div><Label htmlFor="new-password">New password</Label><Input id="new-password" name="password" type="password" required minLength={8} autoComplete="new-password" /></div><div><Label htmlFor="confirm">Confirm password</Label><Input id="confirm" name="confirm" type="password" required minLength={8} autoComplete="new-password" /></div>{error && <p role="alert" className="text-sm text-destructive">{error}</p>}<Button type="submit" disabled={!valid || busy}>Save password</Button><Button asChild variant="link"><Link to="/auth">Back to sign in</Link></Button></form>}</main>;
}
