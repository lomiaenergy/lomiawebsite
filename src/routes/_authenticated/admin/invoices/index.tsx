import { createFileRoute, Link, useNavigate } from '@tanstack/react-router';
import { useSuspenseQuery } from '@tanstack/react-query';
import { FilePlus2, ArrowUpRight, ChevronLeft, ChevronRight, Search } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { invoiceListQuery } from '@/lib/invoices.queries';
import { adminHead } from '@/lib/admin-head';
import { formatKES } from '@/lib/format';
import { displayDate } from '@/lib/tracker';
export const Route = createFileRoute('/_authenticated/admin/invoices/')({
 staticData: { sitemap: false },
 validateSearch: (s: Record<string, unknown>): { page?: number; q?: string } => ({ ...(Number(s['page']) > 0 ? { page: Math.min(100000, Math.floor(Number(s['page']))) } : {}), ...(typeof s['q'] === 'string' && s['q'] ? { q: s['q'].slice(0, 100) } : {}) }),
 loaderDeps: ({ search }) => ({ page: search.page ?? 0, q: search.q ?? '' }),
 loader: ({ context, deps }) => context.queryClient.ensureQueryData(invoiceListQuery(deps.page, deps.q)),
 head: () => adminHead('Invoices', 'Private Lomia Energy invoice draft register and eTIMS preparation.'), component: Invoices,
});
function Invoices() {
 const { page = 0, q = '' } = Route.useSearch(); const { data } = useSuspenseQuery(invoiceListQuery(page, q)); const navigate = useNavigate(); const [search, setSearch] = useState(q);
 return <><div className="flex flex-wrap items-center justify-between gap-4"><div><p className="text-sm font-semibold text-sun">Lomia Energy accounts</p><h1 className="mt-1 text-3xl font-bold text-navy">Invoices</h1></div><Button asChild><Link to="/admin/invoices/new"><FilePlus2 />New invoice</Link></Button></div><div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-y py-4"><span className="text-sm text-muted-foreground">{data.count} invoice drafts</span><form className="flex w-full gap-2 sm:w-auto" onSubmit={e => { e.preventDefault(); void navigate({ to: '/admin/invoices', search: { page: 0, q: search } }); }}><Input aria-label="Search invoices" placeholder="Customer or draft number" value={search} onChange={e => setSearch(e.target.value)} maxLength={100} /><Button type="submit" variant="outline" size="icon" aria-label="Search"><Search /></Button></form></div><div className="relative mt-6 overflow-x-auto"><table className="w-full min-w-[600px] text-left text-sm"><thead className="border-b text-muted-foreground"><tr>{['Invoice','Customer','Date','Total (KES)','Status',''].map((h, i) => <th key={i} className="px-3 py-3 font-medium">{h}</th>)}</tr></thead><tbody className="divide-y">{data.rows.map(r => <tr key={r.id}><td className="px-3 py-5 font-semibold text-navy"><Link to="/admin/invoices/$id" params={{ id: r.id }}>{r.draft_number}</Link></td><td className="px-3 py-5">{r.customer_name}</td><td className="px-3 py-5">{displayDate(r.invoice_date)}</td><td className="px-3 py-5 font-semibold">{formatKES(r.total_kes)}</td><td className="px-3 py-5"><span className="text-sun">Draft · eTIMS pending</span></td><td><Button asChild variant="ghost" size="icon"><Link to="/admin/invoices/$id" params={{ id: r.id }} aria-label={`Open ${r.draft_number}`}><ArrowUpRight /></Link></Button></td></tr>)}</tbody></table></div>{!data.rows.length && <p className="border-b py-12 text-center text-muted-foreground">{q ? 'No matching invoices.' : 'No invoices yet.'}</p>}<div className="mt-6 flex items-center justify-between"><p className="text-sm text-muted-foreground">Page {page + 1}</p><div className="flex gap-2"><Button variant="outline" size="icon" disabled={!page} aria-label="Previous page" onClick={() => navigate({ to: '/admin/invoices', search: { q, page: page - 1 } })}><ChevronLeft /></Button><Button variant="outline" size="icon" disabled={(page + 1) * 20 >= data.count} aria-label="Next page" onClick={() => navigate({ to: '/admin/invoices', search: { q, page: page + 1 } })}><ChevronRight /></Button></div></div></>;
}