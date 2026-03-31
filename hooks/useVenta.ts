import { useHandleError } from "./useHandleError";
import { FieldValues } from "react-hook-form";
import { useToast } from "./use-toast";
import { useState } from "react";
import { ventaService } from "@/services/ventas.services";
import { useVentaStore } from "@/store/venta.store";

export const useVenta = () => {
  const{addVenta, getVentas}=ventaService()
  
  const { handleError } = useHandleError();
  
  const {saveVentas}=useVentaStore()

  const { toast } = useToast();
  const [loading, setLoading] = useState(false);

  const ventas = async () => {
    try {
      const { data } = await getVentas();
      saveVentas(data);
    } catch (error) {
      const errorMessage = handleError(error);
      console.log(errorMessage);
    }
  };

  const registerVenta = async (dataForm: FieldValues) => {
    setLoading(true);
    try {
      const { data } = await addVenta(dataForm);
      toast({
        variant: "success",
        description: data.message,
      });
      return true
    } catch (error) {
      const errorMessage = handleError(error);
      toast({
        variant: "error",
        description: errorMessage,
      });
      return null
    } finally {
      setLoading(false);
      ventas();
    }
  };

  return { ventas, registerVenta, loading };
};
