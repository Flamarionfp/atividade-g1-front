import { Link } from "react-router";
import { twMerge } from "tailwind-merge";

export const Logo = () => {
  return (
    <Link
      to="product"
      className={twMerge(
        "md:flex md:gap-[10px] md:items-center",
        "cursor-pointer",
        "hidden"
      )}
    >
      <h3 className="text-red-400 font-extrabold text-[24px]">Atividade G1</h3>
    </Link>
  );
};
