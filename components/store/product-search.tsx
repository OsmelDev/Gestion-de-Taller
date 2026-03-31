"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Search, Package, AlertTriangle } from "lucide-react";
import { Product } from "@/types/products-response-types";
import ProductCard from "./ProductCard";

interface ProductSearchProps {
  products: Product[];
}

export function ProductSearch({ products }: ProductSearchProps) {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredProducts = products.filter(
    (product) =>
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.category?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.brand?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.description?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Buscar por nombre, brand, categoría o descripción..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-10 text-base"
        />
      </div>

      {!products && (
        <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-border p-12">
          <AlertTriangle className="h-12 w-12 text-muted-foreground" />
          <h3 className="mt-4 text-lg font-semibold text-foreground">Upps</h3>
          <p className="mt-2 text-sm text-muted-foreground">
            Al parecer no ahi productos en inventario
          </p>
        </div>
      )}

      {searchTerm ? (
        <div>
          <p className="mb-4 text-sm text-muted-foreground">
            {filteredProducts.length}{" "}
            {filteredProducts.length === 1
              ? "resultado encontrado"
              : "resultados encontrados"}
          </p>

          {filteredProducts.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-border p-12">
              <Package className="h-12 w-12 text-muted-foreground" />
              <h3 className="mt-4 text-lg font-semibold text-foreground">
                No se encontraron productos
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Intenta con otros términos de búsqueda
              </p>
            </div>
          ) : (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {filteredProducts.map((product) => (
                <ProductCard product={product} />
              ))}
            </div>
          )}
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
