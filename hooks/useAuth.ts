"use client";

import { authServices } from "@/services/auth.service";
import { useAuthStore } from "@/store/auth.store";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { FieldValues } from "react-hook-form";
import { useHandleError } from "./useHandleError";
import { useToast } from "./use-toast";

export const useAuth = () => {
  const { signing, verify, logout } = authServices();
  const [loading, setLoading] = useState(false);
  const [error, setSetError] = useState<String>();
  const { toast } = useToast();
  const { handleError } = useHandleError();
  const { setUser } = useAuthStore();
  const router = useRouter();

  const login = async (formData: FieldValues) => {
    setLoading(true);
    try {
      const { data } = await signing(formData);
console.log(data)
      setUser(data);
      if (data.role === "tecnico") {
        return router.push("/tecnico");
      }
      if (data.role === "recepcion") {
        return router.push("/recepcion");
      }
      if (data.role === "administracion") {
        return router.push("/dashboard");
      }  
      if (data.role === "dependiente") {
        return router.push("/store");
      }
    } catch (error) {
      const errorMessage = handleError(error);
      setSetError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const checkAuth = async () => {
    setLoading(true);
    try {
      const { data } = await verify();

      if (!data) {
        router.push("/auth");
        return;
      }

      setUser(data);
    } catch (error: any) {
      console.log(error.response);
      if (error.response.status === 401) {
        return router.push("/auth");
      } else {
        const errorMessage = handleError(error);
        toast({
          variant: "error",
          description: errorMessage,
        });
      }
    } finally {
      setLoading(false);
    }
  };

  const signoff = async () => {
    setLoading(true);
    try {
      const { data } = await logout();
      if (data.closed === true) {
        router.push("/auth");
      }
    } catch (error) {
      const errorMessage = handleError(error);
      toast({
        variant: "error",
        description: errorMessage,
      });
    } finally {
      setLoading(false);
    }
  };

  return { login, checkAuth, loading, error, signoff };
};
