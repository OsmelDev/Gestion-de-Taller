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
import { FieldValues, useForm } from "react-hook-form";
import { Product } from "@/types/products-response-types";
import { useVenta } from "@/hooks/useVenta";

interface AddVentaDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  product: Product;
}

export function ProductVentaDialog({
  open,
  onOpenChange,
  product,
}: AddVentaDialogProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
    control,
  } = useForm();

  const { registerVenta, loading } = useVenta();

  const onSubmit = handleSubmit(async (data) => {
    const dataForm: FieldValues = {
      comprobante: data.comprobante,
      product: product._id,
    };
    const ok = await registerVenta(dataForm);
    if (ok) return onOpenChange(false);
  });

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Registrar Nueva Venta</DialogTitle>
          <DialogDescription>
            Ingresa los detalles de la venta realizada
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={onSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="product">Producto</Label>
            <Input defaultValue={product.name} disabled />
          </div>

          <div className="space-y-2">
            <Label htmlFor="comprobante">Comprobante de venta</Label>
            <Input
              id="comprobante"
              type="text"
              {...register("comprobante", {
                required: {
                  value: true,
                  message: "debe ingresar el comprobante de venta",
                },
                minLength: {
                  value: 4,
                  message: "comprobante invalido, minimo 4 caracteres",
                },
                maxLength: {
                  value: 10,
                  message: "comprobante invalido, maximo 10 caracteres",
                },
              })}
              placeholder="Ej: 554879"
            />
            {errors.comprobante && (
              <p className="text-red-500 text-[.7rem]">
                {String(errors.comprobante.message)}
              </p>
            )}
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
              {loading ? "Registrando..." : "Registrar Venta"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
