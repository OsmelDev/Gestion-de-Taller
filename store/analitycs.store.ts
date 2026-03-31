import { Analitycs } from "@/types/analitycs-response-types";
import { create } from "zustand";

const initialUserValue: Analitycs | null = null;

interface AnalitycsStore {
  analitycs: Analitycs | null;
  saveAnalitycs: (data: Analitycs | null) => void;
}

export const useAnalitycsStore = create<AnalitycsStore>((set) => ({
  analitycs: initialUserValue,
  saveAnalitycs: (data: Analitycs | null) => set({ analitycs: data }),
}));
