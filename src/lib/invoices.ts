import { z } from 'zod';
import { MPESA } from './site';

const pin = z.string().trim().toUpperCase().refine(v => !v || /^[A-Z]\d{9}[A-Z]$/.test(v), 'Use a valid KRA PIN, for example A123456789B');
const date = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Choose a date').refine(v => { const d = new Date(v); return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === v; }, 'Choose a valid date');
export const invoiceItemSchema = z.object({ item_code: z.string().trim().max(100), description: z.string().trim().min(1, 'Enter an item description').max(2000), quantity: z.number().positive().max(1000000).refine(v => Math.abs(v * 1000 - Math.round(v * 1000)) < 0.00001, 'Use up to three decimal places'), unit_price_kes: z.number().min(0).max(100000000).refine(v => Math.abs(v * 100 - Math.round(v * 100)) < 0.00001, 'Use up to two decimal places'), tax_category: z.enum(['standard', 'zero_rated', 'exempt']) });
export const sellerSchema = z.object({ name: z.string().trim().min(1).max(200), pin: pin.refine(v => !!v, 'Supplier PIN is required'), address: z.string().trim().min(1).max(1000), email: z.string().email(), phone: z.string().max(200) });
export const invoiceSchema = z.object({ id: z.string().uuid().optional(), revision: z.number().int().positive().optional(), project_id: z.string().uuid().nullable(), customer_name: z.string().trim().min(1, 'Enter the customer name').max(200), customer_pin: pin, customer_address: z.string().trim().max(1000), invoice_date: date, due_date: date.nullable(), notes: z.string().trim().max(3000), seller: sellerSchema, payment_details: z.string().trim().min(1).max(2000), items: z.array(invoiceItemSchema).min(1).max(100) }).refine(v => !v.due_date || v.due_date >= v.invoice_date, { message: 'Due date cannot be before the invoice date', path: ['due_date'] });
export type InvoiceItem = z.infer<typeof invoiceItemSchema>;
export type InvoiceDraft = z.infer<typeof invoiceSchema>;
export const invoiceSeller = { name: 'LOMIA ENERGY LIMITED', pin: 'P051392542Y', address: 'P.O. Box 01472-00100, Nairobi, Kenya\nNairobi Office: Lenwood Building\nLodwar Office: Lomia Plaza Building, Lodwar Municipal Road, 68-30500 Lodwar', email: 'info@lomiaenergy.com', phone: '+254 701 999 966 / +254 707 693 326 / +254 722 666 818' };
export const invoicePaymentDetails = `BANK NAME: EQUITY BANK KENYA\nBRANCH: LODWAR BRANCH\nACCOUNT NUMBER: 0990287125411\nSWIFT CODE: EQBLKENA\nM-PESA: KCB PAYBILL ${MPESA.paybill}, ACCOUNT ${MPESA.account}\nSubmit your M-Pesa confirmation code using the payment link. Subject to staff verification.`;
export const emptyInvoiceItem = (): InvoiceItem => ({ item_code: '', description: '', quantity: 1, unit_price_kes: 0, tax_category: 'standard' });
const round = (v: number) => Math.round((v + Number.EPSILON) * 100) / 100;
export function invoiceTotals(items: InvoiceItem[]) {
 const lines = items.map(i => { const gross = round(i.quantity * i.unit_price_kes); const net = round(gross / (i.tax_category === 'standard' ? 1.16 : 1)); return { net, vat: round(gross - net), gross }; });
 return { lines, subtotal: round(lines.reduce((s, l) => s + l.net, 0)), vat: round(lines.reduce((s, l) => s + l.vat, 0)), total: round(lines.reduce((s, l) => s + l.gross, 0)) };
}