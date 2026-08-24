import React from "react";

const sizes = {
  xs: "text-sm font-medium",
  lg: "text-xl font-normal",
  s: "text-base font-normal",
  "2xl": "text-[25px] font-normal md:text-[23px] sm:text-[21px]",
  xl: "text-[22px] font-normal",
  md: "text-lg font-normal",
};

export type TextProps = Partial<{
  className: string;
  as: any;
  size: keyof typeof sizes;
}> &
  React.DetailedHTMLProps<React.HTMLAttributes<HTMLSpanElement>, HTMLSpanElement>;

const Text: React.FC<React.PropsWithChildren<TextProps>> = ({
  children,
  className = "",
  as,
  size = "lg",
  ...restProps
}) => {
  const Component = as || "p";

  return (
    <Component className={`text-[#000000cc] font-['Lato'] ${className} ${sizes[size]}`} {...restProps}>
      {children}
    </Component>
  );
};

export { Text };
