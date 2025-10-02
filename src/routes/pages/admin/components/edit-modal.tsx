import { Modal, type ModalInterface } from "./modal";
import { toast } from "react-hot-toast";
import { api } from "@/api";
import {
  useCreateProduct,
  type CreateProductType,
} from "@/hooks/use-create-product";
import type { AxiosError } from "axios";
import { twMerge } from "tailwind-merge";

export interface Product extends CreateProductType {
  id: number;
}
interface EditModalProps extends ModalInterface {
  product: Product;
  onUpdated?: () => void;
}

export const EditModal = (props: EditModalProps) => {
  const { open, handle, product, onUpdated } = props;
  const { createProductMethods } = useCreateProduct();
  const {
    handleSubmit,
    formState: { isSubmitting },
  } = createProductMethods;

  const onSubmit = async (data: CreateProductType) => {
    try {
      const payload = {
        ...data,
      };
      const res = await api.put(`/product/${product.id}`, payload);
      if (res.status === 200) {
        handle();
        onUpdated?.();
        toast.success("Produto atualizado com sucesso!");
      } else {
        toast.error("Erro desconhecido");
      }
    } catch (error) {
      const aux = error as AxiosError<{ message: string }>;
      toast.error(aux?.response?.data?.message || "Erro desconhecido");
    }
  };

  return (
    <Modal open={open} handle={handle} title="Editar Produto">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className={twMerge("flex flex-col gap-4 p-4")}
      >
        <div className="flex justify-end gap-2 pt-4 border-t border-gray-200">
          <button
            type="button"
            onClick={handle}
            className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-100"
          >
            Cancelar
          </button>
          <button
            type="submit"
            disabled={isSubmitting}
            className="px-4 py-2 rounded-lg bg-red-600 text-white hover:bg-red-700 disabled:opacity-50"
          >
            {isSubmitting ? "Salvando..." : "Salvar"}
          </button>
        </div>
      </form>
    </Modal>
  );
};
