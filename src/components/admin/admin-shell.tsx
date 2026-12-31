import { Link, useNavigate } from '@tanstack/react-router';
import { useQueryClient, useSuspenseQuery } from '@tanstack/react-query';
import { LogOut, FolderKanban, Inbox, Users, ArrowUpRight, ReceiptText, Newspaper, Package, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { supabase } from '@/integrations/supabase/client';
import { identityQuery } from '@/lib/tracker.queries';
import type { ReactNode } from 'react';
export function AdminShell({ children }: { children: ReactNode }) {
 const { data: identity } = useSuspenseQuery(identityQuery());
 const qc = useQueryClient(); const navigate = useNavigate();
 async function signOut() { await qc.cancelQueries(); qc.clear(); await supabase.auth.signOut(); await navigate({ to: '/auth', replace: true }); }
 return <div className="min-h-screen overflow-x-clip bg-background">
  <header className="border-b bg-card"><div className="container-site flex flex-wrap items-center justify-between gap-3 py-4">
   <Link to="/admin" className="flex items-center gap-4"><img src="/images/lomia-logo.png" alt="Lomia Energy" className="h-10 w-auto" /><span className="hidden border-l pl-4 text-sm font-semibold text-muted-foreground sm:block">Operations</span></Link>
   <div className="flex items-center gap-2"><span className="max-w-40 truncate text-sm text-muted-foreground">{identity.displayName || 'Staff account'}</span><Button variant="ghost" size="icon" onClick={signOut} title="Sign out" aria-label="Sign out"><LogOut /></Button><Button asChild variant="outline" size="sm"><Link to="/">Website <ArrowUpRight /></Link></Button></div>
  </div></header>
  <nav className="border-b bg-card"><div className="container-site flex gap-1 overflow-x-auto py-2">
   <Button variant="ghost" asChild><Link to="/admin" activeOptions={{ exact: true }} activeProps={{ className: 'bg-navy-soft text-navy' }}><FolderKanban />Projects</Link></Button>
   <Button variant="ghost" asChild><Link to="/admin/inbox" activeProps={{ className: 'bg-navy-soft text-navy' }}><Inbox />Quotes & orders</Link></Button>
   <Button variant="ghost" asChild><Link to="/admin/invoices" activeProps={{ className: 'bg-navy-soft text-navy' }}><ReceiptText />Invoices</Link></Button>
   {identity.roles.includes('admin') && <Button variant="ghost" asChild><Link to="/admin/products" activeProps={{ className: 'bg-navy-soft text-navy' }}><Package />Products</Link></Button>}
   {identity.roles.includes('admin') && <Button variant="ghost" asChild><Link to="/admin/assistant" activeProps={{ className: 'bg-navy-soft text-navy' }}><Sparkles />Proposal assistant</Link></Button>}
   <Button variant="ghost" asChild><Link to="/admin/news" activeProps={{ className: 'bg-navy-soft text-navy' }}><Newspaper />News</Link></Button>
   <Button variant="ghost" asChild><Link to="/admin/team" activeProps={{ className: 'bg-navy-soft text-navy' }}><Users />Staff</Link></Button>
  </div></nav>
  <main className="container-site min-w-0 py-8">{children}</main>
 </div>;
}
