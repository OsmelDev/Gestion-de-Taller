import { api } from "@/intance/axios-intance";
import { FieldValues } from "react-hook-form";

export const receptionServices = () => {
  const addClient = async (data: FieldValues) => {
    const body = {
      ci: data.ci,
      email: data.email,
      fullName: data.fullName,
      notes: data.notes,
      observations: data.observations,
      phone: data.phone,
      service: data.service,
      state: data.state,
    };
    const response = await api.post("/reception/reception-client", body);
    return response;
  };

  const clients = async () => {
    const response = await api.get("/reception/clients");
    return response;
  };

  return { addClient, clients };
};
