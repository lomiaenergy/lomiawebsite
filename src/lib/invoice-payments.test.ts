import { describe, expect, it } from 'vitest';
import { invoiceMpesaSchema, invoiceReviewSchema, invoicePaymentSummary } from './invoice-payments';
import { MPESA } from './site';
const token = 'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa';
describe('Invoice M-Pesa payments', () => {
 it('uses the confirmed KCB Paybill and account', () => { expect(MPESA.paybill).toBe('522533'); expect(MPESA.account).toBe('811075'); });
 it('does not count pending or rejected codes as receipts', () => { expect(invoicePaymentSummary(100000, [{ amount_kes: 25000, status: 'confirmed' }, { amount_kes: 50000, status: 'pending' }, { amount_kes: 10000, status: 'rejected' }])).toEqual({ received: 25000, pending: 50000, balance: 75000 }); });
 it('requires staff verification before confirming', () => { const data = { id: token, confirm: true, verified: false, received_on: '2026-12-07' }; expect(invoiceReviewSchema.safeParse(data).success).toBe(false); expect(invoiceReviewSchema.safeParse({ ...data, verified: true }).success).toBe(true); expect(invoiceReviewSchema.safeParse({ ...data, verified: true, received_on: null }).success).toBe(false); });
 it('validates and normalizes M-Pesa inputs', () => { const data = { token, amount_kes: 25000, mpesa_code: 'abc1234567', phone: '0701 999 966' }; expect(invoiceMpesaSchema.parse(data)).toMatchObject({ mpesa_code: 'ABC1234567', phone: '0701999966' }); expect(invoiceMpesaSchema.safeParse({ ...data, amount_kes: 0 }).success).toBe(false); expect(invoiceMpesaSchema.safeParse({ ...data, mpesa_code: 'ABC' }).success).toBe(false); });
});
