import { actionServices } from "@/services/service.services";
import { Client } from "@/types/reception-response-types";
import { useToast } from "./use-toast";
import { useHandleError } from "./useHandleError";
import { useState } from "react";
import { useReception } from "./useReception";
import { useServicesAtendedStore } from "@/store/technical.store";
import { FieldValues } from "react-hook-form";

export const useActionService = () => {
  const { suspend, complete, clients } = actionServices();
  const { toast } = useToast();
  const { handleError } = useHandleError();
  const [loading, setLoading]= useState(false)
  const {fetchClients}=useReception()
  const {saveAtendedClients}=useServicesAtendedStore()

  const completeService = async (client: Client, dataForm:FieldValues) => {
    setLoading(true)

    try {
      const { data } = await complete(client, dataForm);
      toast({
        variant: "success",
        description: data.message,
      });
      return true
    } catch (error) {
      console.log(error);
      const errorMessage = handleError(error);
      toast({
        variant: "error",
        description: errorMessage,
      });
      return null
    }finally{
        setLoading(false)
        fetchClients()
    }
  };

  const suspendService = async (client: Client, dataForm:FieldValues) => {
    setLoading(true)
    try {
      const { data } = await suspend(client, dataForm);
      toast({
        variant: "success",
        description: data.message,
      });
      return true
    } catch (error) {
      console.log(error);
      const errorMessage = handleError(error);
      toast({
        variant: "error",
        description: errorMessage,
      });
      return null
    }finally{
        setLoading(false)
        fetchClients()
    }
  };

const getServicesCompleted = async ()=>{
try {
  const {data} = await clients()
  saveAtendedClients(data)
} catch (error) {
  console.log(error)
}
}
  return { completeService, suspendService, getServicesCompleted, loading };
};
 