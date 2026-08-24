import React from "react";

const sizes = {
  "3xl": "text-[50px] font-semibold md:text-[46px] sm:text-[40px]",
  "2xl": "text-5xl font-semibold md:text-[44px] sm:text-[38px]",
  xl: "text-4xl font-semibold md:text-[34px] sm:text-[32px]",
  "4xl": "text-[65px] font-semibold md:text-5xl",
  s: "text-xl font-semibold",
  md: "text-[21px] font-bold",
  xs: "text-base font-semibold",
  lg: "text-3xl font-semibold md:text-[28px] sm:text-[26px]",
};

export type HeadingProps = Partial<{
  className: string;
  as: any;
  size: keyof typeof sizes;
}> &
  React.DetailedHTMLProps<React.HTMLAttributes<HTMLSpanElement>, HTMLSpanElement>;

const Heading: React.FC<React.PropsWithChildren<HeadingProps>> = ({
  children,
  className = "",
  size = "xs",
  as,
  ...restProps
}) => {
  const Component = as || "h6";

  return (
    <Component className={`text-[#000000] font-['Lato'] ${className} ${sizes[size]}`} {...restProps}>
      {children}
    </Component>
  );
};

export { Heading };
