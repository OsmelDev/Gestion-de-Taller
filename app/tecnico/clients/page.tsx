"use client";

import { ClientsTable } from "@/components/tecnico/ClientsTable";
import { useActionService } from "@/hooks/useActionServices";
import { useReception } from "@/hooks/useReception";
import { useReceptionStore } from "@/store/reception.store";
import { ClipboardList } from "lucide-react";
import { useEffect } from "react";

const page = () => {
  const { clients } = useReceptionStore();
  const { fetchClients } = useReception();
  const {getServicesCompleted}=useActionService()

  useEffect(() => {
    fetchClients();
    getServicesCompleted()
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">
            Listado de clientes
          </h1>
          <p className="text-muted-foreground">
            Clientes en espera de atencion
          </p>
        </div>
      </div>

      {clients && clients.length > 0 ? (
        <ClientsTable clients={clients} />
      ) : (
        <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-border p-12">
          <ClipboardList className="h-12 w-12 text-muted-foreground" />
          <h3 className="mt-4 text-lg font-semibold text-foreground">
            Aun no ahi clientes
          </h3>
        </div>
      )}
    </div>
  );
};

export default page;
