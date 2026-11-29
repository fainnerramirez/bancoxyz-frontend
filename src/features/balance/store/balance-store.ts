import { create } from 'zustand';
import { useAuthStore } from 'features/auth/store/auth-store';
import { getBalance } from 'features/balance/services/balance-service';
import type { Balance } from 'features/balance/types';

interface BalanceStore {
  balance: Balance | null;
  isLoading: boolean;
  error: string | null;
  fetchBalance: () => Promise<void>;
}

const initialState = { balance: null, isLoading: false, error: null };

export const useBalanceStore = create<BalanceStore>()((set) => ({
  ...initialState,
  fetchBalance: async () => {
    set({ isLoading: true, error: null });
    try {
      const balance = await getBalance();
      if (!useAuthStore.getState().session) return;
      set({ balance, isLoading: false });
    } catch {
      set({ error: 'No pudimos consultar tu saldo.', isLoading: false });
    }
  }
}));

useAuthStore.subscribe((state) => {
  if (!state.session) useBalanceStore.setState(initialState);
});