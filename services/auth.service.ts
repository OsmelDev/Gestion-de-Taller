import { api, clearSession, storeAccessToken } from "@/intance/axios-intance";
import { FieldValues } from "react-hook-form";

export const authServices = () => {
  const signing = async (formData: FieldValues) => {
    const body = {
      name: formData.username,
      password: formData.passd,
    };
    const response = await api.post("/auth/login", body, {withCredentials:true});
    const accessToken = (response.data as any)?.accessToken ?? (response.data as any)?.token;
    if (accessToken) {
      storeAccessToken(accessToken);
    }
    return response;
  };

  const signup = async (formData: FieldValues) => {
    const body = {
      name: formData.name,
      password: formData.password,
      role: formData.rol,
    };
    const response = await api.post("/auth/register", body);
    return response;
  };

  const verify = async () => {
    const response = api.get("/auth/verify");
    return response;
  };

  const logout = async () => {
    const response = await api.post("/auth/logout", {});
    clearSession();
    return response;
  };

  return { signing, signup, verify, logout };
};
