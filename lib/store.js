import { create } from "zustand";

// Tiny client UI state: only the mobile nav open state, per spec.
export const useMobileNav = create((set) => ({
  open: false,
  setOpen: (open) => set({ open }),
  toggle: () => set((state) => ({ open: !state.open })),
  close: () => set({ open: false }),
}));
