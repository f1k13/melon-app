import { IUserWithProfile } from './type.ts';
import { create } from 'zustand/react';

type TStore = {
  user: IUserWithProfile | null;
  setUser: (user: IUserWithProfile) => void;
};

export const useUserStore = create<TStore>(set => ({
  user: null,
  setUser: user => set({ user }),
}));
