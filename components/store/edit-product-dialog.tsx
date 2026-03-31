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
import { Product } from "@/types/products-response-types";
import { useForm } from "react-hook-form";
import { useAdmin } from "@/hooks/useAdmin";

interface EditProductDialogProps {
  product: Product;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function EditProductDialog({
  product,
  open,
  onOpenChange,
}: EditProductDialogProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const { updateProducts, loading } = useAdmin();

  const onSubmit = handleSubmit(async (data) => {
    const ok = await updateProducts(data, product._id);
    if (ok) return onOpenChange(false);
  });

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Editar Producto</DialogTitle>
          <DialogDescription>Modifica los datos del producto</DialogDescription>
        </DialogHeader>
        <form onSubmit={onSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="edit-brand">Brand</Label>
            <Input
              id="edit-brand"
              defaultValue={product.brand}
              {...register("brand", {
                required: {
                  value: true,
                  message: "este campo es requrido",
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
            <Label htmlFor="edit-name">Nombre</Label>
            <Input
              id="edit-name"
              defaultValue={product.name}
              {...register("name", {
                required: {
                  value: true,
                  message: "este campo es requrido",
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
            <Label htmlFor="edit-category">Categoría</Label>
            <Input
              id="edit-category"
              defaultValue={product.category}
              {...register("category", {
                required: {
                  value: true,
                  message: "este campo es requrido",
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
            <Label htmlFor="edit-description">Descripción</Label>
            <Textarea
              id="edit-description"
              defaultValue={product.description}
              {...register("description")}
              rows={3}
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="edit-price">Precio</Label>
              <Input
                id="edit-price"
                type="number"
                step={"0.01"}
                defaultValue={JSON.stringify(product.price)}
                {...register("price", {
                  required: {
                    value: true,
                    message: "este campo es requrido",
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
              <Label htmlFor="edit-stock">Stock</Label>
              <Input
                id="edit-stock"
                type="number"
                defaultValue={JSON.stringify(product.stock)}
                {...register("stock", {
                  required: {
                    value: true,
                    message: "este campo es requrido",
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
              {loading ? "Guardando..." : "Guardar Cambios"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
