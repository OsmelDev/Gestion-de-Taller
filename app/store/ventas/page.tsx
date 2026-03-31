"use client";

import { ClipboardList } from "lucide-react";
import { useProductStore } from "@/store/product.store";
import { useEffect } from "react";
import { useAdmin } from "@/hooks/useAdmin";
import { ProductsStoreTable } from "@/components/store/products-store-table";
import { useVentaStore } from "@/store/venta.store";
import { useVenta } from "@/hooks/useVenta";

export default function StoreProductsPage() {
  const { venta } = useVentaStore();
  const { fetchProducts } = useAdmin();
  const { ventas } = useVenta();

useEffect(() => {
    ventas();
    fetchProducts();
  }, []);

  return (
    <div className="space-y-6 h-full">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Mis Ventas</h1>
          <p className="text-muted-foreground">
            Registra y consulta las ventas realizadas
          </p>
        </div>
        {/* <AddVentaButton products={products || []} /> */}
      </div>

      {venta && venta.length > 0 ? (
        <ProductsStoreTable ventas={venta} /> 
      ) : (
        <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-border p-12">
          <ClipboardList className="h-12 w-12 text-muted-foreground" />
          <h3 className="mt-4 text-lg font-semibold text-foreground">
            No hay ventas registradas
          </h3>
          <p className="mt-2 text-sm text-muted-foreground">
            Comienza registrando tu primer trabajo
          </p>
          {/* <AddVentaButton products={products || []} className="mt-4" /> */}
        </div>
      )}

      
    </div>
  );
}
