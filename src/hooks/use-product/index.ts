import { api } from "@/api";
import * as yup from "yup";

export const productSchema = yup.object().shape({
  id: yup.number(),
  name: yup.string().required("Campo obrigatório"),
  price: yup.number().required("Campo obrigatório"),
});

export type ProducInfertype = yup.InferType<typeof productSchema>;

export type ListProductReturnType = ProducInfertype[];

export function useProduct() {
  async function listProducts() {
    const response = await api.get(`/product`);

    console.log("DEBUG response", response);
    return response.data;
  }

  async function getProductById(id: string) {
    const response = await api.get(`/product/${id}`);
    return response.data;
  }

  return {
    listProducts,
    getProductById,
  };
}
