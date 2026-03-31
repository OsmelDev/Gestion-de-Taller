import { api } from "@/intance/axios-intance";
import { Client } from "@/types/reception-response-types";
import { FieldValues } from "react-hook-form";

export const actionServices = () => {
  const complete = async (client: Client, data: FieldValues) => {
    const response = await api.put(`/service/complete/${client._id}`, data);
    return response;
  };

  const suspend = async (client: Client, data: FieldValues) => {
    const response = await api.put(`/service/suspend/${client._id}`, data);
    return response;
  };

  const clients = async () => {
    const response = await api.get("/service/clients");
    return response;
  };

  return { complete, suspend, clients };
};