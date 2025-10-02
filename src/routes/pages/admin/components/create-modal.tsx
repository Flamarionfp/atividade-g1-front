import { Modal, type ModalInterface } from "./modal";
import { toast } from "react-hot-toast";
import { api } from "@/api";
import {
  useCreateProduct,
  type CreateProductType,
} from "@/hooks/use-create-product";
import type { AxiosError } from "axios";
import { Button, TextField } from "@/components";

export const CreateModal = (props: ModalInterface) => {
  const { open, handle } = props;
  const { createProductMethods } = useCreateProduct();
  const {
    handleSubmit,
    control,
    formState: { isSubmitting },
    reset,
  } = createProductMethods;

  const onSubmit = async (data: CreateProductType) => {
    try {
      const payload = {
        ...data,
      };

      const res = await api.post("/product", payload);
      if (res.status === 201) {
        handle();
        reset();
        return toast.success("Produto criado com sucesso!");
      }
      return toast.error("Erro desconhecido");
    } catch (error) {
      const aux = error as AxiosError<{ message: string }>;
      return toast.error(aux?.response?.data?.message || "Erro desconhecido");
    }
  };

  return (
    <Modal open={open} handle={handle} title="Criar Produto">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex flex-col gap-4 p-4"
      >
        <TextField
          id="name"
          label="Nome"
          control={control}
          type="text"
          placeholder="Digite o nome do veiculo"
          classNameLabel="text-neutral-600 font-medium"
          classNameInput="text-gray-800 placeholder-gray-400 bg-white"
        />

        <TextField
          id="price"
          label="Preço"
          control={control}
          type="number"
          placeholder="Preco"
          classNameLabel="text-neutral-600 font-medium"
          classNameInput="text-gray-800 placeholder-gray-400 bg-white"
        />

        <div className="flex justify-end gap-2 pt-4 border-t border-gray-200">
          <Button
            onClick={handle}
            disabled={isSubmitting}
            variant="outline"
            className="px-4 py-2"
          >
            Cancelar
          </Button>
          <Button
            type="submit"
            disabled={isSubmitting}
            className="px-4 py-2 disabled:opacity-50"
          >
            Salvar
          </Button>
        </div>
      </form>
    </Modal>
  );
};
