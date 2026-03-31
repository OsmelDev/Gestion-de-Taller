"use client";

import { ClientsAtendedTable } from "@/components/tecnico/ClientsAtendedTable";
import { useActionService } from "@/hooks/useActionServices";
import { useReception } from "@/hooks/useReception";
import { useReceptionStore } from "@/store/reception.store";
import { useServicesAtendedStore } from "@/store/technical.store";
import { ClipboardList } from "lucide-react";
import { useEffect } from "react";

const page = () => {
  const { clients } = useReceptionStore();
  const {atendedClients}=useServicesAtendedStore()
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
            Listado de clientes atendidos
          </h1>
          <p className="text-muted-foreground">
            Clientes con el servicio completado
          </p>
        </div>
      </div>

      {clients && clients.length > 0 ? (
        <ClientsAtendedTable clients={atendedClients} />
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
