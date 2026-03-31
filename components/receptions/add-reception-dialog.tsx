"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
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
import { useReception } from "@/hooks/useReception";

interface AddReceptionDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSuccess: () => void;
}

export function AddReceptionDialog({
  open,
  onOpenChange,
  onSuccess,
}: AddReceptionDialogProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
    control,
  } = useForm();
  const { createReception } = useReception();
  const [isLoading, setIsLoading] = useState(false);

  const onsubmit = handleSubmit(async (data) => {
    const ok = await createReception(data);
    if (ok) return onOpenChange(false);
  });

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Nueva Recepción</DialogTitle>
        </DialogHeader>
        <form onSubmit={onsubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="full_name">Nombre Completo *</Label>
            <Input
              id="full_name"
              placeholder="Ej: Juan Pérez"
              {...register("fullName", {
                required: { value: true, message: "este campo es requerido" },
              })}
            />
            {errors.fullName && (
              <p className="text-red-500 text-[.7rem]">
                {String(errors.fullName.message)}
              </p>
            )}
          </div>

          <div className="flex justify-between gap-2">
            <div className="space-y-2">
              <Label htmlFor="ci">CI *</Label>
              <Input
                id="ci"
                type="number"
                placeholder="Ej: 12345678"
                {...register("ci", {
                  required: { value: true, message: "este campo es requerido" },
                  minLength: {
                    value: 11,
                    message: "el ci debe tener 11 caracteres",
                  },
                  maxLength: {
                    value: 11,
                    message: "el ci debe tener 11 caracteres",
                  },
                })}
              />
              {errors.ci && (
                <p className="text-red-500 text-[.7rem]">
                  {String(errors.ci.message)}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone">Teléfono</Label>
              <Input
                id="phone"
                type="tel"
                placeholder="Ej: 0412-1234567"
                {...register("phone", {
                  required: { value: true, message: "este campo es requerido" },
                })}
              />
              {errors.phone && (
                <p className="text-red-500 text-[.7rem]">
                  {String(errors.phone.message)}
                </p>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="service_requested">Servicio Solicitado *</Label>
            <Input
              id="service_requested"
              placeholder="Ej: Reparación de laptop"
              {...register("service", {
                required: { value: true, message: "este campo es requerido" },
              })}
            />
            {errors.service && (
              <p className="text-red-500 text-[.7rem]">
                {String(errors.service.message)}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              placeholder="Ej: juan@example.com"
              {...register("email", {
                required: { value: true, message: "este campo es requerido" },
              })}
            />
            {errors.email && (
              <p className="text-red-500 text-[.7rem]">
                {String(errors.email.message)}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="status">Estado</Label>
            <Controller
              name="state"
              control={control}
              render={({ field }) => (
                <Select onValueChange={field.onChange}>
                  <SelectTrigger>
                    <SelectValue placeholder="seleccione un estado" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="pendiente">Pendiente</SelectItem>
                    <SelectItem value="en_proceso">En Proceso</SelectItem>
                    <SelectItem value="completado">Completado</SelectItem>
                  </SelectContent>
                </Select>
              )}
            />
          </div>

          <div className="flex justify-between gap-2">
            <div className="space-y-2 w-1/2">
              <Label htmlFor="notes">Notas</Label>
              <Textarea
                id="notes"
                placeholder="Notas adicionales..."
                {...register("notes")}
                rows={3}
              />
            </div>
            <div className="space-y-2 w-1/2">
              <Label htmlFor="observations">Observaciones</Label>
              <Textarea
                id="observations"
                placeholder="Observaciones..."
                {...register("observations")}
                rows={3}
              />
            </div>
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              disabled={isLoading}
            >
              Cancelar
            </Button>
            <Button type="submit" disabled={isLoading}>
              {isLoading ? "Guardando..." : "Guardar"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
