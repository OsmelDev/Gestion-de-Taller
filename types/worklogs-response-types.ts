import { Client } from "./reception-response-types";

export interface Worklog {
  description: string;
  time: number;
  created_by: { name: string; _id: string };
  _id: string;
  product: {
    _id: string;
    brand: string;
    name: string;
  };
  createdAt: string;
  updatedAt: string;
}


export interface Worklogs{
    atendedBy: {
      name: string;
      _id: string;
      role:string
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