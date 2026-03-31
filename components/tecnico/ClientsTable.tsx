"use client";

import { useActionState, useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Search, RefreshCcw } from "lucide-react";
import { Client } from "@/types/reception-response-types";
import { ClientCardDialog } from "./ClientCardDialog";
import { useHelper } from "@/hooks/useHelper";
import { useFilter } from "@/hooks/useFilters";
import { useActionService } from "@/hooks/useActionServices";
import { useReception } from "@/hooks/useReception";


interface WorkLogsTableProps {
  clients: Client[];
}

export function ClientsTable({ clients }: WorkLogsTableProps) {
  const [open, setOpen] = useState(false);
  const [clientDetail, setClientDetail] = useState<Client>(clients[0]);
  const { statusColors, statusLabels } = useHelper();
  const { filteredClient, setSearchTerm, searchTerm } = useFilter();
  const { fetchClients } = useReception();
  
  
  const clientPendient = clients.filter(
    (client) => client.state === "pendiente"
  );

 

  return (
    <div className="space-y-4 relative">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Buscar clientes por el nombre, ci, servicio o estado..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-10"
        />
      </div>

      <div className="rounded-lg border border-border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>CI</TableHead>
              <TableHead>Nombre y Apellidos</TableHead>
              <TableHead>Servicio</TableHead>
              <TableHead>Estado</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredClient(clientPendient).length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={4}
                  className="text-center text-muted-foreground"
                >
                  No se encontraron clientes
                </TableCell>
              </TableRow>
            ) : (
              filteredClient(clientPendient).map((client) => (
                <TableRow
                  key={client._id}
                  className="hover:cursor-pointer hover:bg-muted-foreground/80"
                  onClick={() => {
                    setOpen(true);
                    setClientDetail(client);
                  }}
                >
                  <TableCell>
                    <p className="text-sm">{client.ci}</p>
                  </TableCell>
                  <TableCell>
                    <p className="font-medium">{client.fullName}</p>
                  </TableCell>

                  <TableCell className="max-w-md">
                    <p className="line-clamp-2">{client.service}</p>
                  </TableCell>
                  <TableCell className="max-w-md">
                    <p
                      className={`line-clamp-2 ${
                        statusColors[client.state as keyof typeof statusColors]
                      }`}
                    >
                      {statusLabels[client.state as keyof typeof statusLabels]}
                    </p>
                  </TableCell>
                
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
      <div className="fixed bottom-4 right-4" onClick={fetchClients}>
        <RefreshCcw />
      </div>
      <ClientCardDialog
        open={open}
        onOpenChange={setOpen}
        client={clientDetail}
      />
    </div>
  );
}
