import { queryOptions } from '@tanstack/react-query';
import { trackerList, trackerDetail, trackerOverview, trackerInbox, trackerTeam, staffIdentity } from './tracker.functions';
export const identityQuery = () => queryOptions({ queryKey: ['staff-identity'], queryFn: () => staffIdentity(), staleTime: 60000, retry: false });
export const trackerListQuery = (page: number, search: string, stage: string) => queryOptions({ queryKey: ['tracker', 'list', page, search, stage], queryFn: () => trackerList({ data: { page, search, stage } }) });
export const trackerOverviewQuery = () => queryOptions({ queryKey: ['tracker', 'overview'], queryFn: () => trackerOverview() });
export const trackerDetailQuery = (id: string) => queryOptions({ queryKey: ['tracker', 'detail', id], queryFn: () => trackerDetail({ data: { id } }) });
export const trackerInboxQuery = (page: number) => queryOptions({ queryKey: ['tracker', 'inbox', page], queryFn: () => trackerInbox({ data: { page } }) });
export const trackerTeamQuery = () => queryOptions({ queryKey: ['tracker', 'team'], queryFn: () => trackerTeam() });
