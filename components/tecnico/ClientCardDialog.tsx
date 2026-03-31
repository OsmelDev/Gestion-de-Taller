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
import { Textarea } from "@/components/ui/textarea";
import { Client } from "@/types/reception-response-types";
import { useActionService } from "@/hooks/useActionServices";
import { DetailDialog } from "./DetailDialog";

interface ClientCardDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  client: Client;
}

export type Action = "completed" | "suspend";


export function ClientCardDialog({
  open,
  onOpenChange,
  client,
}: ClientCardDialogProps) {
  const { loading } = useActionService();
  const [openDetail, setOpenDetail] = useState(false);
  const [action, setAction]=useState<Action>("completed")

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>{client.fullName}</DialogTitle>
          <DialogDescription>Datos de recepcion del cliente</DialogDescription>
        </DialogHeader>
        <form
          onSubmit={(e) => {
            e.preventDefault();
          }}
          className="space-y-12"
        >
          <p>Servicio: {client.service}</p>
          <div className="w-full flex justify-between">
            <div className=" space-y-2">
              <Label htmlFor="product">Nombre y Apellidos</Label>
              <p className="text-sm">{client.fullName}</p>
            </div>
            <div className=" space-y-2">
              <Label htmlFor="product">Phone</Label>
              <p className="text-sm">{client.phone}</p>
            </div>
            <div className=" space-y-2">
              <Label htmlFor="product">Email</Label>
              <p className="text-sm">{client.email}</p>
            </div>
          </div>
          <div className="w-full flex justify-between mt-10 px-8">
            <div className="space-y-2">
              <Label htmlFor="description">Ci</Label>
              <p>{client.ci}</p>
            </div>
            <div className="space-y-2">
              <Label htmlFor="description">Estado</Label>
              <p>{client.state}</p>
            </div>
          </div>
          <div className="w-full flex justify-between items-center mt-10 gap-2">
            <div className="space-y-2 w-1/2">
              <Label htmlFor="description">Notas de recepcion</Label>
              <Textarea
                defaultValue={client.notes}
                disabled
                rows={3}
                className="min-h-20  focus-visible:ring-1"
              />
            </div>
            <div className="space-y-2 w-1/2">
              <Label htmlFor="description">Observaciones de recepcion</Label>
              <Textarea
                defaultValue={client.observations}
                rows={2}
                disabled
                className="min-h-20  focus-visible:ring-1"
              />
            </div>
          </div>

          <div className="flex justify-end gap-4">
            <Button
              onClick={() => {
                setAction('completed')
                setOpenDetail(true);
                onOpenChange(false);
              }}
              type="submit"
              variant="outline"
              disabled={loading}
              className="hover:bg-green-700"
            >
              {loading ? "Procesando..." : "Completar servicio"}
            </Button>
            <Button
                 onClick={() => {
                setAction('suspend')
                setOpenDetail(true);
                onOpenChange(false);
              }}
              variant="outline"
              disabled={loading}
              className="hover:bg-red-700"
            >
              {loading ? "Procesando..." : "Suspender servicio"}
            </Button>
          </div>
        </form>
      </DialogContent>
      <DetailDialog
        open={openDetail}
        onOpenChange={setOpenDetail}
        client={client}
        action={action}
      />
    </Dialog>
  );
}
