import { createContext, useContext } from 'react';
import type { User } from '@supabase/supabase-js';
export const StaffSessionContext = createContext<{ user: User | null; loading: boolean }>({ user: null, loading: true });
export function useStaffSession() { return useContext(StaffSessionContext); }
