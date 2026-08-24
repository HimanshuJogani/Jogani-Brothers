import React from "react";
import { Text, Heading, Img } from "./..";

interface Props {
  className?: string;
  thumbsupimage?: string;
  supportlink?: string;
  descriptiontext?: string;
}

export default function HomeOne({
  thumbsupimage = "images/img_thumbs_up.svg",
  supportlink = "Support",
  descriptiontext = "Lorem ipsum dolor sit amet, consectetur adipis elit. Sit enim nec, proin faucibus nibh et sagittis a. Lacinia purus ac amet.",
  ...props
}: Props) {
  return (
    <div {...props} className={`${props.className} flex flex-col items-center w-full`}>
      <Img src={thumbsupimage} alt="thumbs up" className="h-[44px] w-[44px]" />
      <a href="Support" target="_blank" rel="noreferrer" className="mt-12">
        <Heading size="md" as="h5" className="!text-[#18181b]">
          {supportlink}
        </Heading>
      </a>
      <Text size="md" as="p" className="mt-3 w-full text-center leading-[26px]">
        {descriptiontext}
      </Text>
    </div>
  );
}
