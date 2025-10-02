import { twMerge } from "tailwind-merge";
import { Button } from "@/components";

import { Link } from "react-router";
import { currencyFormatterForFixValues } from "@/helpers";

interface DefaultCardProps {
  href: string;
  name: string;

  price: number;
}

export const DefaultCard = (props: DefaultCardProps) => {
  const { name = "Nome não cadastrado", price = 0, href = "#" } = props;

  return (
    <Link to={href}>
      <div
        className={twMerge(
          "flex flex-col gap-[4px]",
          "p-[24px] bg-neutral-50 h-[388px]",
          "rounded-lg",
          "hover:shadow-2xl"
        )}
      >
        <h5 className="text-[20px] font-bold text-red-950">{name}</h5>

        <div
          className={twMerge(
            "flex flex-col gap-[12px] items-center",
            "lg:flex-row"
          )}
        >
          <div className="flex flex-col w-full">
            <span className="text-[20px] font-bold text-red-950">
              {currencyFormatterForFixValues({
                value: price,
                qtyDecimal: 2,
                showR$: true,
              })}
            </span>
            <span
              className={twMerge(
                "text-[14px] font-bold text-gray-400 underline",
                "text-nowrap"
              )}
            ></span>
          </div>
          <Button className="h-full">Comprar agora</Button>
        </div>
      </div>
    </Link>
  );
};
