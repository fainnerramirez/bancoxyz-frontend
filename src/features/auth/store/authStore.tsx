import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import type { Session } from 'features/auth/types';

interface AuthState {
    session: Session | null;
}

interface AuthAction {
    setSession: (session: Session) => void;
    logout: () => void;
}

type AuthApp = AuthState & AuthAction;

export const useAuthStore = create<AuthApp>()(
    persist(
        (set) => ({
            session: null,
            setSession: (session) => set({ session }),
            logout: () => set({ session: null }),
        }),
        {
            name: 'bancoxyz.session',
            storage: createJSONStorage(() => sessionStorage),
        }
    )
);