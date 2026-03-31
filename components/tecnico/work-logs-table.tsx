"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { es } from "date-fns/locale";
import { Worklog, Worklogs } from "@/types/worklogs-response-types";
import SumaryCard from "../SumaryCard";
import { useFilter } from "@/hooks/useFilters";
import { useHelper } from "@/hooks/useHelper";


interface WorkLogsTableProps {
  workLogs: Worklogs[];
}

export function WorkLogsTable({ workLogs }: WorkLogsTableProps) {
  const { filteredLogs, searchTerm, setSearchTerm } = useFilter();
  const { statusColors, statusLabels } = useHelper();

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
          placeholder="Buscar trabajos por descripción, brand o producto..."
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
                <TableHead>Tecnico</TableHead>
                <TableHead>Fecha</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredLogs.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={4}
                  className="text-center text-muted-foreground"
                >
                  No se encontraron trabajos
                </TableCell>
              </TableRow>
            ) : (
              filteredLogs(workLogs).map((log) => (
                             <TableRow
                key={log._id}
                className="hover:cursor-pointer hover:bg-muted-foreground/80"
               
              >
                <TableCell>
                  <p className="text-sm">{log.comprobante}</p>
                </TableCell>
                <TableCell>
                  <p className="font-medium">{log.clientId.fullName}</p>
                </TableCell>
                <TableCell>
                  <p className="font-medium">{log.clientId.ci}</p>
                </TableCell>

                <TableCell className="max-w-md">
                  <p className="line-clamp-2">{log.clientId.service}</p>
                </TableCell>
                <TableCell className="max-w-md">
                  <p
                    className={`line-clamp-2 ${
                      statusColors[log.state as keyof typeof statusColors]
                    }`}
                  >
                    {statusLabels[log.state as keyof typeof statusLabels]}
                  </p>
                </TableCell>
                <TableCell className="max-w-md">
                  <p className="line-clamp-2">{formatTime(log.time)}</p>
                </TableCell>
                <TableCell className="max-w-md">
                  <p className="line-clamp-2">{log.atendedBy.name}</p>
                </TableCell>
                <TableCell className="max-w-md">
                  <p className="line-clamp-2">
                    {formatDistanceToNow(log.createdAt, {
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

      {/* Summary Card */}
      <SumaryCard data={filteredLogs(workLogs)} />
    </div>
  );
}
