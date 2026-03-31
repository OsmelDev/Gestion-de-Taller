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
import { useForm } from "react-hook-form";
import { Client } from "@/types/reception-response-types";
import { useActionService } from "@/hooks/useActionServices";
import { Action } from "./ClientCardDialog";

interface ClientCardDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  client: Client;
  action: Action
}


export function DetailDialog({
  open,
  onOpenChange,
  client,
  action
}: ClientCardDialogProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
    control,
  } = useForm();

  const { completeService, suspendService, loading } = useActionService();

  const onSubmit = handleSubmit(async (data) => {
    if(action === 'completed'){
        const ok = await completeService(client, data);
        if (ok) onOpenChange(false);
        return;
    }
    const ok = await suspendService(client, data);
    if (ok) onOpenChange(false);
  });

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>{client.fullName}</DialogTitle>
          <DialogDescription>Datos de recepcion del cliente</DialogDescription>
        </DialogHeader>
        <form onSubmit={onSubmit} className="space-y-12">
          <p>Servicio: {client.service}</p>
          <div className=" space-y-2">
            <Label htmlFor="product">Numero de comprobante</Label>
            <Input
              type="text"
              placeholder="Ej: 85547"
              {...register("comprobante", {
                required: { value: true, message: "este campo es requrido" },
              })}
            />
          </div>
          <div className=" space-y-2">
            <Label htmlFor="product">Tiempo empleado/min</Label>
            <Input
              type="number"
             {...action === "suspend" && { defaultValue:0}}
              placeholder="Ej: 60"
              {...register("time", {
                required: { value: true, message: "este campo es requrido" },
              })}
            />
          </div>
          <div className="space-y-2 w-1/2">
            <Label htmlFor="description">Detalles</Label>
            <Textarea
              rows={3}
              className="min-h-20  focus-visible:ring-1"
              {...register("details", {
                required: {
                  value: true,
                  message: "ponga los detalles del trabajo realizado",
                },
              })}
            />
            {errors.details && <p>{String(errors.details.message)}</p>}
          </div>

          <div className="flex justify-end gap-4">
            {action === "completed" ? 
            <Button
              type="submit"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              {loading ? "Procesando..." : "Completar servicio"}
            </Button> : <Button
              type="submit"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              {loading ? "Procesando..." : "Suspender servicio"}
            </Button>
            }
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              Cerrar
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
