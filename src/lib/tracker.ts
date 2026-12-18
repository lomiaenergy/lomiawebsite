import { z } from 'zod';
import type { Database } from '@/integrations/supabase/types';

export const PROJECT_STAGES = ['assessment', 'payment_plan', 'scheduled', 'installing', 'commissioned', 'cancelled'] as const;
export const STAGE_LABELS: Record<string, string> = { assessment: 'Assessment', payment_plan: 'Payment plan', scheduled: 'Scheduled', installing: 'Installing', commissioned: 'Commissioned', cancelled: 'Cancelled' };
const short = z.string().trim().max(160);
const notes = z.string().trim().max(6000);
const date = z.string().regex(/^\d{4}-\d{2}-\d{2}$/).refine(v => !Number.isNaN(Date.parse(v)), 'Enter a valid date').nullable();
export const projectSchema = z.object({
  id: z.string().uuid().optional(), customer_name: short.min(2), phone: short.min(6), email: z.string().trim().email().max(160).or(z.literal('')).nullable(),
  site_name: short.min(2), location: short.min(2), assessment: notes, system_summary: notes,
  status: z.enum(PROJECT_STAGES), agreed_total_kes: z.number().int().min(0).max(1000000000), payment_plan: notes,
  installation_date: date, technician: short, commissioning_date: date, commissioning_notes: notes,
});
export type ProjectInput = z.infer<typeof projectSchema>;
export const equipmentSchema = z.object({ project_id: z.string().uuid(), equipment_type: short.min(1), brand: short, model: short, serial_number: short, quantity: z.number().int().min(1).max(10000), installed_on: date, warranty_until: date, warranty_notes: notes });
export const paymentSchema = z.object({ project_id: z.string().uuid(), id: z.string().uuid().optional(), amount_kes: z.number().int().min(1).max(1000000000), status: z.enum(['planned', 'received']), due_on: date, received_on: date, reference: short, notes }).refine(p => p.status !== 'received' || p.received_on !== null, { message: 'Record the date payment was received', path: ['received_on'] });
export const serviceSchema = z.object({ project_id: z.string().uuid(), id: z.string().uuid().optional(), equipment_id: z.string().uuid().nullable(), kind: z.enum(['service', 'breakdown', 'follow_up']), description: notes.min(2), status: z.enum(['open', 'scheduled', 'resolved']), scheduled_on: date, technician: short, resolution: notes, resolved_on: date });
export type ProjectRow = Database['public']['Tables']['installation_projects']['Row'];
export type EquipmentRow = Database['public']['Tables']['project_equipment']['Row'];
export type PaymentRow = Database['public']['Tables']['project_payments']['Row'];
export type ServiceRow = Database['public']['Tables']['project_service_events']['Row'];
export type HistoryRow = Database['public']['Tables']['project_history']['Row'];
export function paymentSummary(total: number, payments: Pick<PaymentRow, 'amount_kes' | 'status'>[]) {
  const received = payments.filter(p => p.status === 'received').reduce((sum, p) => sum + p.amount_kes, 0);
  return { received, balance: total - received, planned: payments.filter(p => p.status === 'planned').reduce((sum, p) => sum + p.amount_kes, 0) };
}
export function hasTrackerAccess(roles: string[]) { return roles.includes('admin') || roles.includes('moderator'); }
export function canManageStaff(roles: string[]) { return roles.includes('admin'); }
export function displayDate(value: string | null) { return value ? new Intl.DateTimeFormat('en-KE', { dateStyle: 'medium', timeZone: 'UTC' }).format(new Date(value)) : '—'; }
