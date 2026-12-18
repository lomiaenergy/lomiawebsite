import { createFileRoute, Link, useNavigate } from '@tanstack/react-router';
import { useQueryClient, useSuspenseQuery } from '@tanstack/react-query';
import { useServerFn } from '@tanstack/react-start';
import { useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Plus } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { trackerInboxQuery } from '@/lib/tracker.queries';
import { convertToProject } from '@/lib/tracker.functions';
import { formatKES } from '@/lib/format';
import { displayDate } from '@/lib/tracker';
import { adminHead } from '@/lib/admin-head';
export const Route = createFileRoute('/_authenticated/admin/inbox')({
 staticData: { sitemap: false },
 validateSearch: (s: Record<string, unknown>): { page?: number } => Number(s['page']) > 0 ? { page: Math.floor(Number(s['page'])) } : {},
 loaderDeps: ({ search }) => ({ page: search.page ?? 0 }),
 loader: ({ context, deps }) => context.queryClient.ensureQueryData(trackerInboxQuery(deps.page)),
 head: () => adminHead('Quotes & orders', 'Private website enquiries and customer orders linked to installation projects.'),
 component: AdminInbox,
});
function AdminInbox() {
 const { page = 0 } = Route.useSearch(); const { data } = useSuspenseQuery(trackerInboxQuery(page)); const convert = useServerFn(convertToProject); const navigate = useNavigate(); const qc = useQueryClient(); const [busy, setBusy] = useState<string | null>(null);
 async function create(id: string, source: 'quote' | 'order') { setBusy(id); try { const row = await convert({ data: { id, source } }); await qc.invalidateQueries({ queryKey: ['tracker'] }); await navigate({ to: '/admin/projects/$id', params: { id: row.id } }); } catch (err) { toast.error(err instanceof Error ? err.message : 'Could not create project'); } finally { setBusy(null); } }
 function projectButton(linked: { id: string } | null, id: string, source: 'quote' | 'order') { return linked ? <Button asChild variant="outline"><Link to="/admin/projects/$id" params={{ id: linked.id }}>Open project <ArrowRight /></Link></Button> : <Button variant="outline" disabled={busy !== null} onClick={() => create(id, source)}><Plus />{busy === id ? 'Creating…' : 'Create project'}</Button>; }
 return <><h1 className="text-3xl font-bold text-navy">Quotes & orders</h1><Tabs defaultValue="quotes" className="mt-6"><TabsList><TabsTrigger value="quotes">Quote requests ({data.quoteCount})</TabsTrigger><TabsTrigger value="orders">Shop orders ({data.orderCount})</TabsTrigger></TabsList>
  <TabsContent value="quotes" className="mt-6"><div className="divide-y border-y">{data.quotes.map(q => <article key={q.id} className="py-6"><div className="flex flex-wrap items-start justify-between gap-4"><div><h2 className="text-lg font-bold">{q.name}</h2><p className="mt-1 text-sm text-muted-foreground">{q.contact} · {q.location || 'Location not specified'} · {displayDate(q.created_at)}</p><p className="mt-2 text-sm font-semibold text-sun">{q.project_type || 'Solar enquiry'}</p></div>{projectButton(q.installation_projects, q.id, 'quote')}</div>{q.details && <p className="mt-4 whitespace-pre-wrap text-sm">{q.details}</p>}{q.sizing && <details className="mt-3 text-sm"><summary className="cursor-pointer text-navy">Customer assessment</summary><pre className="mt-2 max-h-64 overflow-auto whitespace-pre-wrap break-words rounded-md bg-muted p-4 text-xs">{JSON.stringify(q.sizing,null,2)}</pre></details>}</article>)}</div>{!data.quotes.length && <p className="py-10 text-muted-foreground">No quote requests.</p>}</TabsContent>
  <TabsContent value="orders" className="mt-6"><div className="divide-y border-y">{data.orders.map(o => <article key={o.id} className="py-6"><div className="flex flex-wrap items-start justify-between gap-4"><div><p className="text-xs font-semibold text-sun">{o.order_number} · {o.status.replaceAll('_',' ')}</p><h2 className="mt-2 text-lg font-bold">{o.customer_name}</h2><p className="mt-1 text-sm text-muted-foreground">{o.phone} · {o.town}, {o.county}</p><p className="mt-3 font-semibold">{formatKES(o.total_kes)}</p>{o.mpesa_code && <p className="mt-2 text-sm">Submitted M-Pesa code: {o.mpesa_code}</p>}<p className="mt-2 text-xs text-muted-foreground">{o.wants_installation ? 'Installation requested' : 'Supply order'} · {displayDate(o.created_at)}</p></div>{projectButton(o.installation_projects, o.id, 'order')}</div></article>)}</div>{!data.orders.length && <p className="py-10 text-muted-foreground">No shop orders.</p>}</TabsContent>
 </Tabs><div className="mt-6 flex items-center justify-between"><span className="text-sm text-muted-foreground">Page {page + 1}</span><div className="flex gap-2"><Button variant="outline" size="icon" disabled={page === 0} aria-label="Previous page" onClick={() => navigate({ to: '/admin/inbox', search: { page: page - 1 } })}><ChevronLeft /></Button><Button variant="outline" size="icon" disabled={(page + 1)*20 >= Math.max(data.quoteCount,data.orderCount)} aria-label="Next page" onClick={() => navigate({ to: '/admin/inbox', search: { page: page + 1 } })}><ChevronRight /></Button></div></div></>;
}
