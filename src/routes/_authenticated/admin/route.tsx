import { createFileRoute, Outlet, redirect } from '@tanstack/react-router';
import { identityQuery } from '@/lib/tracker.queries';
import { hasTrackerAccess } from '@/lib/tracker';
import { AdminShell } from '@/components/admin/admin-shell';
export const Route = createFileRoute('/_authenticated/admin')({
 staticData: { sitemap: false },
 beforeLoad: async ({ context }) => { const identity = await context.queryClient.ensureQueryData(identityQuery()); if (!hasTrackerAccess(identity.roles)) throw redirect({ to: '/auth', search: { denied: true } }); },
 component: () => <AdminShell><Outlet /></AdminShell>,
});
