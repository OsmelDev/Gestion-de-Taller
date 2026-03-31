import { api } from "@/intance/axios-intance";
import { FieldValues } from "react-hook-form";

export const productServices = () => {
  const getProducts = async () => {
    const response = await api.get("/products/all");
    return response;
  };
  const addProduct = async (data: FieldValues) => {
    const body = {
      brand: data.brand,
      name: data.name,
      price: data.price,
      description: data.description,
      category: data.category,
      stock: data.stock,
    };

    const response = await api.post("/products/add", body);
    return response;
  };

  const deleteProduct = async (_id: string) => {
    const response = await api.get(`/products/delete/${_id}`);
    return response;
  };

  const updateProduct = async (data: FieldValues, _id: string) => {
    const body = {
      brand: data.brand,
      name: data.name,
      price: data.price,
      description: data.description,
      category: data.category,
      stock: data.stock,
    };
    const response = await api.put(`/products/update/${_id}`, body);
    return response;
  };

  return { getProducts, addProduct, deleteProduct, updateProduct };
};
