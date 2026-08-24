import React from "react";
import { Helmet } from "react-helmet";
import { Button, CheckBox, TextArea, Text, Img, Input, Heading, RatingBar } from "../../components";
import Footer from "../../components/Footer";
import Header from "../../components/Header";
import HomeColumnfounder from "../../components/HomeColumnfounder";
import HomeColumnpngtwo from "../../components/HomeColumnpngtwo";
import HomeOne from "../../components/HomeOne";
import { Grid } from "@mui/material";

export default function Home1() {
  return (
    <>
      <Helmet>
        <title>Jogani Brothers</title>
        <meta
          name="description"
          content="Discover Jogani Brothers' premium Sortex wheat products, crafted with quality and reliability. Explore our range, read client reviews, and get in touch for superior Kathiyawad wheat."
        />
      </Helmet>
      <div className="w-fit bg-[#ffffff]">
        {/* main header section */}
        <Header />
        <div className="flex flex-col items-center gap-[123px] md:gap-[70px] sm:gap-[61px]">
          {/* hero section */}
          <div className="flex flex-col items-center self-stretch flex-grow w-full">
            <section id="home" className="w-full">
            <div className="relative bg-[#0f0604] ">
              <div className="absolute z-[1] flex w-[48%] top-[27%] sm:top-[10%] justify-center bg-gradient-to-r from-[#110705] to-[#10070500] px-14  md:w-full md:p-5"> 
                <div className="flex w-[100%] flex-col gap-10 md:w-fit sm:m-5">
                  <Heading size="4xl" as="h1" className="leading-[71px] sm:text-center sm:mx-3 !text-[#ffffff] md:my-4">
                    Swad of Kathiyawad Gehu
                  </Heading>
                  <Text as="p" className="w-[84%] leading-7 !text-[#ffffff] sm:mx-3 md:w-full">
                    Expertly crafting premium Sortex wheat products, tailored for discerning buyers seeking quality and
                    reliability.
                  </Text>
                  <div className="flex w-[72%] items-center justify-between sm:flex-col gap-5 md:my-4 md:w-full">
                     <a href="#contact">
                    <Button
                      color="yellow_800_01"
                      size="md"
                      shape="round"
                      className="min-w-[190px] font-semibold sm:px-5"
                    >
                      Get in touch
                    </Button>
                    </a>
                    <Text as="p" className="border-b border-solid border-[#ffffff] pb-[11px] pt-0.5 !text-[#ffffff] whitespace-nowrap">
                      Call Us: 94287 12703
                    </Text>
                  </div>
                </div>
              </div>
              <Img
                src="images/img_ai_generated_ai.png"
                alt="ai image"
                className="h-[779px] w-[100%] object-cover md:ml-0 md:w-full"
              />
            </div>
            </section>

            {/* products showcase section */}
             <section id="products" className="w-full">
            <div className="container-xs mt-[76px] flex flex-col items-center gap-[93px] md:p-5 sm:gap-[26px]">
              <Heading size="3xl" as="h2">
                Our Products
              </Heading>
              <div className="flex gap-[25px] self-stretch md:flex-col">
                {/* {[...Array(3)].map((d, index) => ( */}
                  {/* key={"imageList" + index} */}
                  <Grid container rowSpacing={8} >
                    <Grid item xs={12} md={4} >
                      <HomeColumnpngtwo />
                    </Grid>
                    <Grid item xs={12} md={4}>
                      <HomeColumnpngtwo deepakbrand="CENTURY GOLD" primaryimage="images/img_png_4_325x216.png"/>
                    </Grid>
                    <Grid item xs={12} md={4}>
                      <HomeColumnpngtwo deepakbrand="KARNAVATI" primaryimage="images/img_png_324x216.png"/>
                    </Grid>
                </Grid>
               
                {/* ))} */}
              </div>
            </div>
            </section>

            {/* features section */}
            <div className="mt-[119px] flex justify-center self-stretch bg-[#faf9f9] pb-[178px] pt-[104px] md:py-5">
              <section id="feature">
              <div className="container-xs flex flex-col items-center pb-4 pl-[41px] pr-[47px] md:p-5 md:px-5">
                <Heading size="3xl" as="h3" className="text-center mx-auto">
                  Make Every Step User-Centric
                </Heading>
                <Text as="p" className="mt-3.5 !text-[#000000] text-center mx-auto">
                  Experience the rich taste and superior quality of our Khatiyawadi wheat.
                </Text>
                <div className="mt-[47px] grid grid-cols-3 justify-center gap-[110px] self-stretch md:grid-cols-2 sm:grid-cols-1">
                  {/* {[...Array(6)].map((d, index) => ( */}
                  <HomeOne supportlink="Support" descriptiontext="Reliable Assistance Every Step Of The Way" />
                  <HomeOne thumbsupimage="images/chart-bar.png" supportlink="Sales" descriptiontext="Effortless Transactions, Maximum Satification" />
                  <HomeOne thumbsupimage="images/Group.png" supportlink="Product" descriptiontext="Preminum Quality, Wide Selection Guaranted" />
                  <HomeOne thumbsupimage="images/folder-favorite.png" supportlink="Quality" descriptiontext="Consistency, Precision, Perfection" />
                  <HomeOne thumbsupimage="images/chart.png" supportlink="Result" descriptiontext="Achieving Success Together, Every Time" />
                  <HomeOne thumbsupimage="images/board.png" supportlink="Trust" descriptiontext="The Foundation of Our Relationship" />
                  {/* ))} */}
                </div>
                </div>
                </section>
            </div>
          </div>

          {/* testimonials section */}
          <section id="review">
          <div className="flex w-full flex-col items-center gap-[50px]">
            <div className="container-xs flex flex-col items-center gap-[18px] px-[250px] md:p-5 md:px-5 text-center mx-auto">
              <Text as="p" className="!text-[#000000]">
                200+ people have praised the exceptional quality of this Khatiyawadi wheat.
              </Text>
              <Heading size="2xl" as="h2">
                Our Happy Clients Say About Us
              </Heading>
            </div>
            <div className="flex w-[95%] gap-[30px]  md:flex-col items-center">
              <div className="flex w-full cursor-pointer flex-col items-start rounded-[10px] border border-solid border-[#e1e1e1] bg-[#ffffff] px-[38px] py-10 shadow-[0px_14px_44px_0px_#f3f3f326] hover:border hover:border-solid hover:border-[#e1e1e1] hover:shadow-[0px_14px_44px_0px_#f3f3f326] md:p-5">
                <RatingBar
                  value={5}
                  isEditable={true}
                  color="#f48300"
                  activeColor="#f48300"
                  size={22}
                  className="flex justify-between rounded-[1px]"
                />
                <Text as="p" className="mt-4 w-full leading-7">
                  This Khatiyawadi wheat is the best I've ever had. The grains are clean and consistent in size, making it perfect for milling my own flour. The taste is fantastic and really adds a rich, earthy flavor to all my dishes. Highly recommend!
                </Text>
                <div className="mt-10 flex w-[57%] items-center gap-4 md:w-full">
                  <Img
                    src="images/img_ellipse_1.png"
                    alt="reviewer image"
                    className="h-[64px] w-[64px] rounded-[50%]"
                  />
                  <div className="mb-[5px] flex flex-col items-start self-end">
                    <Heading size="s" as="h4">
                      Cynthia D&#39;Amore
                    </Heading>
                    <Text size="s" as="p" className="!text-[#000000]">
                      Customer
                    </Text>
                  </div>
                </div>
              </div>
              <div className="flex w-full cursor-pointer flex-col items-start rounded-[10px] border border-solid border-[#e1e1e1] bg-[#ffffff] px-[38px] py-10 shadow-[0px_14px_44px_0px_#f3f3f326] hover:border hover:border-solid hover:border-[#e1e1e1] hover:shadow-[0px_14px_44px_0px_#f3f3f326] md:p-5">
                <RatingBar
                  value={5}
                  isEditable={true}
                  color="#f48300"
                  activeColor="#f48300"
                  size={22}
                  className="flex justify-between rounded-[1px]"
                />
                <Text as="p" className="mt-4 w-full leading-7 !text-[#000000]">
                  I am very pleased with the quality of this Khatiyawadi wheat. It cooks well and has a wonderful, natural taste. The grains are well-sorted and free from impurities. The only reason for 5 stars is that the packaging could be more robust.
                </Text>
                <div className="mt-10 flex w-[49%] items-center gap-4 md:w-full">
                  <Img
                    src="images/img_ellipse_1_64x64.png"
                    alt="circleimage"
                    className="h-[64px] w-[64px] rounded-[50%]"
                  />
                  <div className="mb-[5px] flex flex-col items-start self-end">
                    <Heading size="s" as="h5">
                      Darrel Beatty
                    </Heading>
                    <Text size="s" as="p" className="!text-[#000000]">
                      Customer
                    </Text>
                  </div>
                </div>
              </div>
              <div className="flex w-full cursor-pointer flex-col items-start rounded-[10px] border border-solid border-[#e1e1e1] bg-[#ffffff] px-[38px] py-10 shadow-[0px_14px_44px_0px_#f3f3f326] hover:border hover:border-solid hover:border-[#e1e1e1] hover:shadow-[0px_14px_44px_0px_#f3f3f326] md:p-5">
                <RatingBar
                  value={5}
                  isEditable={true}
                  color="#f48300"
                  activeColor="#f48300"
                  size={22}
                  className="flex justify-between rounded-[1px]"
                />
                <Text as="p" className="mt-4 w-full leading-7">
                  Excellent quality Khatiyawadi wheat! I use it to make chapatis and they turn out soft and flavorful every time. The grains are uniform and free from any debris. The wheat has a great aroma and is very fresh. Will definitely purchase again.
                </Text>
                <div className="mt-10 flex w-[50%] items-center gap-4 md:w-full">
                  <Img src="images/img_ellipse_1_1.png" alt="circleimage" className="h-[64px] w-[64px] rounded-[50%]" />
                  <div className="mb-[5px] flex flex-col items-start gap-[3px] self-end">
                    <Heading size="s" as="h6">
                      Bernice Kutch
                    </Heading>
                    <Text size="s" as="p" className="!text-[#000000]">
                      Customer
                    </Text>
                  </div>
                </div>
              </div>
              <div className="flex w-full cursor-pointer flex-col items-start rounded-[10px] border border-solid border-[#e1e1e1] bg-[#ffffff] px-[38px] py-10 shadow-[0px_14px_44px_0px_#f3f3f326] hover:border hover:border-solid hover:border-[#e1e1e1] hover:shadow-[0px_14px_44px_0px_#f3f3f326] md:p-5">
                <RatingBar
                  value={5}
                  isEditable={true}
                  color="#f48300"
                  activeColor="#f48300"
                  size={22}
                  className="flex justify-between rounded-[1px]"
                />
                <Text as="p" className="mt-4 w-full leading-7">
                  Best Khatiyawadi wheat I've come across. The grains are clean and have an excellent flavor. It's perfect for all my culinary needs, from making bread to boiling for salads. The quality is consistently high, and it's great value for money.
                </Text>
                <div className="mt-10 flex w-[56%] items-center gap-4 md:w-full">
                  <Img src="images/img_ellipse_1_2.png" alt="circleimage" className="h-[64px] w-[64px] rounded-[50%]" />
                  <div className="mb-[5px] flex flex-col items-start gap-[3px] self-end">
                    <Heading size="s" as="h5">
                      Brian Williamson
                    </Heading>
                    <Text size="s" as="p" className="!text-[#000000]">
                      Customer
                    </Text>
                  </div>
                </div>
              </div>
            </div>
          </div>
          </section>

          {/* about us section */}
         
          <div className="flex flex-col items-center justify-center self-stretch bg-[#faf9f9] pb-[98px] pt-[104px] md:py-5">
             <section id="about">
            <div className="container-xs flex flex-col items-center gap-[100px] pl-[135px] pr-[105px] md:gap-[75px] md:p-5 md:px-5 sm:gap-[50px]">
              <div className="flex w-[100%] flex-col items-start gap-[80px] md:w-full ">
                <Heading size="3xl" as="h2" className="text-center mx-auto">
                  About Jogani Brothers
                </Heading>
                <Text size="xl" as="p" className="w-full leading-[30px]">
                  <span className="text-[#000000cc]">Founded in the 1980s as&nbsp;</span>
                  <span className="font-semibold text-[#000000]">
                    <>
                      JOGANI BROTHERS TRADING, our journey began with a vision to redefine excellence in the wheat
                      industry. Spearheaded by Shri Mandhubhai N. Jogani, our inaugural manufacturing facility marked
                      the genesis of a legacy built on integrity, quality, and innovation.
                      <br />
                      <br />
                      With each passing year, we evolved and grew, guided by the steadfast leadership of our founding
                      fathers. In 1984, we ventured into manufacturing, laying the foundation for what would become a
                      leading name in the wheat sector.
                      <br />
                      <br />
                      As time progressed, the reins of leadership transitioned seamlessly to the capable hands of Shri
                      Dipakbhai M. Jogani. Under his stewardship, we continued to thrive, driven by a commitment to
                      serve society through the creation of products of the highest quality.
                      <br />
                      <br />
                      Today, with the advent of the third generation, led by Khushalbhai D. Jogani, we embrace a new era
                      of innovation and expansion. Rooted in the fertile lands of Kathiyawad, we pride ourselves on
                      producing premium Kathiyawad wheat, renowned for its rich flavor and superior quality. Leveraging
                      state-of-the-art Sortex technology, each grain is meticulously sorted to ensure unparalleled
                      consistency and purity.
                      <br />
                      <br />
                      At Jogani, innovation is ingrained in our DNA. With a relentless pursuit of excellence, we push
                      the boundaries of what&#39;s possible, pioneering new processing techniques and sustainable
                      practices to meet the evolving needs of our customers.
                      <br />
                      <br />
                      Driven by a vision to make the name <br />
                      Jogani synonymous with excellence worldwide, we&#39;re committed to reaching newer markets through
                      digital platforms, bringing our finest products to homes across the globe.
                      <br />
                      <br />
                      Join us as we continue our journey towards excellence, guided by our founding values and a
                      commitment to shaping a future where the name Jogani is synonymous with the best in wheat
                      products.&quot;
                    </>
                  </span>
                </Text>
              </div>
              <div className="flex gap-[100px] self-stretch md:flex-col">
                {/* {[...Array(2)].map((d, index) => ( */}
                <HomeColumnfounder className="w-[50%] md:w-full md:gap-[23px]" imgName="images/papa.webp" />
                <HomeColumnfounder className="w-[50%] md:w-full " imgName="images/bhai.webp" foundertwo="Co-Founder" dipakbhai="KHUSHALBHAI JOGANI" />
                {/* ))} */}
              </div>
            </div>
             </section>
          </div>
         
          {/* bg-[url(/public/images/img_group_black_900_05.png)] */}
          {/* contact section */}
          <div className="container-xs flex items-center justify-between gap-5 md:flex-col md:p-5 ">
            <div className="flex h-[722px] w-[46%] flex-col items-start justify-center bg-[#faf9f9]  bg-cover bg-no-repeat px-[50px] pb-[334px] pt-[50px] md:h-auto md:w-full md:p-5"> 
              <a href="#">
                <Heading size="3xl" as="h2">
                  Contact Us
                </Heading>
              </a>
              <Text as="p" className="mt-3.5 w-full leading-[26px]">
                Join us as we continue our journey towards excellence, guided by our founding values and a commitment to
                shaping a future
              </Text>
              <div className="mt-[34px] flex items-center gap-3.5">
                <Img src="images/img_lock.svg" alt="lock icon" className="h-[36px] w-[36px]" />
                <Text as="p" className="self-end">
                  himanshujogani72020@gmail
                </Text>
              </div>
              <div className="mt-[21px] flex items-center gap-3.5">
                <Img src="images/img_frame.svg" alt="frame image" className="h-[36px] w-[36px]" />
                <Text as="p">94287 12703</Text>
              </div>
              <div className="mt-[21px] flex items-center gap-3.5 sm:flex-col">
                <Img
                  src="images/img_frame_black_900_02.svg"
                  alt="address image"
                  className="h-[36px] w-[36px] sm:w-full"
                />
                <Text as="p" className="self-end">
                  Jeshingpara, Street No: 5, Amreli
                </Text>
              </div>
            </div>
            <div className="flex w-[49%] flex-col gap-[34px] md:w-full">
               <section id="contact">
              <div className="flex flex-col items-start gap-[11px]">
                <Heading size="xl" as="h3">
                  Get in touch
                </Heading>
                <Text as="p" className="!text-[#000000]">
                  We’d love to hear from you. Please fill out this form.
                </Text>
              </div>
              <div className="flex flex-col items-start gap-[26px]">
                <div className="flex items-center gap-[26px] self-stretch md:flex-col">
                  <div className="flex w-full flex-col items-start gap-[7px]">
                    <Text size="xs" as="p" className="!text-[#344053]">
                      First name
                    </Text>
                    <Input
                      shape="round"
                      type="text"
                      name="First Name Input"
                      placeholder={`First name`}
                      className="self-stretch sm:pr-5"
                    />
                  </div>
                  <Input
                    type="text"
                    name="Last Name Field"
                    placeholder={`Last name`}
                    className="h-[72px] w-full pl-4 pr-[35px] sm:pr-5"
                  >
                    Last name
                  </Input>
                </div>
                <div className="flex flex-col items-start gap-[7px] self-stretch">
                  <Text size="xs" as="p" className="!text-[#344053]">
                    Email
                  </Text>
                  <Input
                    shape="round"
                    type="email"
                    name="Email Input"
                    placeholder={`you@company.com`}
                    className="self-stretch sm:pr-5"
                  />
                </div>
                <div className="flex flex-col items-start gap-[7px] self-stretch">
                  <Text size="xs" as="p" className="!text-[#344053]">
                    Phone number
                  </Text>
                   <Input
                    shape="round"
                    type="text"
                    name="Phone Number Input"
                    placeholder={`1234567890`}
                    className="self-stretch sm:pr-5"
                  />
                  {/* <div className="self-stretch">
                    <div className="flex items-center justify-center gap-3 rounded-lg border border-solid border-[#f4f4f4] bg-[#ffffff] pl-4 shadow-[0px_1px_2px_0px_#1018280c]">
                      <div className="flex">
                        <Text size="s" as="p" className="h-[20px] w-[21px] !text-[#667084]">
                          US
                        </Text>
                        <Img src="images/img_arrow_down.svg" alt="dropdown icon" className="h-[20px] w-[20px]" />
                      </div>
                      <div className="flex pb-[13px] pt-3.5">
                        <Text size="s" as="p" className="!text-[#667084]">
                          +1 (555) 000-0000
                        </Text>
                      </div>
                    </div>
                  </div> */}
                </div>
                <div className="flex flex-col items-start gap-1.5 self-stretch">
                  <Text size="xs" as="p" className="!text-[#344053]">
                    Message
                  </Text>
                  <TextArea shape="round" name="Message Input" className="self-stretch !border-[#f4f4f4]" />
                </div>
                <CheckBox
                  name="Privacy Checkbox"
                  label="You agree to our friendly privacy policy."
                  id="PrivacyCheckbox"
                  className="gap-[11px] p-px font-['Inter'] text-base font-medium text-[#344053]"
                />
                <Button
                  color="yellow_800_01"
                  size="lg"
                  shape="round"
                  className="w-full !rounded-[28px] font-semibold sm:px-5"
                >
                  Send message
                </Button>
              </div>
              </section>
            </div>
          </div>
        </div>

        {/* main footer section */}
        <Footer />
      </div>
    </>
  );
}
