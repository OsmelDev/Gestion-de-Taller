import { Product } from "@/types/products-response-types";
import { create } from "zustand";

const initialUserValue: Product[] | null = null;

interface ProductStore {
  products: Product[] | null;
  state:boolean,
  saveProducts: (data: Product[] | null) => void;
  setState:(state:boolean)=>void
}

export const useProductStore = create<ProductStore>((set) => ({
    products: initialUserValue,
    state:false,
  saveProducts: (data: Product[] | null) => set({ products: data }),
  setState:(state)=>set({state:state})
}));
