import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

export const createProductSchema = yup.object().shape({
  name: yup.string().required("O nome é obrigatorio"),
  price: yup
    .number()
    .typeError("O preco deve ser um numero")
    .positive("O preco deve ser maior que 0")
    .required("O preco é obrigatorio"),
});

export type CreateProductType = yup.InferType<typeof createProductSchema>;

export function useCreateProduct() {
  const createProductMethods = useForm<CreateProductType>({
    resolver: yupResolver(createProductSchema),
    defaultValues: {
      name: "",
      price: undefined,
    },
  });

  return {
    createProductMethods,
  };
}
