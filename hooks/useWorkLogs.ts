import { tecnicalServices } from "@/services/tecnical.services";
import { useHandleError } from "./useHandleError";
import { useWorkLogsStore } from "@/store/worklogs.store";
import { FieldValues } from "react-hook-form";
import { useToast } from "./use-toast";
import { useState } from "react";

export const useWorkLogs = () => {
  const { registerWorklog, fetchWorklogs } = tecnicalServices();
  const { handleError } = useHandleError();
  const { saveWorklogs } = useWorkLogsStore();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);

  const worklogs = async () => {
    try {
      const { data } = await fetchWorklogs();
      
      saveWorklogs(data);
    } catch (error) {
      const errorMessage = handleError(error);
      console.log(errorMessage);
    }
  };

  const addWorklog = async (dataForm: FieldValues) => {
    setLoading(true);
    try {
      const { data } = await registerWorklog(dataForm); 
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
      worklogs();
    }
  };

  return { worklogs, addWorklog, loading };
};
