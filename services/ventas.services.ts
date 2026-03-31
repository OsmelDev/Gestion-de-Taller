import { api } from "@/intance/axios-intance";
import { FieldValues } from "react-hook-form";

export const ventaService = () => {
  const addVenta = async (data: FieldValues) => {
    const body = {
      comprobante: data.comprobante,
    };
    const response = await api.post(`/venta/add-venta/${data.product}`, body);
    return response;
  };

  const getVentas = async () => {
    const response = await api.get("/venta/venta");
    return response;
  };

  return { addVenta, getVentas };
};