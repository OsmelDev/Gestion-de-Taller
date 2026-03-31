import { User } from "@/types/auth-response-types";
import { ServicesAtended } from "@/types/services-atended-types";
import { create } from "zustand";

const initialUserValue: ServicesAtended | [] = [];

interface ServicesAtendedStore {
  atendedClients: ServicesAtended[] | [];
  saveAtendedClients: (data: ServicesAtended[] | []) => void;
}

export const useServicesAtendedStore = create<ServicesAtendedStore>((set) => ({
    atendedClients: initialUserValue,
    saveAtendedClients: (data: ServicesAtended[] | []) => set({ atendedClients: data }),
}));
