import { createFileRoute, Link, useNavigate } from '@tanstack/react-router';
import { useQueryClient, useSuspenseQuery } from '@tanstack/react-query';
import { useState, type FormEvent } from 'react';
import { Plus, Search, ArrowRight, ChevronLeft, ChevronRight, CalendarDays, Wrench, FolderKanban, Banknote } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { ProjectEditor } from '@/components/admin/record-editor';
import { trackerListQuery, trackerOverviewQuery } from '@/lib/tracker.queries';
import { PROJECT_STAGES, STAGE_LABELS, displayDate } from '@/lib/tracker';
import { adminHead } from '@/lib/admin-head';
export const Route = createFileRoute('/_authenticated/admin/')({
 staticData: { sitemap: false },
 validateSearch: (s: Record<string, unknown>): { page?: number; q?: string; stage?: string } => ({ ...(Number(s['page']) > 0 ? { page: Math.floor(Number(s['page'])) } : {}), ...(typeof s['q'] === 'string' ? { q: s['q'].slice(0,160) } : {}), ...(typeof s['stage'] === 'string' && PROJECT_STAGES.some(v => v === s['stage']) ? { stage: s['stage'] } : {}) }),
 loaderDeps: ({ search }) => ({ page: search.page ?? 0, q: search.q ?? '', stage: search.stage ?? '' }),
 loader: ({ context, deps }) => Promise.all([context.queryClient.ensureQueryData(trackerListQuery(deps.page, deps.q, deps.stage)), context.queryClient.ensureQueryData(trackerOverviewQuery())]),
 head: () => adminHead('Installation projects', 'Private Lomia Energy installation schedules, assessments and after-sales follow-ups.'),
 component: ProjectDashboard,
});
function ProjectDashboard() {
 const search = Route.useSearch(); const page = search.page ?? 0; const { data } = useSuspenseQuery(trackerListQuery(page, search.q ?? '', search.stage ?? '')); const { data: overview } = useSuspenseQuery(trackerOverviewQuery());
 const [creating, setCreating] = useState(false); const qc = useQueryClient(); const navigate = useNavigate();
 function find(e: FormEvent<HTMLFormElement>) { e.preventDefault(); const q = String(new FormData(e.currentTarget).get('q') ?? ''); void navigate({ to: '/admin', search: { q, ...(search.stage ? { stage: search.stage } : {}) } }); }
 return <>
  <div className="flex flex-wrap items-end justify-between gap-4"><div><p className="text-sm font-semibold text-muted-foreground">INSTALLATIONS & AFTER-SALES</p><h1 className="mt-2 text-3xl font-bold text-navy">Project register</h1></div><Button onClick={() => setCreating(true)}><Plus />New project</Button></div>
  <div className="mt-8 grid gap-6 border-y py-6 sm:grid-cols-3">{[{ label: 'Active projects', value: overview.active, icon: FolderKanban }, { label: 'Open service cases', value: overview.openService, icon: Wrench }, { label: 'Overdue instalments', value: overview.overduePayments, icon: Banknote }].map(m => <div key={m.label} className="flex items-center gap-4"><m.icon className="size-6 text-sun"/><div><p className="text-3xl font-bold text-navy">{m.value}</p><p className="text-sm text-muted-foreground">{m.label}</p></div></div>)}</div>
  <div className="mt-8 grid gap-8 xl:grid-cols-[minmax(0,1fr)_18rem]">
   <section className="min-w-0">
    <div className="flex flex-wrap gap-3"><form onSubmit={find} className="flex min-w-0 flex-1 gap-2"><Input name="q" key={search.q} defaultValue={search.q ?? ''} aria-label="Search projects" placeholder="Customer, site, phone or project number" className="min-w-0"/><Button type="submit" variant="outline" size="icon" aria-label="Search projects" title="Search"><Search /></Button></form><Select value={search.stage || 'all'} onValueChange={stage => { void navigate({ to: '/admin', search: { ...(search.q ? { q: search.q } : {}), ...(stage !== 'all' ? { stage } : {}) } }); }}><SelectTrigger className="w-44" aria-label="Project stage"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="all">All stages</SelectItem>{PROJECT_STAGES.map(stage => <SelectItem key={stage} value={stage}>{STAGE_LABELS[stage]}</SelectItem>)}</SelectContent></Select></div>
    <div className="relative mt-5 overflow-x-auto"><table className="w-full text-left text-sm"><thead className="border-y bg-muted"><tr><th className="p-3">Project / customer</th><th className="p-3">Location</th><th className="p-3">Stage</th><th className="p-3">Installation</th><th className="p-3"><span className="sr-only">Open</span></th></tr></thead><tbody>{data.projects.map(p => <tr key={p.id} className="border-b"><td className="p-3"><Link to="/admin/projects/$id" params={{ id: p.id }} className="font-semibold text-navy hover:underline">{p.site_name}</Link><p className="mt-1 text-xs text-muted-foreground">{p.project_number} · {p.customer_name}</p></td><td className="p-3">{p.location}</td><td className="p-3"><span className={p.status === 'commissioned' ? 'text-success' : 'text-navy'}>{STAGE_LABELS[p.status] ?? p.status}</span></td><td className="whitespace-nowrap p-3">{displayDate(p.installation_date)}</td><td className="p-3"><Button asChild variant="ghost" size="icon"><Link to="/admin/projects/$id" params={{ id: p.id }} aria-label={`Open ${p.site_name}`}><ArrowRight /></Link></Button></td></tr>)}</tbody></table></div>
    {!data.projects.length && <div className="border-b py-12 text-center"><FolderKanban className="mx-auto mb-3 size-8 text-muted-foreground"/><p className="font-semibold">{search.q || search.stage ? 'No matching projects' : 'No projects yet'}</p></div>}
    <div className="mt-4 flex items-center justify-between"><span className="text-sm text-muted-foreground">{data.count} projects · Page {page + 1}</span><div className="flex gap-2"><Button variant="outline" size="icon" aria-label="Previous page" disabled={page === 0} onClick={() => navigate({ to: '/admin', search: { ...search, page: page - 1 } })}><ChevronLeft /></Button><Button variant="outline" size="icon" aria-label="Next page" disabled={(page + 1) * 30 >= data.count} onClick={() => navigate({ to: '/admin', search: { ...search, page: page + 1 } })}><ChevronRight /></Button></div></div>
   </section>
   <aside className="border-t pt-5 xl:border-l xl:border-t-0 xl:pl-6 xl:pt-0"><h2 className="flex items-center gap-2 text-base font-bold"><CalendarDays className="size-4 text-sun"/>Installation schedule</h2><div className="mt-4 divide-y">{overview.scheduled.map(p => <Link key={p.id} to="/admin/projects/$id" params={{ id: p.id }} className="block py-4"><p className="text-xs font-semibold text-sun">{displayDate(p.installation_date)}</p><p className="mt-1 font-semibold">{p.site_name}</p><p className="mt-1 text-xs text-muted-foreground">{p.technician || 'Team not assigned'}</p></Link>)}</div>{!overview.scheduled.length && <p className="mt-5 text-sm text-muted-foreground">No installations scheduled.</p>}</aside>
  </div>
  <Dialog open={creating} onOpenChange={setCreating}><DialogContent className="max-h-[90dvh] max-w-3xl overflow-y-auto"><DialogTitle>New installation project</DialogTitle><DialogDescription>Customer and site record</DialogDescription><ProjectEditor onSaved={async id => { setCreating(false); await qc.invalidateQueries({ queryKey: ['tracker'] }); await navigate({ to: '/admin/projects/$id', params: { id } }); }} /></DialogContent></Dialog>
 </>;
}
