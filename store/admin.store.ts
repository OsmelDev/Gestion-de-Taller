import { User } from "@/types/auth-response-types";
import { create } from "zustand";

const initialUserValue: User | null = null;

interface AdminStore {
  users: User[] | null;
  setUsers: (data: User[] | null) => void;
}

export const useAdminStore = create<AdminStore>((set) => ({
  users: initialUserValue,
  setUsers: (data: User[] | null) => set({ users: data }),
}));
