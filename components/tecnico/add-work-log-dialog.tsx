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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Controller, useForm } from "react-hook-form";
import { Product } from "@/types/products-response-types";
import { useWorkLogs } from "@/hooks/useWorkLogs";

interface AddWorkLogDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  products: Product[];
}

export function AddWorkLogDialog({
  open,
  onOpenChange,
  products,
}: AddWorkLogDialogProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
    control,
  } = useForm();

  const { addWorklog, loading } = useWorkLogs();

  const onSubmit = handleSubmit(async (data) => {
    const ok = await addWorklog(data);
    if (ok) return onOpenChange(false);
  });

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Registrar Nuevo Trabajo</DialogTitle>
          <DialogDescription>
            Ingresa los detalles del trabajo realizado
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={onSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="product">Producto</Label>

            <Controller
              name="product"
              control={control}
              render={({ field }) => (
                <Select onValueChange={field.onChange}>
                  <SelectTrigger>
                    <SelectValue placeholder="Selecciona un producto" />
                  </SelectTrigger>
                  <SelectContent>
                    {products.map((product) => (
                      <SelectItem key={product._id} value={product.brand}>
                        {product.name} ({product.brand})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Descripción del Trabajo</Label>
            <Textarea
              id="description"
              {...register("description", {
                required: {
                  value: true,
                  message: "este campo es requerido",
                },
              })}
              placeholder="Describe el trabajo realizado..."
              rows={4}
              required
            />
            {errors.description && (
              <p className="text-red-500 text-[.7rem]">
                {String(errors.description.message)}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="hours">Horas Trabajadas</Label>
            <Input
              id="hours"
              type="number"
              step="0.5"
              {...register("time", {
                required: {
                  value: true,
                  message: "debe ingrar las horas trabajadas",
                },
              })}
              placeholder="Ej: 2.5"
            />
            {errors.time && (
              <p className="text-red-500 text-[.7rem]">
                {String(errors.time.message)}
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
              {loading ? "Registrando..." : "Registrar Trabajo"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
