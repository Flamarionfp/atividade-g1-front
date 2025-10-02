import { useParams } from "react-router";
import { Container } from "@/components";
import { twMerge } from "tailwind-merge";
import { currencyFormatterForFixValues } from "@/helpers";
import { useProduct, type ProducInfertype } from "@/hooks";
import { useQuery } from "@tanstack/react-query";
import { FaTruckLoading } from "react-icons/fa";

export function ProductPage() {
  const { productId } = useParams();

  const { getProductById } = useProduct();

  const product = useQuery<ProducInfertype>({
    queryKey: ["product-by-id"],
    queryFn: () => getProductById(productId ?? ""),
  });

  if (product.isLoading) {
    return (
      <Container
        className={twMerge("flex items-center justify-center", "h-[500px]")}
      >
        <FaTruckLoading className="animate-spin" size={30} />
      </Container>
    );
  }

  if (product.data) {
    const { name, price } = product.data;

    return (
      <Container
        className={twMerge(
          "py-[132px]",
          "grid grid-cols-1 gap-[32px]",
          "lg:grid-cols-2"
        )}
      >
        <div className="flex flex-col gap-[24px]">
          <div>
            <h1 className="text-4xl font-bold text-red-950">{name}</h1>
          </div>

          <div
            className={twMerge(
              "flex flex-col gap-[12px] items-center",
              "lg:flex-row"
            )}
          >
            <div className="flex flex-col w-full">
              <span className="text-[28px] font-bold text-red-950">
                {currencyFormatterForFixValues({
                  value: price ?? 0,
                  qtyDecimal: 2,
                  showR$: true,
                })}
              </span>
            </div>
          </div>
        </div>
      </Container>
    );
  }

  return (
    <Container
      className={twMerge(
        "py-[132px]",
        "grid grid-cols-1 gap-[32px]",
        "lg:grid-cols-2"
      )}
    >
      <div className="flex items-center justify-center">
        <img
          src="https://ih1.redbubble.net/image.4905811447.8675/flat,750x,075,f-pad,750x1000,f8f8f8.jpg"
          alt="Sem produto"
          className="max-h-[400px] object-contain"
        />
      </div>
      <h1 className="text-4xl font-bold text-red-950">
        Nenhum dado carregado para este produto
      </h1>
    </Container>
  );
}
