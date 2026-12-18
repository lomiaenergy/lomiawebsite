import { createMiddleware, createServerFn } from '@tanstack/react-start';
import { z } from 'zod';
import { requireSupabaseAuth } from '@/integrations/supabase/auth-middleware';
import { projectSchema, equipmentSchema, paymentSchema, serviceSchema, hasTrackerAccess } from './tracker';

const requireTracker = createMiddleware({ type: 'function' }).middleware([requireSupabaseAuth]).server(async ({ context, next }) => {
 const { data, error } = await context.supabase.from('user_roles').select('role').eq('user_id', context.userId);
 const roles = (data ?? []).map(r => r.role);
 if (error || !hasTrackerAccess(roles)) throw new Error('Staff access has not been authorised for this account.');
 return next({ context: { roles, isAdmin: roles.includes('admin') } });
});
export const staffIdentity = createServerFn({ method: 'GET' }).middleware([requireSupabaseAuth]).handler(async ({ context }) => {
 const [{ data: roles }, { data: profile }] = await Promise.all([
  context.supabase.from('user_roles').select('role').eq('user_id', context.userId),
  context.supabase.from('profiles').select('display_name').eq('id', context.userId).maybeSingle(),
 ]);
 return { roles: (roles ?? []).map(r => r.role), displayName: profile?.display_name ?? '', userId: context.userId };
});
export const trackerList = createServerFn({ method: 'GET' }).middleware([requireTracker])
 .inputValidator((v: { page: number; search: string; stage: string }) => z.object({ page: z.number().int().min(0).max(100000), search: z.string().trim().max(160), stage: z.string().max(30) }).parse(v))
 .handler(async ({ data, context }) => {
  let q = context.supabase.from('installation_projects').select('*', { count: 'exact' }).order('created_at', { ascending: false });
  const term = data.search.replace(/[%,()]/g, '').trim();
  if (term) q = q.or(`customer_name.ilike.%${term}%,site_name.ilike.%${term}%,phone.ilike.%${term}%,location.ilike.%${term}%,project_number.ilike.%${term}%`);
  if (data.stage) q = q.eq('status', data.stage);
  const { data: projects, count, error } = await q.range(data.page * 30, data.page * 30 + 29);
  if (error) throw new Error('Could not load projects.');
  return { projects: projects ?? [], count: count ?? 0 };
 });
export const trackerOverview = createServerFn({ method: 'GET' }).middleware([requireTracker]).handler(async ({ context }) => {
 const today = new Date().toISOString().slice(0, 10);
 const [active, services, scheduled, payments] = await Promise.all([
 context.supabase.from('installation_projects').select('id', { count: 'exact', head: true }).not('status', 'in', '(commissioned,cancelled)'),
 context.supabase.from('project_service_events').select('id', { count: 'exact', head: true }).neq('status', 'resolved'),
 context.supabase.from('installation_projects').select('id,project_number,site_name,installation_date,technician').in('status', ['scheduled','installing']).order('installation_date').limit(8),
 context.supabase.from('project_payments').select('id', { count: 'exact', head: true }).eq('status', 'planned').lt('due_on', today),
 ]);
 if ([active, services, scheduled, payments].some(r => r.error)) throw new Error('Could not load the project overview.');
 return { active: active.count ?? 0, openService: services.count ?? 0, overduePayments: payments.count ?? 0, scheduled: scheduled.data ?? [] };
});
export const trackerDetail = createServerFn({ method: 'GET' }).middleware([requireTracker])
 .inputValidator((v: { id: string }) => z.object({ id: z.string().uuid() }).parse(v))
 .handler(async ({ data, context }) => {
 const { data: project, error } = await context.supabase.from('installation_projects')
 .select('*,project_equipment(*),project_payments(*),project_service_events(*)').eq('id', data.id).maybeSingle();
 if (error) throw new Error('Could not load the site history.');
 if (!project) throw new Error('Project not found.');
 const { data: history, error: historyError } = await context.supabase.from('project_history').select('*').eq('project_id', data.id).order('created_at', { ascending: false }).limit(100);
 if (historyError) throw new Error('Could not load the activity history.');
 return { project, history: history ?? [] };
 });
export const saveTrackerProject = createServerFn({ method: 'POST' }).middleware([requireTracker])
 .inputValidator((v: z.input<typeof projectSchema>) => projectSchema.parse(v))
 .handler(async ({ data, context }) => {
 const { id, ...values } = data;
 const q = id ? context.supabase.from('installation_projects').update(values).eq('id', id) : context.supabase.from('installation_projects').insert({ ...values, created_by: context.userId });
 const { data: row, error } = await q.select('id').single();
 if (error || !row) throw new Error('Could not save the project.');
 return row;
 });
export const addTrackerEquipment = createServerFn({ method: 'POST' }).middleware([requireTracker])
 .inputValidator((v: z.input<typeof equipmentSchema>) => equipmentSchema.parse(v))
 .handler(async ({ data, context }) => {
 const { error } = await context.supabase.from('project_equipment').insert(data);
 if (error) throw new Error('Could not save the equipment.');
 return { ok: true };
 });
export const saveTrackerPayment = createServerFn({ method: 'POST' }).middleware([requireTracker])
 .inputValidator((v: z.input<typeof paymentSchema>) => paymentSchema.parse(v))
 .handler(async ({ data, context }) => {
 const { id, ...values } = data;
 const q = id ? context.supabase.from('project_payments').update(values).eq('id', id).eq('project_id', data.project_id) : context.supabase.from('project_payments').insert(values);
 const { data: row, error } = await q.select('id').single();
 if (error || !row) throw new Error('Could not save the payment record.');
 return { ok: true };
 });
export const saveTrackerService = createServerFn({ method: 'POST' }).middleware([requireTracker])
 .inputValidator((v: z.input<typeof serviceSchema>) => serviceSchema.parse(v))
 .handler(async ({ data, context }) => {
 const { id, ...values } = data;
 const q = id ? context.supabase.from('project_service_events').update(values).eq('id', id).eq('project_id', data.project_id) : context.supabase.from('project_service_events').insert(values);
 const { data: row, error } = await q.select('id').single();
 if (error || !row) throw new Error('Could not save the service record.');
 return { ok: true };
 });
export const trackerInbox = createServerFn({ method: 'GET' }).middleware([requireTracker])
 .inputValidator((v: { page: number }) => z.object({ page: z.number().int().min(0) }).parse(v))
 .handler(async ({ data, context }) => {
 // Existing quotes and shop orders are privileged reads, authorised above before loading the admin client.
 const { supabaseAdmin } = await import('@/integrations/supabase/client.server');
 const [quotes, orders] = await Promise.all([
 supabaseAdmin.from('quote_requests').select('*,installation_projects(id)', { count: 'exact' }).order('created_at', { ascending: false }).range(data.page * 20, data.page * 20 + 19),
 supabaseAdmin.from('orders').select('id,order_number,customer_name,phone,email,town,county,total_kes,status,mpesa_code,wants_installation,created_at,installation_projects(id)', { count: 'exact' }).order('created_at', { ascending: false }).range(data.page * 20, data.page * 20 + 19),
 ]);
 if (quotes.error || orders.error) throw new Error('Could not load website enquiries and orders.');
 return { quotes: quotes.data ?? [], orders: orders.data ?? [], quoteCount: quotes.count ?? 0, orderCount: orders.count ?? 0, isAdmin: context.isAdmin };
 });
export const convertToProject = createServerFn({ method: 'POST' }).middleware([requireTracker])
 .inputValidator((v: { id: string; source: 'quote' | 'order' }) => z.object({ id: z.string().uuid(), source: z.enum(['quote','order']) }).parse(v))
 .handler(async ({ data, context }) => {
 const { supabaseAdmin } = await import('@/integrations/supabase/client.server');
 let values;
 if (data.source === 'quote') {
  const { data: quote, error } = await supabaseAdmin.from('quote_requests').select('*').eq('id', data.id).single();
  if (error || !quote) throw new Error('Quote not found.');
  values = { customer_name: quote.name, phone: quote.contact, site_name: `${quote.name} — ${quote.project_type || 'Solar installation'}`, location: quote.location || 'To confirm', assessment: [quote.details, quote.sizing ? JSON.stringify(quote.sizing, null, 2) : ''].filter(Boolean).join('\n'), quote_request_id: quote.id };
 } else {
  const { data: order, error } = await supabaseAdmin.from('orders').select('*,order_items(product_name,quantity)').eq('id', data.id).single();
  if (error || !order) throw new Error('Order not found.');
  values = { customer_name: order.customer_name, phone: order.phone, email: order.email, site_name: `${order.customer_name} — ${order.order_number}`, location: `${order.town}, ${order.county}`, agreed_total_kes: order.total_kes, system_summary: order.order_items.map(i => `${i.quantity} × ${i.product_name}`).join('\n'), order_id: order.id, payment_plan: `Order ${order.order_number}; payment status: ${order.status}. Verify receipts before recording payments.` };
 }
 const { data: row, error } = await context.supabase.from('installation_projects').insert({ ...values, created_by: context.userId }).select('id').single();
 if (error?.code === '23505') {
  const field = data.source === 'quote' ? 'quote_request_id' : 'order_id';
  const { data: existing } = await context.supabase.from('installation_projects').select('id').eq(field, data.id).single();
  if (existing) return existing;
 }
 if (error || !row) throw new Error('Could not create the project from this enquiry.');
 return row;
 });
export const trackerTeam = createServerFn({ method: 'GET' }).middleware([requireTracker]).handler(async ({ context }) => {
 if (!context.isAdmin) return { profiles: [], roles: [], invitations: [] };
 const [profiles, roles, invitations] = await Promise.all([
 context.supabase.from('profiles').select('id,display_name').order('created_at', { ascending: false }).limit(100),
 context.supabase.from('user_roles').select('user_id,role').order('user_id').limit(200),
 context.supabase.from('staff_invitations').select('email,role,claimed_at,claimed_by').order('created_at', { ascending: false }).limit(100),
 ]);
 if (profiles.error || roles.error || invitations.error) throw new Error('Could not load staff access.');
 return { profiles: profiles.data ?? [], roles: roles.data ?? [], invitations: invitations.data ?? [] };
});
export const inviteTrackerStaff = createServerFn({ method: 'POST' }).middleware([requireTracker])
 .inputValidator((v: { email: string; role: 'admin' | 'moderator' }) => z.object({ email: z.string().trim().email().max(160), role: z.enum(['admin','moderator']) }).parse(v))
 .handler(async ({ data, context }) => {
 if (!context.isAdmin) throw new Error('Only administrators can authorise staff.');
 const { error } = await context.supabase.rpc('invite_tracker_staff', { _email: data.email.toLowerCase(), _role: data.role });
 if (error?.code === '23505') throw new Error('This email already has a staff invitation.');
 if (error) throw new Error('Could not authorise this staff email.');
 return { ok: true };
 });
export const updateStaffName = createServerFn({ method: 'POST' }).middleware([requireSupabaseAuth])
 .inputValidator((v: { name: string }) => z.object({ name: z.string().trim().min(2).max(120) }).parse(v))
 .handler(async ({ data, context }) => {
 const { error } = await context.supabase.from('profiles').update({ display_name: data.name }).eq('id', context.userId);
 if (error) throw new Error('Could not save your name.');
 return { ok: true };
 });
