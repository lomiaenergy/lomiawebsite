import { queryOptions } from '@tanstack/react-query';
import { invoiceList, invoiceDetail, invoicePayments, publicInvoicePayment } from './invoices.functions';
export const invoiceListQuery = (page: number, search: string) => queryOptions({ queryKey: ['invoices', 'list', page, search], queryFn: () => invoiceList({ data: { page, search } }) });
export const invoiceDetailQuery = (id: string) => queryOptions({ queryKey: ['invoices', 'detail', id], queryFn: () => invoiceDetail({ data: { id } }) });
export const invoicePaymentsQuery = (id: string) => queryOptions({ queryKey: ['invoices', 'payments', id], queryFn: () => invoicePayments({ data: { id } }) });
export const publicInvoicePaymentQuery = (token: string) => queryOptions({ queryKey: ['invoice-payment', token], queryFn: () => publicInvoicePayment({ data: { token } }), retry: false, staleTime: 0 });