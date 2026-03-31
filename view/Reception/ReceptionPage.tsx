"use client";

import { useState, useEffect } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ReceptionsTable } from "@/components/receptions/receptions-table";
import { AddReceptionDialog } from "@/components/receptions/add-reception-dialog";
import { useReception } from "@/hooks/useReception";
import { useReceptionStore } from "@/store/reception.store";

export default function RecepcionPage() {
  
  const [isDialogOpen, setIsDialogOpen] = useState(false);
const {fetchClients, loading}=useReception()
const {clients}=useReceptionStore()


  useEffect(() => {
    fetchClients();
  }, []);

  const handleReceptionAdded = () => {
    fetchClients();
    setIsDialogOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">
            Recepción de Clientes
          </h1>
          <p className="text-muted-foreground">
            Registra la entrada de clientes y servicios solicitados
          </p>
        </div>
        <Button onClick={() => setIsDialogOpen(true)} className="gap-2">
          <Plus className="h-4 w-4" />
          Nueva Recepción
        </Button>
      </div>
      

      <ReceptionsTable
        receptions={clients}
        isLoading={loading}
        onUpdate={fetchClients}
      />

      <AddReceptionDialog
        open={isDialogOpen}
        onOpenChange={setIsDialogOpen}
        onSuccess={handleReceptionAdded}
      />
    </div>
  );
}
