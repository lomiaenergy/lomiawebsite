import { createMiddleware, createServerFn } from '@tanstack/react-start';
import { z } from 'zod';
import { requireSupabaseAuth } from '@/integrations/supabase/auth-middleware';
import { invoiceSchema, type InvoiceDraft } from './invoices';
import { hasTrackerAccess } from './tracker';
import { invoiceMpesaSchema, invoiceReviewSchema, paymentTokenSchema, invoicePaymentSummary, type InvoiceMpesaInput, type InvoiceReviewInput } from './invoice-payments';
import { setResponseHeader } from '@tanstack/react-start/server';
const requireInvoiceStaff = createMiddleware({ type: 'function' }).middleware([requireSupabaseAuth]).server(async ({ context, next }) => {
 const { data, error } = await context.supabase.from('user_roles').select('role').eq('user_id', context.userId);
 if (error || !hasTrackerAccess((data ?? []).map(r => r.role))) throw new Error('Staff access required.');
 return next();
});
export const invoiceList = createServerFn({ method: 'GET' }).middleware([requireInvoiceStaff]).inputValidator((v: { page: number; search: string }) => z.object({ page: z.number().int().min(0).max(100000), search: z.string().trim().max(100) }).parse(v)).handler(async ({ data, context }) => {
 let q = context.supabase.from('invoice_drafts').select('id,draft_number,customer_name,invoice_date,total_kes,status,project_id', { count: 'exact' }).order('created_at', { ascending: false });
 const term = data.search.replace(/[%,()]/g, ''); if (term) q = q.or(`customer_name.ilike.%${term}%,draft_number.ilike.%${term}%`);
 const { data: rows, error, count } = await q.range(data.page * 20, data.page * 20 + 19);
 if (error) throw new Error('Could not load invoices.'); return { rows: rows ?? [], count: count ?? 0 };
});
export const invoiceDetail = createServerFn({ method: 'GET' }).middleware([requireInvoiceStaff]).inputValidator((v: { id: string }) => z.object({ id: z.string().uuid() }).parse(v)).handler(async ({ data, context }) => {
 const { data: row, error } = await context.supabase.from('invoice_drafts').select('*,invoice_draft_items(*)').eq('id', data.id).single();
 if (error || !row) throw new Error('Invoice not found.');
 const draft = invoiceSchema.parse({ ...row, items: row.invoice_draft_items.sort((a, b) => a.position - b.position) });
 return { draft, number: row.draft_number, updatedAt: row.updated_at, total: row.total_kes };
});
export const saveInvoice = createServerFn({ method: 'POST' }).middleware([requireInvoiceStaff]).inputValidator((v: InvoiceDraft) => invoiceSchema.parse(v)).handler(async ({ data, context }) => {
 const { data: id, error } = await context.supabase.rpc('save_invoice_draft', { _draft: JSON.parse(JSON.stringify(data)) });
 if (error || !id) throw new Error(error?.message.includes('Draft changed') ? 'Another staff member changed this draft. Reload before saving.' : error?.message.includes('Payment request active') ? 'This invoice has a payment request. Its total and linked project cannot change. Revoke an unused link first, or create a new draft.' : 'Could not save the invoice. Check the details and try again.');
 return { id };
});
const invoiceId = z.object({ id: z.string().uuid() });
export const invoicePayments = createServerFn({ method: 'GET' }).middleware([requireInvoiceStaff]).inputValidator((v: { id: string }) => invoiceId.parse(v)).handler(async ({ data, context }) => {
 setResponseHeader('Cache-Control', 'private, no-store');
 const { data: invoice, error } = await context.supabase.from('invoice_drafts').select('payment_token,payment_link_expires_at,total_kes,project_id').eq('id', data.id).single();
 const { data: submissions, error: submissionError } = await context.supabase.from('invoice_mpesa_submissions').select('*').eq('invoice_id', data.id).order('created_at', { ascending: false });
 if (error || submissionError || !invoice) throw new Error('Could not load invoice payments.');
 return { invoice, submissions: submissions ?? [], summary: invoicePaymentSummary(invoice.total_kes, submissions ?? []) };
});
export const createInvoicePaymentLink = createServerFn({ method: 'POST' }).middleware([requireInvoiceStaff]).inputValidator((v: { id: string }) => invoiceId.parse(v)).handler(async ({ data, context }) => {
 const { data: token, error } = await context.supabase.rpc('create_invoice_payment_link', { _invoice_id: data.id });
 if (error || !token) throw new Error('Save a positive invoice linked to a project first.');
 return { token };
});
export const revokeInvoicePaymentLink = createServerFn({ method: 'POST' }).middleware([requireInvoiceStaff]).inputValidator((v: { id: string }) => invoiceId.parse(v)).handler(async ({ data, context }) => {
 const { error } = await context.supabase.rpc('revoke_invoice_payment_link', { _invoice_id: data.id });
 if (error) throw new Error('Could not revoke payment link.'); return { ok: true };
});
export const reviewInvoiceMpesa = createServerFn({ method: 'POST' }).middleware([requireInvoiceStaff]).inputValidator((v: InvoiceReviewInput) => invoiceReviewSchema.parse(v)).handler(async ({ data, context }) => {
 const { data: paymentId, error } = await context.supabase.rpc('review_invoice_mpesa', { _id: data.id, _confirm: data.confirm, _received_on: data.received_on ?? '' });
 if (error) throw new Error(error.message.includes('already recorded') ? 'This M-Pesa code is already recorded. Do not count it twice.' : 'Could not review payment. Check the receipt date and refresh.');
 return { paymentId };
});
// The opaque payment token is a capability, not an invoice ID. Never return customer,
// site, phone, item, or confirmation-code data through this public path.
export const publicInvoicePayment = createServerFn({ method: 'GET' }).inputValidator((v: { token: string }) => paymentTokenSchema.parse(v)).handler(async ({ data }) => {
 setResponseHeader('Cache-Control', 'no-store');
 const { supabaseAdmin } = await import('@/integrations/supabase/client.server');
 const { data: invoice, error } = await supabaseAdmin.from('invoice_drafts').select('id,draft_number,total_kes').eq('payment_token', data.token).gt('payment_link_expires_at', new Date().toISOString()).not('project_id', 'is', null).maybeSingle();
 if (error) throw new Error('Payment service unavailable.'); if (!invoice) return null;
 const { data: submissions, error: submissionError } = await supabaseAdmin.from('invoice_mpesa_submissions').select('status,amount_kes').eq('invoice_id', invoice.id);
 if (submissionError) throw new Error('Payment service unavailable.');
 return { number: invoice.draft_number, total: invoice.total_kes, ...invoicePaymentSummary(invoice.total_kes, submissions ?? []) };
});
export const submitInvoiceMpesa = createServerFn({ method: 'POST' }).inputValidator((v: InvoiceMpesaInput) => invoiceMpesaSchema.parse(v)).handler(async ({ data }) => {
 const { supabaseAdmin } = await import('@/integrations/supabase/client.server');
 const { error } = await supabaseAdmin.rpc('submit_invoice_mpesa', { _token: data.token, _amount: data.amount_kes, _code: data.mpesa_code, _phone: data.phone });
 if (error) throw new Error(error.code === '23505' || error.message.includes('already recorded') ? 'This M-Pesa code has already been submitted. Contact Lomia if it needs correction.' : error.message.includes('Too many') ? 'Too many submissions. Contact Lomia for assistance.' : 'Could not submit payment. Check the link and try again.');
 return { ok: true };
});