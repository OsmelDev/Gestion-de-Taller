import { Venta } from "@/types/venta-response-types";
import { create } from "zustand";

const initialUserValue: Venta[] | [] = [];

interface VentaStore {
  venta: Venta[] | [];
  saveVentas: (data: Venta[] | []) => void;
}

export const useVentaStore = create<VentaStore>((set) => ({
    venta: initialUserValue,
    saveVentas: (data: Venta[] | []) => set({ venta: data }),
}));
