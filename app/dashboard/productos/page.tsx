"use client";

import { ProductsTable } from "@/components/store/products-table";
import { AddProductButton } from "@/components/store/add-product-button";
import { Package } from "lucide-react";
import { useAdmin } from "@/hooks/useAdmin";
import { useEffect } from "react";
import { useProductStore } from "@/store/product.store";

export default function ProductsPage() {
  const { fetchProducts, error } = useAdmin();
  const { products } = useProductStore();

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">
            Gestión de Productos
          </h1>
          <p className="text-muted-foreground">
            Administra el inventario del taller
          </p>
        </div>
        <AddProductButton />
      </div>

      {products ? <ProductsTable products={products} /> : (
        <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-border p-12">
          <Package className="h-12 w-12 text-muted-foreground" />
          <h3 className="mt-4 text-lg font-semibold text-foreground">
            {error}
          </h3>
          <p className="mt-2 text-sm text-muted-foreground">
            Comienza agregando tu primer producto
          </p>
          <AddProductButton className="mt-4" />
        </div>
      )}
    </div>
  );
}
