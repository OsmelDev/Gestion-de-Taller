"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useAdmin } from "@/hooks/useAdmin";
import { useForm } from "react-hook-form";

interface AddProductDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function AddProductDialog({
  open,
  onOpenChange,
}: AddProductDialogProps) {
  const { addProducts, loading } = useAdmin();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = handleSubmit(async (data) => {
    const ok = await addProducts(data);
    if (ok) {
      onOpenChange(false);
    }
  });

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Agregar Nuevo Producto</DialogTitle>
          <DialogDescription>
            Ingresa los datos del producto para agregarlo al inventario
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={onSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="sku">Brand</Label>
            <Input
              id="sku"
              placeholder="Ej: PROD-001"
              {...register("brand", {
                required: {
                  value: true,
                  message: "este campo es requerido",
                },
              })}
            />
            {errors.brand && (
              <p className="text-red-500 text-[.7rem]">
                {String(errors.brand.message)}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="name">Nombre</Label>
            <Input
              id="name"
              placeholder="Nombre del producto"
              {...register("name", {
                required: {
                  value: true,
                  message: "este campo es requerido",
                },
              })}
            />
            {errors.name && (
              <p className="text-red-500 text-[.7rem]">
                {String(errors.name.message)}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="category">Categoría</Label>
            <Input
              id="category"
              placeholder="Ej: Componentes, Herramientas"
              {...register("category", {
                required: {
                  value: true,
                  message: "este campo es requerido",
                },
              })}
            />
            {errors.category && (
              <p className="text-red-500 text-[.7rem]">
                {String(errors.category.message)}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Descripción</Label>
            <Textarea
              id="description"
              placeholder="Descripción del producto"
              rows={3}
              {...register("description")}
            />
            {errors.description && (
              <p className="text-red-500 text-[.7rem]">
                {String(errors.description.message)}
              </p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="price">Precio</Label>
              <Input
                id="price"
                type="number"
                step="0.01"
                placeholder="0.00"
                {...register("price", {
                  required: {
                    value: true,
                    message: "este campo es requerido",
                  },
                })}
              />
              {errors.price && (
                <p className="text-red-500 text-[.7rem]">
                  {String(errors.price.message)}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="stock">Stock</Label>
              <Input
                id="stock"
                type="number"
                placeholder="0"
                {...register("stock", {
                  required: {
                    value: true,
                    message: "este campo es requerido",
                  },
                })}
              />
              {errors.stock && (
                <p className="text-red-500 text-[.7rem]">
                  {String(errors.stock.message)}
                </p>
              )}
            </div>
          </div>

          <div className="flex justify-end gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              Cancelar
            </Button>
            <Button type="submit" disabled={loading}>
              {loading ? "Agregando..." : "Agregar Producto"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
