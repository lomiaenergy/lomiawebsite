import { useState, type FormEvent } from 'react';
import { useServerFn } from '@tanstack/react-start';
import { toast } from 'sonner';
import { Save } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { PROJECT_STAGES, STAGE_LABELS, projectSchema, equipmentSchema, paymentSchema, serviceSchema, type ProjectRow, type EquipmentRow, type PaymentRow, type ServiceRow } from '@/lib/tracker';
import { saveTrackerProject, addTrackerEquipment, saveTrackerPayment, saveTrackerService } from '@/lib/tracker.functions';

type Field = { key: string; label: string; type?: 'number' | 'date' | 'email' | 'tel' | 'area'; required?: boolean; options?: { value: string; label: string }[] };
function RecordEditor({ fields, initial, onSave }: { fields: Field[]; initial: Record<string, unknown>; onSave: (values: Record<string, string>) => Promise<void> }) {
 const [saving, setSaving] = useState(false);
 const [error, setError] = useState('');
 async function submit(e: FormEvent<HTMLFormElement>) {
  e.preventDefault(); setSaving(true); setError('');
  try { await onSave(Object.fromEntries([...new FormData(e.currentTarget)].map(([k,v]) => [k, String(v)]))); toast.success('Record saved'); }
  catch (err) { const message = err instanceof Error ? err.message : 'Could not save the record'; setError(message.startsWith('[') ? 'Check the required fields, dates and amounts.' : message); }
  finally { setSaving(false); }
 }
 return <form onSubmit={submit} className="space-y-5">
  <div className="grid gap-4 sm:grid-cols-2">{fields.map(f => <div key={f.key} className={f.type === 'area' ? 'sm:col-span-2' : ''}>
   <Label htmlFor={`field-${f.key}`}>{f.label}</Label>
   {f.options ? <Select name={f.key} defaultValue={String(initial[f.key] ?? f.options[0]?.value ?? '')}><SelectTrigger id={`field-${f.key}`} className="mt-1.5 w-full"><SelectValue /></SelectTrigger><SelectContent>{f.options.map(o => <SelectItem key={o.value} value={o.value}>{o.label}</SelectItem>)}</SelectContent></Select> : f.type === 'area' ? <Textarea id={`field-${f.key}`} name={f.key} defaultValue={String(initial[f.key] ?? '')} required={f.required} rows={3} className="mt-1.5" maxLength={6000} /> : <Input id={`field-${f.key}`} name={f.key} defaultValue={String(initial[f.key] ?? '')} type={f.type ?? 'text'} required={f.required} min={f.type === 'number' ? 0 : undefined} step={f.type === 'number' ? 1 : undefined} className="mt-1.5" />}
  </div>)}</div>
  {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
  <div className="flex justify-end border-t pt-4"><Button type="submit" disabled={saving}><Save />{saving ? 'Saving…' : 'Save record'}</Button></div>
 </form>;
}
const projectFields: Field[] = [
 { key: 'customer_name', label: 'Customer name', required: true }, { key: 'phone', label: 'Phone / contact', type: 'tel', required: true }, { key: 'email', label: 'Email', type: 'email' }, { key: 'site_name', label: 'Site name', required: true }, { key: 'location', label: 'Site location', required: true }, { key: 'status', label: 'Project stage', options: PROJECT_STAGES.map(value => ({ value, label: STAGE_LABELS[value] ?? value })) },
 { key: 'assessment', label: 'Assessment & energy needs', type: 'area' }, { key: 'system_summary', label: 'Proposed / installed system', type: 'area' },
 { key: 'agreed_total_kes', label: 'Agreed project total (KES)', type: 'number', required: true }, { key: 'technician', label: 'Assigned technician / team' }, { key: 'payment_plan', label: 'Payment plan & financing', type: 'area' }, { key: 'installation_date', label: 'Installation date', type: 'date' }, { key: 'commissioning_date', label: 'Commissioning date', type: 'date' }, { key: 'commissioning_notes', label: 'Commissioning results & handover', type: 'area' },
];
const nullable = (v: string | undefined) => v || null;
export function ProjectEditor({ project, onSaved }: { project?: ProjectRow; onSaved: (id: string) => Promise<void> }) {
 const save = useServerFn(saveTrackerProject);
 return <RecordEditor fields={projectFields} initial={project ?? { status: 'assessment', agreed_total_kes: 0 }} onSave={async v => {
  const data = projectSchema.parse({ ...v, ...(project ? { id: project.id } : {}), agreed_total_kes: Number(v['agreed_total_kes']), installation_date: nullable(v['installation_date']), commissioning_date: nullable(v['commissioning_date']), email: nullable(v['email']) });
  const row = await save({ data }); await onSaved(row.id);
 }} />;
}
export function EquipmentEditor({ projectId, onSaved }: { projectId: string; onSaved: () => Promise<void> }) {
 const save = useServerFn(addTrackerEquipment);
 const fields: Field[] = [{ key: 'equipment_type', label: 'Equipment type', required: true }, { key: 'brand', label: 'Brand' }, { key: 'model', label: 'Model' }, { key: 'serial_number', label: 'Serial number' }, { key: 'quantity', label: 'Quantity', type: 'number', required: true }, { key: 'installed_on', label: 'Installed on', type: 'date' }, { key: 'warranty_until', label: 'Warranty expiry', type: 'date' }, { key: 'warranty_notes', label: 'Warranty terms / supplier contact', type: 'area' }];
 return <RecordEditor fields={fields} initial={{ quantity: 1 }} onSave={async v => { await save({ data: equipmentSchema.parse({ ...v, project_id: projectId, quantity: Number(v['quantity']), installed_on: nullable(v['installed_on']), warranty_until: nullable(v['warranty_until']) }) }); await onSaved(); }} />;
}
export function PaymentEditor({ projectId, payment, onSaved }: { projectId: string; payment?: PaymentRow; onSaved: () => Promise<void> }) {
 const save = useServerFn(saveTrackerPayment);
 const fields: Field[] = [{ key: 'amount_kes', label: 'Amount (KES)', type: 'number', required: true }, { key: 'status', label: 'Payment status', options: [{ value: 'planned', label: 'Planned instalment' }, { value: 'received', label: 'Received & verified' }] }, { key: 'due_on', label: 'Due date', type: 'date' }, { key: 'received_on', label: 'Date received', type: 'date' }, { key: 'reference', label: 'M-Pesa / bank reference' }, { key: 'notes', label: 'Payment notes', type: 'area' }];
 return <RecordEditor fields={fields} initial={payment ?? { status: 'planned' }} onSave={async v => { await save({ data: paymentSchema.parse({ ...v, ...(payment ? { id: payment.id } : {}), project_id: projectId, amount_kes: Number(v['amount_kes']), due_on: nullable(v['due_on']), received_on: nullable(v['received_on']) }) }); await onSaved(); }} />;
}
export function ServiceEditor({ projectId, equipment, service, onSaved }: { projectId: string; equipment: EquipmentRow[]; service?: ServiceRow; onSaved: () => Promise<void> }) {
 const save = useServerFn(saveTrackerService);
 const fields: Field[] = [{ key: 'kind', label: 'Record type', options: [{ value: 'service', label: 'Service' }, { value: 'breakdown', label: 'Breakdown' }, { value: 'follow_up', label: 'Follow-up' }] }, { key: 'status', label: 'Status', options: [{ value: 'open', label: 'Open' }, { value: 'scheduled', label: 'Scheduled' }, { value: 'resolved', label: 'Resolved' }] }, { key: 'equipment_id', label: 'Affected equipment', options: [{ value: 'site', label: 'Whole site / not specified' }, ...equipment.map(e => ({ value: e.id, label: [e.brand,e.model,e.serial_number].filter(Boolean).join(' · ') || e.equipment_type }))] }, { key: 'technician', label: 'Assigned technician' }, { key: 'description', label: 'Issue / service details', type: 'area', required: true }, { key: 'scheduled_on', label: 'Visit / follow-up date', type: 'date' }, { key: 'resolved_on', label: 'Resolved on', type: 'date' }, { key: 'resolution', label: 'Work completed / resolution', type: 'area' }];
 return <RecordEditor fields={fields} initial={service ? { ...service, equipment_id: service.equipment_id ?? 'site' } : { kind: 'service', status: 'open', equipment_id: 'site' }} onSave={async v => { await save({ data: serviceSchema.parse({ ...v, ...(service ? { id: service.id } : {}), project_id: projectId, equipment_id: v['equipment_id'] === 'site' ? null : v['equipment_id'], scheduled_on: nullable(v['scheduled_on']), resolved_on: nullable(v['resolved_on']) }) }); await onSaved(); }} />;
}
