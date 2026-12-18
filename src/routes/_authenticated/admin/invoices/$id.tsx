import { createFileRoute, Link } from '@tanstack/react-router';
import { useSuspenseQuery } from '@tanstack/react-query';
import { ArrowLeft, FolderKanban } from 'lucide-react';
import { InvoiceEditor } from '@/components/admin/invoice-editor';
import { invoiceDetailQuery } from '@/lib/invoices.queries';
import { adminHead } from '@/lib/admin-head';
export const Route = createFileRoute('/_authenticated/admin/invoices/$id')({ staticData: { sitemap: false }, loader: ({ context, params }) => context.queryClient.ensureQueryData(invoiceDetailQuery(params.id)), head: () => adminHead('Invoice draft', 'Private Lomia Energy invoice details, VAT breakdown and draft PDF export.'), component: Invoice });
function Invoice() { const { id } = Route.useParams(); const { data } = useSuspenseQuery(invoiceDetailQuery(id)); return <><div className="mb-6 flex flex-wrap justify-between gap-3"><Link to="/admin/invoices" className="inline-flex items-center gap-2 text-sm text-muted-foreground"><ArrowLeft className="size-4" />Invoices</Link>{data.draft.project_id && <Link to="/admin/projects/$id" params={{ id: data.draft.project_id }} className="inline-flex items-center gap-2 text-sm text-navy"><FolderKanban className="size-4" />Linked project</Link>}</div><InvoiceEditor key={id} initial={data.draft} number={data.number} /></>; }