import { api } from "@/intance/axios-intance";
import { FieldValues } from "react-hook-form";

export const adminServices = () => {
  const getUsersService = async () => {
    const response = await api.get("/admin/users");
    return response;
  };

  const registerUserService = async (formData: FieldValues) => {
    const response = api.post("/admin/register", formData);
    return response;
  };

  const deleteUserService = async (_id: string) => {
    const response = await api.get(`/admin/delete/${_id}`);
    return response;
  };

  const getAnalitycs = async () => {
    const response = await api.get("/admin/analitycs");
    return response;
  };

  const updateUserService = async (_id: string, data: FieldValues) => {
    const body = {
      name: data.name,
      role: data.role,
      phone: data.phone,
    };
    const response = await api.put(`/admin/update/${_id}`, body);
    return response;
  };

  return {
    getUsersService,
    registerUserService,
    deleteUserService,
    getAnalitycs,
    updateUserService
  };
};
