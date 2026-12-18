import { useState } from 'react';
import { Link } from '@tanstack/react-router';
import { useQueryClient, useSuspenseQuery } from '@tanstack/react-query';
import { useServerFn } from '@tanstack/react-start';
import { Copy, ExternalLink, Link2, RefreshCw, X, Check } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { invoicePaymentsQuery } from '@/lib/invoices.queries';
import { createInvoicePaymentLink, revokeInvoicePaymentLink, reviewInvoiceMpesa } from '@/lib/invoices.functions';
import { invoiceMoney, type InvoiceReviewInput } from '@/lib/invoice-payments';
import { SITE, MPESA } from '@/lib/site';

export function InvoicePayments({ id }: { id: string }) {
 const { data } = useSuspenseQuery(invoicePaymentsQuery(id)); const qc = useQueryClient();
 const create = useServerFn(createInvoicePaymentLink); const revoke = useServerFn(revokeInvoicePaymentLink); const review = useServerFn(reviewInvoiceMpesa);
 const [busy, setBusy] = useState(false); const [checked, setChecked] = useState<Record<string, boolean>>({}); const [dates, setDates] = useState<Record<string, string>>({});
 const token = data.invoice.payment_token; const expires = data.invoice.payment_link_expires_at;
 const active = token && expires && new Date(expires).getTime() > Date.now();
 const url = token ? `${SITE.url}/invoice-payment/${token}` : '';
 async function run(action: () => Promise<unknown>, message: string) { setBusy(true); try { await action(); await Promise.all([qc.invalidateQueries({ queryKey: ['invoices'] }), qc.invalidateQueries({ queryKey: ['tracker'] })]); toast.success(message); } catch (e) { toast.error(e instanceof Error ? e.message : 'Could not update payments'); } finally { setBusy(false); } }
 function reviewPayment(input: InvoiceReviewInput) { return run(() => review({ data: input }), input.confirm ? 'Receipt confirmed and added to project' : 'Confirmation rejected'); }
 return <section className="mt-10 space-y-5 border-t pt-8" aria-label="Invoice M-Pesa payments">
  <div className="flex flex-wrap items-center justify-between gap-3"><h2 className="text-xl font-bold text-navy">M-Pesa payments</h2><Button variant="ghost" size="icon" title="Refresh payments" aria-label="Refresh payments" disabled={busy} onClick={() => run(() => qc.invalidateQueries({ queryKey: ['invoices', 'payments', id] }), 'Payments refreshed')}><RefreshCw /></Button></div>
  <p className="text-sm text-muted-foreground">KCB Paybill <strong>{MPESA.paybillDisplay}</strong> · Account <strong>{MPESA.accountDisplay}</strong></p>
  <dl className="grid gap-5 sm:grid-cols-3">{[{ label: 'Confirmed receipts', value: data.summary.received }, { label: 'Awaiting verification', value: data.summary.pending }, { label: data.summary.balance < 0 ? 'Customer credit' : 'Invoice balance', value: Math.abs(data.summary.balance) }].map(s => <div key={s.label}><dt className="text-sm text-muted-foreground">{s.label}</dt><dd className="mt-1 text-xl font-bold text-navy">{invoiceMoney(s.value)}</dd></div>)}</dl>
  {data.invoice.project_id ? <div className="space-y-3 border-y py-4">
   <div className="flex flex-wrap gap-2"><Button disabled={busy} variant="mpesa" onClick={() => run(() => create({ data: { id } }), active ? 'Old link replaced' : 'Payment link created')}><Link2 />{active ? 'Replace payment link' : 'Create payment link'}</Button>{token && <Button variant="outline" disabled={busy} onClick={() => run(() => revoke({ data: { id } }), 'Payment link revoked')}><X />Revoke link</Button>}{active && token && <Button asChild variant="outline"><Link to="/invoice-payment/$token" params={{ token }} target="_blank" rel="noreferrer">Open payment page <ExternalLink /></Link></Button>}</div>
   {active && <><Label htmlFor="invoice-payment-link">Customer payment link</Label><div className="flex min-w-0 gap-2"><Input id="invoice-payment-link" readOnly value={url} className="min-w-0" /><Button variant="outline" size="icon" aria-label="Copy payment link" title="Copy payment link" onClick={async () => { try { await navigator.clipboard.writeText(url); toast.success('Payment link copied'); } catch { toast.error('Copy the link from the field'); } }}><Copy /></Button></div><p className="text-xs text-muted-foreground">Expires {new Date(expires).toLocaleDateString('en-KE')}. Share privately with the customer. Replacing or revoking it stops access through the old link.</p></>}
  </div> : <p className="border-y py-4 text-sm text-muted-foreground">Link this invoice to an installation project and save it before creating a payment link.</p>}
  <div className="divide-y border-y">{data.submissions.map(s => <article key={s.id} className="space-y-3 py-5">
   <div className="flex flex-wrap justify-between gap-2"><p className="font-semibold">{invoiceMoney(s.amount_kes)} · <span className="font-mono">{s.mpesa_code}</span></p><span className={s.status === 'confirmed' ? 'text-sm font-semibold text-success' : 'text-sm font-semibold text-muted-foreground'}>{s.status === 'pending' ? 'Awaiting verification' : s.status === 'confirmed' ? 'Confirmed' : 'Rejected'}</span></div>
   <p className="text-xs text-muted-foreground">{s.phone} · Submitted {new Date(s.created_at).toLocaleString('en-KE')}{s.received_on ? ` · Received ${s.received_on}` : ''}</p>
   {s.status === 'pending' && <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end"><div className="space-y-3"><Label className="flex items-start gap-2"><Checkbox checked={checked[s.id] ?? false} onCheckedChange={v => setChecked(p => ({ ...p, [s.id]: v === true }))} /><span>I checked this code and amount against the M-Pesa / bank record.</span></Label><div className="grid max-w-xs gap-2"><Label htmlFor={`received-${s.id}`}>Date payment received</Label><Input id={`received-${s.id}`} type="date" max={new Date().toISOString().slice(0, 10)} value={dates[s.id] ?? new Date().toISOString().slice(0, 10)} onChange={e => setDates(p => ({ ...p, [s.id]: e.target.value }))} /></div></div><div className="flex flex-wrap gap-2"><Button variant="outline" disabled={busy} onClick={() => reviewPayment({ id: s.id, confirm: false, verified: false, received_on: null })}><X />Reject</Button><Button variant="mpesa" disabled={busy || !checked[s.id]} onClick={() => reviewPayment({ id: s.id, confirm: true, verified: checked[s.id] ?? false, received_on: dates[s.id] ?? new Date().toISOString().slice(0, 10) })}><Check />Confirm receipt</Button></div></div>}
   {s.payment_id && data.invoice.project_id && <Link to="/admin/projects/$id" params={{ id: data.invoice.project_id }} className="inline-flex items-center gap-2 text-sm text-navy">View project receipt <ExternalLink className="size-4" /></Link>}
  </article>)}</div>
  {!data.submissions.length && <p className="text-sm text-muted-foreground">No M-Pesa confirmations submitted.</p>}
 </section>;
}
