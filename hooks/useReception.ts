import { receptionServices } from "@/services/reception.services";
import { FieldValues } from "react-hook-form";
import { useHandleError } from "./useHandleError";
import { useReceptionStore } from "@/store/reception.store";
import { useState } from "react";
import { useToast } from "./use-toast";

export const useReception = () => {
  const [loading, setLoading] = useState(false)
  const { addClient, clients } = receptionServices();
  const { handleError } = useHandleError();
  const {saveClients}=useReceptionStore()
  const {toast}=useToast()

  const createReception = async (dataForm: FieldValues) => {
    setLoading(true)
    try {
      const { data } = await addClient(dataForm);
      toast({
        variant:"success",
        description:data.message
      })
      return true
    } catch (error) {
      const errorMessage = handleError(error);
      toast({
        variant:"error",
        description:errorMessage
      })
      return null
    }finally{
      fetchClients()
      setLoading(false)
    }
  };

const fetchClients = async ()=>{
  setLoading(true)
  try {
    const {data} = await clients()
    saveClients(data)
  } catch (error) {
    const errorMessage = handleError(error)
    console.log(errorMessage)
  }finally{
    setLoading(false)
  }
}

  return {createReception, fetchClients, loading}
};
