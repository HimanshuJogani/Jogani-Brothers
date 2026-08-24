import React from "react";

const shapes = {
  round: "rounded-[27px]",
  circle: "rounded-[50%]",
} as const;
const variants = {
  fill: {
    orange_700: "bg-[#f48300]",
    yellow_800: "bg-[#dba712]",
    yellow_800_01: "bg-[#dba712] text-[#ffffff]",
    blue_gray_900_33: "bg-[#1e293b33]",
  },
} as const;
const sizes = {
  md: "h-[54px] px-[35px] text-xl",
  lg: "h-[56px] px-[35px] text-base",
  sm: "h-[50px] px-6 text-base",
  xs: "h-[28px] px-[7px]",
} as const;

type ButtonProps = Omit<
  React.DetailedHTMLProps<React.ButtonHTMLAttributes<HTMLButtonElement>, HTMLButtonElement>,
  "onClick"
> &
  Partial<{
    className: string;
    leftIcon: React.ReactNode;
    rightIcon: React.ReactNode;
    onClick: () => void;
    shape: keyof typeof shapes;
    variant: keyof typeof variants;
    size: keyof typeof sizes;
    color: string;
  }>;
const Button: React.FC<React.PropsWithChildren<ButtonProps>> = ({
  children,
  className = "",
  leftIcon,
  rightIcon,
  shape,
  variant = "fill",
  size = "xs",
  color = "blue_gray_900_33",
  ...restProps
}) => {
  return (
    <button
      className={`${className} flex flex-row items-center justify-center text-center cursor-pointer ${(shape && shapes[shape]) || ""} ${(size && sizes[size]) || ""} ${(variant && variants[variant]?.[color as keyof (typeof variants)[typeof variant]]) || ""}`}
      {...restProps}
    >
      {!!leftIcon && leftIcon}
      {children}
      {!!rightIcon && rightIcon}
    </button>
  );
};

export { Button };
