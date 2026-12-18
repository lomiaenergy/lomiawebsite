import { createFileRoute } from '@tanstack/react-router';
import { useQueryClient, useSuspenseQuery } from '@tanstack/react-query';
import { useServerFn } from '@tanstack/react-start';
import { useState, type FormEvent } from 'react';
import { UserPlus, Save } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { identityQuery, trackerTeamQuery } from '@/lib/tracker.queries';
import { inviteTrackerStaff, updateStaffName } from '@/lib/tracker.functions';
import { adminHead } from '@/lib/admin-head';
export const Route = createFileRoute('/_authenticated/admin/team')({
 staticData: { sitemap: false },
 loader: ({ context }) => context.queryClient.ensureQueryData(trackerTeamQuery()),
 head: () => adminHead('Staff access', 'Manage authorised Lomia Energy staff names and roles.'),
 component: StaffTeam,
});
function StaffTeam() {
 const { data: identity } = useSuspenseQuery(identityQuery()); const { data: team } = useSuspenseQuery(trackerTeamQuery()); const qc = useQueryClient(); const invite = useServerFn(inviteTrackerStaff); const saveName = useServerFn(updateStaffName); const [busy, setBusy] = useState(false); const [notice,setNotice] = useState(''); const admin = identity.roles.includes('admin');
 async function name(e: FormEvent<HTMLFormElement>) { e.preventDefault(); setBusy(true); try { await saveName({ data: { name: String(new FormData(e.currentTarget).get('name') ?? '') } }); await qc.invalidateQueries({ queryKey: ['staff-identity'] }); await qc.invalidateQueries({ queryKey: ['tracker','team'] }); toast.success('Staff name saved'); } catch (err) { toast.error(err instanceof Error ? err.message : 'Could not save name'); } finally { setBusy(false); } }
 async function authorise(e: FormEvent<HTMLFormElement>) { e.preventDefault(); const f = new FormData(e.currentTarget); const role = f.get('role') === 'admin' ? 'admin' : 'moderator'; setBusy(true); setNotice(''); try { await invite({ data: { email: String(f.get('email')), role } }); await qc.invalidateQueries({ queryKey: ['tracker','team'] }); setNotice('Email authorised. Ask this staff member to open /admin and sign in or create an account using that email; no invitation email was sent.'); } catch (err) { toast.error(err instanceof Error ? err.message : 'Could not authorise staff'); } finally { setBusy(false); } }
 return <><h1 className="text-3xl font-bold text-navy">Staff access</h1><section className="mt-8 border-y py-6"><h2 className="text-lg font-bold">Your staff profile</h2><form onSubmit={name} className="mt-4 flex max-w-xl flex-wrap items-end gap-3"><div className="min-w-48 flex-1"><Label htmlFor="staff-name">Display name</Label><Input id="staff-name" name="name" defaultValue={identity.displayName} required minLength={2} maxLength={120} className="mt-1.5" /></div><Button disabled={busy} type="submit"><Save />Save name</Button></form><p className="mt-3 text-sm text-muted-foreground">Role: {admin ? 'Administrator' : 'Technician'}</p></section>
 {admin && <><section className="mt-8"><h2 className="text-xl font-bold">Authorise staff email</h2><form onSubmit={authorise} className="mt-5 flex flex-wrap items-end gap-3"><div className="min-w-56 flex-1"><Label htmlFor="invite-email">Staff email</Label><Input id="invite-email" name="email" type="email" required className="mt-1.5"/></div><div className="w-48"><Label htmlFor="invite-role">Role</Label><Select name="role" defaultValue="moderator"><SelectTrigger id="invite-role" className="mt-1.5"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="moderator">Technician</SelectItem><SelectItem value="admin">Administrator</SelectItem></SelectContent></Select></div><Button type="submit" disabled={busy}><UserPlus />Authorise email</Button></form>{notice && <p role="status" className="mt-4 text-sm text-success">{notice}</p>}</section>
 <section className="mt-10"><h2 className="text-xl font-bold">Authorised accounts</h2><div className="mt-4 overflow-x-auto"><table className="w-full text-left text-sm"><thead className="border-y bg-muted"><tr><th className="p-3">Email</th><th className="p-3">Staff name</th><th className="p-3">Role</th><th className="p-3">Access</th></tr></thead><tbody>{team.invitations.map(i => <tr key={i.email} className="border-b"><td className="p-3">{i.email}</td><td className="p-3">{team.profiles.find(p => p.id === i.claimed_by)?.display_name || '—'}</td><td className="p-3">{i.role === 'admin' ? 'Administrator' : 'Technician'}</td><td className="p-3">{i.claimed_at ? 'Active' : 'Awaiting verified sign-in'}</td></tr>)}</tbody></table></div></section></>}
 </>;
}
