import { api } from "@/intance/axios-intance";
import { FieldValues } from "react-hook-form";

export const tecnicalServices = () => {
  const registerWorklog = async (data: FieldValues) => {
    const body = {
      product: data.product,
      time: data.time,
      description: data.description,
    };

    const response = await api.post("/tecnical/register-work", body);
    return response;
  };

  const fetchWorklogs = async () => {
    const response = await api.get("/tecnical/worklogs");
    return response;
  };

  return { registerWorklog, fetchWorklogs };
};
