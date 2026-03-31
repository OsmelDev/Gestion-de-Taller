"use client";
import { ProductSearch } from "@/components/store/product-search";
import { useAdmin } from "@/hooks/useAdmin";
import { useProductStore } from "@/store/product.store";
import { Package } from "lucide-react";
import { useEffect } from "react";

export default function StorePage() {
  const { fetchProducts, error } = useAdmin();
  const { products } = useProductStore();

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">
          Productos en Inventario
        </h1>
        <p className="text-muted-foreground">
          Encuentra información sobre productos del inventario
        </p>
      </div>
      {products ? (
        <ProductSearch products={products || []} />
      ) : (
        <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-border p-12">
          <Package className="h-12 w-12 text-muted-foreground" />
          <h3 className="mt-4 text-lg font-semibold text-foreground">
            {error}
          </h3>
          <p className="mt-2 text-sm text-muted-foreground">
            Comienza agregando tu primer producto
          </p>
        </div>
      )}
    </div>
  );
}
