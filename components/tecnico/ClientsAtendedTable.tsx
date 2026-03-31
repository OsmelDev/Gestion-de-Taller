"use client";

import { useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { RefreshCcw, Search } from "lucide-react";
import { useHelper } from "@/hooks/useHelper";
import { useFilter } from "@/hooks/useFilters";
import { ServicesAtended } from "@/types/services-atended-types";
import { ClientAtendedCardDialog } from "./ClientAtendedCardDialog";
import { useActionService } from "@/hooks/useActionServices";
import { formatDistanceToNow } from "date-fns";
import { es } from "date-fns/locale";
import SumaryCard from "../SumaryCard";


interface WorkLogsTableProps {
  clients: ServicesAtended[];
}

export function ClientsAtendedTable({ clients }: WorkLogsTableProps) {
  const [open, setOpen] = useState(false);
  const [clientDetail, setClientDetail] = useState<ServicesAtended>(clients[0]);
  const { statusColors, statusLabels } = useHelper();
  const { filteredAtendedClients, setSearchTerm, searchTerm } = useFilter();
  const { getServicesCompleted } = useActionService();

  const formatTime = (time: number) => {
    if (time <= 59) return `${time}m`;

    const hours = time / 60;
    if (hours.toLocaleString().includes(",")) {
      const formatedTime = `${hours.toLocaleString().replace(",", "h ")}m`;
      return formatedTime;
    } else {
      return `${hours}h`;
    }
  };

  return (
    <div className="space-y-4">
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
              <TableHead>Comprobante</TableHead>
              <TableHead>Cliente</TableHead>
              <TableHead>CI</TableHead>
              <TableHead>Servicio</TableHead>
              <TableHead>Estado</TableHead>
              <TableHead>Tiempo del servicio</TableHead>
              <TableHead>Fecha</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredAtendedClients(clients).length === 0 ? (
             <TableRow>
             <TableCell
               colSpan={7}
               className="text-center text-muted-foreground"
             >
               No se encontraron clientes
             </TableCell>
           </TableRow>
            ) : (
              filteredAtendedClients(clients).map((client) => (
                <TableRow
                  key={client._id}
                  className="hover:cursor-pointer hover:bg-muted-foreground/80"
                  onClick={() => {
                    setOpen(true);
                    setClientDetail(client);
                  }}
                >
                  <TableCell>
                    <p className="text-sm">{client.comprobante}</p>
                  </TableCell>
                  <TableCell>
                    <p className="font-medium">{client.clientId.fullName}</p>
                  </TableCell>
                  <TableCell>
                    <p className="font-medium">{client.clientId.ci}</p>
                  </TableCell>

                  <TableCell className="max-w-md">
                    <p className="line-clamp-2">{client.clientId.service}</p>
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
                  <TableCell className="max-w-md">
                    <p className="line-clamp-2">{formatTime(client.time)}</p>
                  </TableCell>
                  <TableCell className="max-w-md">
                    <p className="line-clamp-2">
                      {formatDistanceToNow(client.createdAt, {
                        addSuffix: true,
                        locale: es,
                      })}
                    </p>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
      <SumaryCard data={filteredAtendedClients(clients)} />

      <div className="fixed bottom-4 right-4" onClick={getServicesCompleted}>
        <RefreshCcw />
      </div>
      
      {clientDetail && (
        <ClientAtendedCardDialog
          open={open}
          onOpenChange={setOpen}
          client={clientDetail}
        />
      )}
    </div>
  );
}
