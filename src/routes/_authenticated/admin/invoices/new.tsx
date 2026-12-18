import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowLeft } from 'lucide-react';
import { InvoiceEditor } from '@/components/admin/invoice-editor';
import { adminHead } from '@/lib/admin-head';
export const Route = createFileRoute('/_authenticated/admin/invoices/new')({ staticData: { sitemap: false }, head: () => adminHead('New invoice', 'Prepare a private Lomia Energy invoice draft with customer PINs, item codes and VAT.'), component: () => <><Link to="/admin/invoices" className="mb-6 inline-flex items-center gap-2 text-sm text-muted-foreground"><ArrowLeft className="size-4" />Invoices</Link><InvoiceEditor /></> });