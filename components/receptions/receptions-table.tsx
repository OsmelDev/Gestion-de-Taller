"use client";

import { useState } from "react";
import { format } from "date-fns";
import { es } from "date-fns/locale";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { MdCall, MdEmail } from "react-icons/md";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Client } from "@/types/reception-response-types";
import { useFilter } from "@/hooks/useFilters";
import { useHelper } from "@/hooks/useHelper";

interface ReceptionsTableProps {
  receptions: Client[];
  isLoading: boolean;
  onUpdate: () => void;
}

export function ReceptionsTable({
  receptions,
  isLoading,
  onUpdate,
}: ReceptionsTableProps) {
  const { filteredReceptions, setSearchTerm, searchTerm } = useFilter();
  const { statusColors, statusLabels } = useHelper();

  if (isLoading) {
    return (
      <div className="text-center py-8 text-muted-foreground">
        Cargando recepciones...
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Buscar por nombre, CI o servicio..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-9"
        />
      </div>

      <div className="rounded-lg border border-border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>CI</TableHead>
              <TableHead>Nombre Completo</TableHead>
              <TableHead>Servicio Solicitado</TableHead>
              <TableHead>Contacto</TableHead>
              <TableHead>Estado</TableHead>
              <TableHead>Fecha</TableHead>
              <TableHead className="w-[50px]"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredReceptions(receptions).length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={7}
                  className="text-center text-muted-foreground"
                >
                  No se encontraron recepciones
                </TableCell>
              </TableRow>
            ) : (
              filteredReceptions(receptions).map((reception) => (
                <TableRow key={reception._id}>
                  <TableCell className="font-medium">{reception.ci}</TableCell>
                  <TableCell>{reception.fullName}</TableCell>
                  <TableCell>{reception.service}</TableCell>
                  <TableCell>
                    <div className="text-sm">
                      {reception.phone && (
                        <div className="flex items-center gap-1">
                          <p>
                            <MdCall size={18} />
                          </p>
                          <p className="font-semibold"> {reception.phone}</p>{" "}
                        </div>
                      )}
                      {reception.email && (
                        <div className="text-muted-foreground flex items-center gap-1">
                          <MdEmail size={16} />
                          <p className="font-semibold">{reception.email}</p>
                        </div>
                      )}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant="outline"
                      className={
                        statusColors[
                          reception.state as keyof typeof statusColors
                        ]
                      }
                    >
                      {
                        statusLabels[
                          reception.state as keyof typeof statusLabels
                        ]
                      }
                    </Badge>
                  </TableCell>
                  <TableCell>
                    {format(new Date(reception.createdAt), "dd/MM/yyyy HH:mm", {
                      locale: es,
                    })}
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
