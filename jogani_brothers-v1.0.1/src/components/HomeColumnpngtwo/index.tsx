import React from "react";
import { Heading, Img } from "./..";

interface Props {
  className?: string;
  secondaryimage?: string;
  primaryimage?: string;
  deepakbrand?: string;
  sortexwheat?: string;
}

export default function HomeColumnpngtwo({
  secondaryimage = "",
  primaryimage = "images/img_png_3.png",
  deepakbrand = "DEEPAK BRAND",
  sortexwheat = "Sortex wheat",
  ...props
}: Props) {
  return (
    <div {...props} className={`${props.className} flex flex-col items-center w-full`}>
      <div className=" h-[373px] ">

        <Img
          src={primaryimage}
          alt="primary image"
          className=" left-0 right-0 top-[0.00px] m-auto h-[331px] object-cover"
        />
      </div>
      <Heading size="lg" as="h3" >
        {deepakbrand}
      </Heading>
      <Heading size="s" as="h5" className="!text-[#0000007f]">
        {sortexwheat}
      </Heading>
    </div>
  );
}
