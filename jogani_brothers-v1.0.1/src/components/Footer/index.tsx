import React from "react";
import { Text, Button, Img, Heading } from "./..";

interface Props {
  className?: string;
}

export default function Footer({ ...props }: Props) {
  return (
    <footer
      {...props}
      className={`${props.className} flex justify-center items-center mt-[105px] pt-[35px] pb-[15px] sm:pt-5 bg-[#f8fafc]`}
    >
      <div className="mx-auto flex w-full max-w-[1298px] justify-center md:p-5">
        <div className="flex w-full flex-col gap-[21px]">
          <div>
            <div className="relative z-[2] flex flex-col items-left">
              <Img src="images/img_footer_logo.png" alt="footer logo" className="h-[71px] w-[74px] object-contain" />
            </div>
            <div className="relative mt-[-49px] flex flex-col items-end gap-[47px]">
              <div className="mr-[7px] flex w-[65%] items-center justify-between gap-5 md:mr-0 md:w-full md:flex-col">
                <ul className="flex w-[59%] flex-wrap justify-between gap-5 md:w-full z-[3] md:hidden">
                  <li>
                    <a href="#home" >
                      <Heading as="h6" className="!text-[#18181b]">
                        Home
                      </Heading>
                    </a>
                  </li>
                  <li>
                    <a href="#products" >
                      <Heading as="h6" className="!text-[#18181b]">
                        Products
                      </Heading>
                    </a>
                  </li>
                  <li>
                    <a href="#feature" >
                      <Heading as="h6" className="!text-[#18181b]">
                        Features
                      </Heading>
                    </a>
                  </li>
                  <li>
                    <a href="#review">
                      <Heading as="h6" className="!text-[#18181b]">
                        Client Review
                      </Heading>
                    </a>
                  </li>
                  <li>
                    <a href="#about" >
                      <Heading as="h6" className="!text-[#18181b]">
                        About
                      </Heading>
                    </a>
                  </li>
                </ul>
                <div className="flex gap-3">
                  <Button shape="circle" className="w-[28px] !rounded-[14px]">
                    <Img src="images/img_trash.svg" />
                  </Button>
                  <Button color="orange_700" shape="circle" className="w-[28px] !rounded-[14px]">
                    <Img src="images/img_facebook.svg" />
                  </Button>
                  <Button shape="circle" className="w-[28px] !rounded-[14px]">
                    <Img src="images/img_info.svg" />
                  </Button>
                  <Button shape="circle" className="w-[28px] !rounded-[14px]">
                    <Img src="images/img_user.svg" />
                  </Button>
                </div>
              </div>
              <div className="h-px w-full self-stretch bg-[#00000019]" />
            </div>
          </div>
          <div className="flex flex-wrap justify-between gap-5">
            <Text size="xs" as="p" className="!font-['Poppins'] !font-normal !text-[#757575]">
              © Copyright 2024, All Rights Reserved by Logo
            </Text>
            <Text size="xs" as="p" className="!font-['Poppins'] !font-normal !text-[#757575]">
              Service Provided By Jogani Brothers
            </Text>
          </div>
        </div>
      </div>
    </footer>
  );
}
