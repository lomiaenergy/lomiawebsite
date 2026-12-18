import { describe, expect, it } from 'vitest';
import { hasTrackerAccess, canManageStaff, paymentSummary, paymentSchema } from './tracker';
describe('Private installation tracker', () => {
 it('denies project history access to ordinary and unauthorised accounts', () => { expect(hasTrackerAccess([])).toBe(false); expect(hasTrackerAccess(['user'])).toBe(false); expect(hasTrackerAccess(['admin'])).toBe(true); expect(hasTrackerAccess(['moderator'])).toBe(true); });
 it('reserves staff access management for administrators', () => { expect(canManageStaff(['moderator'])).toBe(false); expect(canManageStaff(['user'])).toBe(false); expect(canManageStaff(['admin'])).toBe(true); });
 it('does not count a planned instalment as money received', () => { expect(paymentSummary(200000, [{ amount_kes: 50000, status: 'received' }, { amount_kes: 150000, status: 'planned' }])).toEqual({ received: 50000, balance: 150000, planned: 150000 }); });
 it('requires a received date when recording payment', () => { expect(paymentSchema.safeParse({ project_id: '00000000-0000-4000-8000-000000000001', amount_kes: 50000, status: 'received', due_on: null, received_on: null, reference: '', notes: '' }).success).toBe(false); });
});
