import React, { useState } from "react";
import { Button, Heading, Img } from "./..";
import './header.css'

interface Props {
  className?: string;
}

export default function Header({ ...props }: Props) {

  const [menu, setMenu] = useState(true);

 function setMenuFunction(){ 
   setMenu(!menu);
  }
  return (
    <header
      {...props}
      className={`${props.className} container-xs flex justify-between items-center py-[13px] border-[#00000033] border-b border-solid sm:flex-col md:flex-row `}
    >
      <div className="flex items-center gap-5 sm:flex-row md:p-5 justify-between sm:w-full sm:py-0">
        <Img src="images/img_header_logo.png" alt="logo" className="h-[71px] w-[74px] object-contain" />
        <div className="flex flex-row gap-2 hidden sm:flex">
          <a href="#contact">
          <Button
            color="yellow_800"
            size="sm"
            shape="round"
            className="min-w-[136px] !rounded-[25px] font-semibold text-[#ffffff] sm:px-5"
          >
            Get in touch
            </Button>
          </a>
           <button onClick={setMenuFunction}>
            <img src="images/Frame.png" alt="" />
           </button>
        </div>
       
      </div>
      
      <div className={menu ? "flex items-start gap-[46px] sm:flex-col sm:hidden":"flex items-start gap-[46px] sm:flex-col "}>
          <ul className="!mt-[13px] flex flex-wrap gap-[43px] sm:flex-col">
            <li>
              <a href="#home">
                <Heading as="h6" className="!text-[#18181b]">
                  Home
                </Heading>
              </a>
            </li>
            <li>
              <a href="#products">
                <Heading as="h6" className="!text-[#18181b]">
                  Products
                </Heading>
              </a>
            </li>
            <li>
              <a href="#feature">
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
              <a href="#about">
                <Heading as="h6" className="!text-[#18181b]">
                  About
                </Heading>
              </a>
            </li>
          </ul>
          <a href="#contact">
          <Button
            color="yellow_800"
            size="sm"
            shape="round"
            className="min-w-[136px] !rounded-[25px] font-semibold text-[#ffffff] sm:px-5 sm:hidden"
          >
            Get in touch
            </Button>
          </a>
        </div>
    </header>
  );
}
