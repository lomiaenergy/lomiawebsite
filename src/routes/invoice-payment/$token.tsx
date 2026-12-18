import { createFileRoute, notFound, type ErrorComponentProps } from '@tanstack/react-router';
import { useQueryClient, useSuspenseQuery } from '@tanstack/react-query';
import { useServerFn } from '@tanstack/react-start';
import { useState } from 'react';
import { Smartphone, RefreshCw, CheckCircle2, MessageCircle } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { MPESA, whatsappLink } from '@/lib/site';
import { invoiceMpesaSchema, invoiceMoney } from '@/lib/invoice-payments';
import { submitInvoiceMpesa } from '@/lib/invoices.functions';
import { publicInvoicePaymentQuery } from '@/lib/invoices.queries';
export const Route = createFileRoute('/invoice-payment/$token')({
 staticData: { sitemap: false },
 loader: async ({ context, params }) => { if (!/^[0-9a-f-]{36}$/i.test(params.token)) throw notFound(); const result = await context.queryClient.ensureQueryData(publicInvoicePaymentQuery(params.token)); if (!result) throw notFound(); },
 head: () => ({ meta: [{ title: 'M-Pesa invoice payment | Lomia Energy' }, { name: 'description', content: 'Submit your M-Pesa confirmation for a Lomia Energy solar payment request.' }, { property: 'og:title', content: 'Lomia Energy invoice payment' }, { property: 'og:description', content: 'Private M-Pesa payment request for your solar project.' }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary' }, { name: 'robots', content: 'noindex,nofollow' }], links: [{ rel: 'stylesheet', href: 'data:text/css,' }] }),
 notFoundComponent: () => <section className="container-site py-16"><h1 className="text-3xl font-bold text-navy">Payment link unavailable</h1><p className="mt-3 text-muted-foreground">This link has expired or been revoked. Ask Lomia for a new payment link.</p></section>,
 errorComponent: ({ error, reset }: ErrorComponentProps) => <section className="container-site py-16"><h1 className="text-2xl font-bold text-navy">Payment unavailable</h1><p className="mt-3">{error instanceof Error ? error.message : 'Please try again later.'}</p><Button className="mt-4" onClick={reset}>Try again</Button></section>,
 component: PaymentPage,
});
function PaymentPage() {
 const { token } = Route.useParams(); const { data } = useSuspenseQuery(publicInvoicePaymentQuery(token)); const qc = useQueryClient(); const send = useServerFn(submitInvoiceMpesa);
 const [busy, setBusy] = useState(false); const [success, setSuccess] = useState(false); const [error, setError] = useState('');
 if (!data) return null;
 async function submit(e: React.FormEvent<HTMLFormElement>) {
  e.preventDefault(); const form = e.currentTarget; const f = new FormData(form);
  const parsed = invoiceMpesaSchema.safeParse({ token, amount_kes: Number(f.get('amount')), mpesa_code: String(f.get('code')), phone: String(f.get('phone')) });
  if (!parsed.success) { setError(parsed.error.issues[0]?.message ?? 'Check your payment details'); return; }
  setBusy(true); setError(''); try { await send({ data: parsed.data }); setSuccess(true); form.reset(); await qc.invalidateQueries({ queryKey: ['invoice-payment', token] }); } catch (e) { setError(e instanceof Error ? e.message : 'Could not submit payment'); } finally { setBusy(false); }
 }
 return <section className="container-site py-12"><div className="mx-auto max-w-3xl">
  <p className="font-semibold text-sun">Lomia Energy · {data.number}</p><h1 className="mt-2 text-3xl font-bold text-navy">M-Pesa payment request</h1><p className="mt-3 text-sm text-muted-foreground">Payment request only — not a KRA-validated tax invoice.</p>
  <dl className="mt-8 grid gap-5 border-y py-5 sm:grid-cols-3">{[{ label: 'Request total', value: data.total }, { label: 'Confirmed receipts', value: data.received }, { label: data.balance < 0 ? 'Customer credit' : 'Balance', value: Math.abs(data.balance) }].map(s => <div key={s.label}><dt className="text-sm text-muted-foreground">{s.label}</dt><dd className="mt-1 text-xl font-bold text-navy">{invoiceMoney(s.value)}</dd></div>)}</dl>
  {data.pending > 0 && <p className="mt-4 text-sm font-semibold text-sun">{invoiceMoney(data.pending)} awaiting staff verification.</p>}
  {data.balance <= 0 ? <div className="mt-6 flex items-center gap-3 text-success"><CheckCircle2 /><p className="font-semibold">Payment complete</p></div> : <div className="mt-8 space-y-5">
   <h2 className="flex items-center gap-2 text-xl font-bold text-navy"><Smartphone className="text-mpesa" />Pay with M-Pesa</h2>
   <ol className="list-decimal space-y-3 pl-5 text-sm"><li>Open M-Pesa → Lipa na M-Pesa → Pay Bill.</li><li>Business number: <strong className="text-lg text-navy">{MPESA.paybillDisplay}</strong> (KCB)</li><li>Account number: <strong className="text-lg text-navy">{MPESA.accountDisplay}</strong></li><li>Pay your agreed amount. Partial instalments are accepted.</li><li>Submit the SMS confirmation code and amount paid below. Never share your M-Pesa PIN.</li></ol>
   <form onSubmit={submit} className="space-y-4 border-y py-6"><div className="grid gap-4 sm:grid-cols-2"><div className="grid gap-2"><Label htmlFor="amount">Amount paid (whole KES)</Label><Input id="amount" name="amount" type="number" min="1" max="1000000000" step="1" required /></div><div className="grid gap-2"><Label htmlFor="code">M-Pesa confirmation code</Label><Input id="code" name="code" maxLength={10} required className="font-mono uppercase" /></div><div className="grid gap-2"><Label htmlFor="phone">Phone that paid</Label><Input id="phone" name="phone" type="tel" required /></div></div><Button type="submit" variant="mpesa" disabled={busy}>{busy ? 'Submitting…' : 'Submit confirmation'}</Button><p className="text-xs text-muted-foreground">The balance changes only after our team checks the payment.</p>{error && <p role="alert" className="text-sm text-destructive">{error}</p>}{success && <p role="status" className="text-sm font-semibold text-success">Confirmation submitted. Lomia will verify your payment.</p>}</form>
  </div>}
  <div className="mt-6 flex flex-wrap gap-3"><Button variant="outline" onClick={() => { void qc.invalidateQueries({ queryKey: ['invoice-payment', token] }); toast.success('Payment status refreshed'); }}><RefreshCw />Refresh status</Button><Button asChild variant="outline"><a href={whatsappLink(`Hello Lomia, about payment request ${data.number}.`)} target="_blank" rel="noreferrer"><MessageCircle />Contact Lomia</a></Button></div>
 </div></section>;
}
