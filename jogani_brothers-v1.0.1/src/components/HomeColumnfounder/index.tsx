import React from "react";
import { Text, Heading, Img } from "./..";

interface Props {
  className?: string;
  imgName?: string;
  foundertwo?: string;
  dipakbhai?: string;
}

export default function HomeColumnfounder({imgName = "", foundertwo = "Founder", dipakbhai = "DIPAKBHAI JOGANI", ...props }: Props) {
  return (
    <div {...props} className={`${props.className} flex flex-col items-center gap-[23px]`}>
      <Img src={imgName} alt="founder image" className="h-[306px] w-[306px] rounded-[50%]" />
      <Heading size="xl" as="h1">
        {foundertwo}
      </Heading>
      <Text  as="p" className="tracking-[9.00px] !text-[#dba712] md:text-center">
        {dipakbhai}
      </Text>
    </div>
  );
}
