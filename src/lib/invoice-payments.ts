import { z } from 'zod';
export const paymentTokenSchema = z.object({ token: z.string().uuid() });
export const invoiceMpesaSchema = paymentTokenSchema.extend({
 amount_kes: z.number().int('Use whole KES').min(1).max(1000000000),
 mpesa_code: z.string().trim().toUpperCase().regex(/^[A-Z0-9]{10}$/, 'Enter the 10-character M-Pesa confirmation code'),
 phone: z.string().trim().transform(v => v.replace(/\s/g, '')).refine(v => /^(\+?254|0)(7|1)\d{8}$/.test(v), 'Enter a valid Kenyan phone number'),
});
export const invoiceReviewSchema = z.object({ id: z.string().uuid(), confirm: z.boolean(), verified: z.boolean(), received_on: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).nullable() }).refine(v => !v.confirm || (v.verified && v.received_on !== null), 'Check the actual payment before confirming');
export type InvoiceMpesaInput = z.infer<typeof invoiceMpesaSchema>;
export type InvoiceReviewInput = z.infer<typeof invoiceReviewSchema>;
export function invoicePaymentSummary(total: number, submissions: { amount_kes: number; status: string }[]) {
 const received = submissions.filter(s => s.status === 'confirmed').reduce((sum, s) => sum + s.amount_kes, 0);
 const pending = submissions.filter(s => s.status === 'pending').reduce((sum, s) => sum + s.amount_kes, 0);
 return { received, pending, balance: Math.round((total - received) * 100) / 100 };
}
export const invoiceMoney = (amount: number) => new Intl.NumberFormat('en-KE', { style: 'currency', currency: 'KES', minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(amount);
