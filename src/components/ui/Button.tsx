import type { ButtonHTMLAttributes, ReactNode } from "react";

interface IProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  className?: string;
  width?: "w-full" | "w-fit";
}

const Button = ({ children, className, width, ...rest }: IProps) => {
  // console.log({ rest });
  return (
    <button
      className={`${className} ${width} w-full rounded-md text-white mt-5 cursor-pointer p-3`}
      {...rest}
    >
      {children}
    </button>
  );
};

export default Button;
