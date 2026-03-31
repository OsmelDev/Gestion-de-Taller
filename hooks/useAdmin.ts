import { adminServices } from "@/services/admin.services";
import { productServices } from "@/services/product.services";
import { useAdminStore } from "@/store/admin.store";
import { useState } from "react";
import { FieldValues } from "react-hook-form";
import { useToast } from "./use-toast";
import { useProductStore } from "@/store/product.store";
import { useAnalitycsStore } from "@/store/analitycs.store";
import { useHandleError } from "./useHandleError";
import { AxiosError } from "axios";

export const useAdmin = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string>();
  const { handleError } = useHandleError();
  const { toast } = useToast();

  const {
    getUsersService,
    deleteUserService,
    getAnalitycs,
    registerUserService,
    updateUserService,
  } = adminServices();
  const { getProducts, addProduct, deleteProduct, updateProduct } =
    productServices();
  const { setUsers } = useAdminStore();
  const { saveAnalitycs } = useAnalitycsStore();
  const { saveProducts } = useProductStore();

  const getUsers = async () => {
    try {
      const { data } = await getUsersService();
      setUsers(data);
    } catch (error) {
      const errorMessage = handleError(error);
      toast({
        variant: "error",
        description: errorMessage,
      });
    } 
  };

  const registerUser = async (formData: FieldValues) => {
    setLoading(true);
    try {
      const { data } = await registerUserService(formData);
      toast({
        variant: "success",
        description: data.message,
      });
      return true;
    } catch (error) {
      const errorMessage = handleError(error);
      toast({
        variant: "error",
        description: errorMessage,
      });
      return null;
    } finally {
      getUsers();
      setLoading(false);
    }
  };

  const deleteUser = async (_id: string) => {
    setLoading(true);
    try {
      const { data } = await deleteUserService(_id);
      toast({
        variant: "success",
        description: data.message,
      });
      return true;
    } catch (error) {
      const errorMessage = handleError(error);
      toast({
        variant: "error",
        description: errorMessage,
      });
      return null;
    } finally {
      getUsers();
      setLoading(false);
    }
  };

  const updateUser = async (_id: string, dataForm: FieldValues) => {
    setLoading(true);
    try {
      const { data } = await updateUserService(_id, dataForm);
      toast({
        variant: "success",
        description: data.message,
      });
      return true;
    } catch (error) {
      const errorMessage = handleError(error);
      toast({
        variant: "error",
        description: errorMessage,
      });
      return null;
    } finally {
      getUsers();
      setLoading(false);
    }
  };

  //products management
  const fetchProducts = async () => {
    try {
      const { data } = await getProducts();
      saveProducts(data);
    } catch (error) {
      if(error instanceof AxiosError && error.status === 404) setError(error.response?.data.message)
    //  const errorMessage = handleError(error)
    //  toast({
    //   variant:"error",
    //   description:errorMessage
    //  })
    }
  };

  const addProducts = async (dataForm: FieldValues) => {
    setLoading(true);
    try {
      const { data } = await addProduct(dataForm);
      toast({
        variant: "success",
        description: data.message,
      });
      return true;
    } catch (error) {
      const errorMessage = handleError(error);
      toast({
        variant: "error",
        description: errorMessage,
      });
      return false;
    } finally {
      fetchProducts();
      setLoading(false);
    }
  };

  const deleteProducts = async (_id: string) => {
    setLoading(true);
    try {
      const { data } = await deleteProduct(_id);
      toast({
        variant: "success",
        description: data.message,
      });
      return true;
    } catch (error) {
      const errorMessage = handleError(error);
      toast({
        variant: "error",
        description: errorMessage,
      });
      return null;
    } finally {
      fetchProducts();
      setLoading(false);
    }
  };

  const updateProducts = async (dataForm: FieldValues, _id: string) => {
    setLoading(true);
    try {
      const { data } = await updateProduct(dataForm, _id);
      toast({
        variant: "success",
        description: data.message,
      });
      return true;
    } catch (error) {
      const errorMessage = handleError(error);
      toast({
        variant: "error",
        description: errorMessage,
      });
      return null;
    } finally {
      fetchProducts();
      setLoading(false);
    }
  };

  //Analitycs management
  const fetchAnalitycs = async () => {
    try {
      const { data } = await getAnalitycs();
      saveAnalitycs(data);
    } catch (error) {
      const errorMessage = handleError(error);
      toast({
        variant: "error",
        description: errorMessage,
      });
    }
  };

  return {
    getUsers,
    deleteUser,
    fetchProducts,
    addProducts,
    deleteProducts,
    updateProducts,
    fetchAnalitycs,
    registerUser,
    updateUser,
    loading,
    error
    
  };
};
