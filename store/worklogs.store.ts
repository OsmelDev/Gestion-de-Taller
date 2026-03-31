import { Worklog, Worklogs } from "@/types/worklogs-response-types";
import { create } from "zustand";

const initialUserValue: Worklogs[] | null = null;

interface WorkLogsStore {
  worklogs: Worklogs[] | null;
  saveWorklogs: (data: Worklogs[] | null) => void;
}

export const useWorkLogsStore = create<WorkLogsStore>((set) => ({
    worklogs: initialUserValue,
  saveWorklogs: (data: Worklogs[] | null) => set({ worklogs: data }),
}));
