import { Client } from "@/types/reception-response-types";
import { ServicesAtended } from "@/types/services-atended-types";
import { Venta } from "@/types/venta-response-types";
import { Worklog, Worklogs } from "@/types/worklogs-response-types";
import { useState } from "react";

export const useFilter = ()=>{
  const [searchTerm, setSearchTerm] = useState("");
  

    const filteredClient =(clients:Client[])=> clients!.filter(
        (client) =>
          client.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
          client.ci.toLowerCase().includes(searchTerm.toLowerCase()) ||
          client.service.toLowerCase().includes(searchTerm.toLowerCase()) ||
          client.state.toLowerCase().includes(searchTerm.toLowerCase())
      );

      const filteredReceptions = (receptions:Client[])=>receptions!.filter(
        (reception) =>
          reception.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
          reception.ci.toString().includes(searchTerm) ||
          reception.service.toLowerCase().includes(searchTerm.toLowerCase())||
          reception.state.toLowerCase().includes(searchTerm.toLowerCase()),
    
      )

      const filteredAtendedClients = (atendedClients:ServicesAtended[])=>atendedClients!.filter(
        (atendedClients) =>
          atendedClients.clientId.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
          atendedClients.clientId.ci.toString().includes(searchTerm) ||
          atendedClients.clientId.service.toLowerCase().includes(searchTerm.toLowerCase())||
          atendedClients.clientId.state.toLowerCase().includes(searchTerm.toLowerCase()),
    
      )

      const filteredLogs =(workLogs:Worklogs[])=> workLogs.filter(
    (log) =>
      log.comprobante?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.clientId?.fullName.toLowerCase().includes(searchTerm.toLowerCase())||
      log.clientId?.ci.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.state?.toLowerCase().includes(searchTerm.toLowerCase())


  );


  const filteredVentas =(venta:Venta[])=> venta.filter(
    (log) =>
      log.product.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.vendidoPor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.product.price
        .toLocaleString()
        .includes(String(searchTerm).toLowerCase()) ||
      log.comprobante
        .toLocaleString()
        .includes(String(searchTerm).toLowerCase())
  );


      return {filteredClient,filteredReceptions, setSearchTerm,filteredAtendedClients, filteredLogs, filteredVentas, searchTerm}
}