import { Client } from "./reception-response-types";

export interface ServicesAtended {
  atendedBy: {
    name: string;
    _id: string;
  };
  clientId: Client;
  comprobante: string;
  details: string;
  createdAt: string;
  state: string;
  updatedAt: string;
  _id: string;
  time:number
}
