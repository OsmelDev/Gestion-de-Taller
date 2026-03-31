"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Product } from "@/types/products-response-types";
import { ProductVentaDialog } from "./product-venta-dialog ";

interface ProductDetailsDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  product: Product;
}

export function ProductDetailsDialog({
  open,
  onOpenChange,
  product,
}: ProductDetailsDialogProps) {
  const [openDialog, setOpenDialog] = useState(false);
  return (
    <>
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>{product.name}</DialogTitle>
            <DialogDescription>Detalles del Producto:</DialogDescription>
          </DialogHeader>
          <div className="grid md:grid-cols-2 p-2">
            <div className="flex flex-col gap-4 col-span-1">
              <Label className="font-bold flex flex-col items-start">
                Brand:
                <p className="font-normal"> {product.brand}</p>
              </Label>
              <Label className="font-bold flex flex-col items-start">
                Nombre: <p className="font-normal">{product.name}</p>
              </Label>
              <Label className="font-bold flex flex-col items-start">
                Categoria: <p className="font-normal">{product.category}</p>
              </Label>
              <Label className="font-bold flex flex-col items-start">
                Descripcion del producto:{" "}
                <p className="font-normal">{product.description}</p>
              </Label>
              <Label className="font-bold flex flex-col items-start">
                Precio: <p className="font-normal">${product.price}</p>
              </Label>
              <Label className="font-bold flex flex-col items-start">
                En inventario: <p className="font-normal">{product.stock}</p>
              </Label>
            </div>
            <div className="border w-full h-full col-span-1"></div>
          </div>

          <Button
            onClick={() => {
              setOpenDialog(true);
              onOpenChange(false);
            }}
          >
            Vender Producto
          </Button>
        </DialogContent>
      </Dialog>
      <ProductVentaDialog
        open={openDialog}
        onOpenChange={setOpenDialog}
        product={product}
      />
    </>
  );
}
