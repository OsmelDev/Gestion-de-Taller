"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ServicesAtended } from "@/types/services-atended-types";

interface ClientCardDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  client: ServicesAtended;
}

type Action = "complete" | "suspend";

export function ClientAtendedCardDialog({
  open,
  onOpenChange,
  client,
}: ClientCardDialogProps) {

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>{client.clientId.fullName}</DialogTitle>
          <DialogDescription>Datos de recepcion del cliente</DialogDescription>
        </DialogHeader>
        <form  className="space-y-12">
          <p>Servicio: {client.clientId.service}</p>
          <div className="w-full flex justify-between">
            <div className=" space-y-2">
              <Label htmlFor="product">Nombre y Apellidos</Label>
              <p className="text-sm">{client.clientId.fullName}</p>
            </div>
            <div className=" space-y-2">
              <Label htmlFor="product">Phone</Label>
              <p className="text-sm">{client.clientId.phone}</p>
            </div>
            <div className=" space-y-2">
              <Label htmlFor="product">Email</Label>
              <p className="text-sm">{client.clientId.email}</p>
            </div>
          </div>
          <div className="w-full flex justify-between mt-10">
            <div className="space-y-2">
              <Label htmlFor="description">Ci</Label>
              <p>{client.clientId.ci}</p>
            </div>
            <div className="space-y-2">
              <Label htmlFor="description">Estado</Label>
              <p>{client.state}</p>
            </div>
            <div className="space-y-2">
              <Label htmlFor="description">Atendido por</Label>
              <p>{client.atendedBy.name}</p>
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="description">Detalles del trabajo</Label>
            <Textarea
              defaultValue={client.details}
              disabled
              rows={3}
              className="min-h-20  focus-visible:ring-1"
            />
          </div>

          <div className="flex justify-end gap-4">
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
