import { Client } from "@/types/reception-response-types";
import { create } from "zustand";

const initialUserValue: Client[]  = [];

interface Reception {
  clients: Client[] | [];
  saveClients: (data: Client[]) => void;
}

export const useReceptionStore = create<Reception>((set) => ({
  clients: initialUserValue,
  saveClients: (data: Client[] ) => set({ clients: data }),
}));
