"use client";
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/pagination";
import { Autoplay, FreeMode, Pagination } from "swiper/modules";
import Link from "next/link";

const ClientCard = () => {
  return (
    <div className=" pt-[60px] ">
      <div className=" bg-[#5985b4] text-[#96c0f0] h-[500px] w-full">
        <div className=" text-center pt-12 text-3xl text-white font-semibold">
          Top products 
         
          <div className="flex flex-row ms-8 pt-4">
            <Swiper
              slidesPerView={3}
              spaceBetween={30}
              loop={true}
              freeMode={true}
              autoplay={{
                delay: 2500,
                disableOnInteraction: false,
              }}
              pagination={{
                clickable: true,
              }}
              modules={[Autoplay, FreeMode, Pagination]}
              className="mySwiper"
            >
              <SwiperSlide>
                <Link href="/product1">
                  <div className=" pl-1 my-4">
                    <div className="bg-white rounded-lg overflow-hidden mb-10 w-[350px] shadow-xl  hover:shadow-xl ">
                      <img
                        src="/assets/l343.jpg"
                        alt="image"
                        classNameName="w-full"
                      />
                      <div className="text-center pb-4  pt-2">
                        <p className="text-xl text-black font-medium mb-2">
                          Top Product1
                        </p>
                        <p className="text-base text-blue-400 font-normal ">
                          Description1
                        </p>
                      </div>
                    </div>
                  </div>
                </Link>
              </SwiperSlide>
              <SwiperSlide>
                <Link href="/product2">
                  <div className="pl-2 py-4">
                    <div className="bg-white rounded-lg overflow-hidden mb-10 w-[350px] shadow-xl  hover:shadow-xl ">
                      <img
                        src="/assets/l343.jpg"
                        alt="image"
                        classNameName="w-full"
                      />
                      <div className="text-center pb-4  pt-2">
                        <p className="text-xl text-black font-medium mb-2">
                          Top Product2
                        </p>
                        <p className="text-base text-blue-400 font-normal ">
                          Description2
                        </p>
                      </div>
                    </div>
                  </div>
                </Link>
              </SwiperSlide>
              <SwiperSlide>
                <Link href="/product1">
                  <div className=" pl-1 py-4">
                    <div className="bg-white rounded-lg overflow-hidden mb-10 w-[350px] shadow-xl  hover:shadow-xl ">
                      <img
                        src="/assets/l343.jpg"
                        alt="image"
                        classNameName="w-full"
                      />
                      <div className="text-center pb-4  pt-2">
                        <p className="text-xl text-black font-medium mb-2">
                          Top Product3
                        </p>
                        <p className="text-base text-blue-400 font-normal ">
                          Description3
                        </p>
                      </div>
                    </div>
                  </div>
                </Link>
              </SwiperSlide>
              <SwiperSlide>
                <Link href="/product3">
                  <div className=" pl-1 py-4">
                    <div className="bg-white rounded-lg overflow-hidden mb-10 w-[350px] shadow-xl  hover:shadow-xl ">
                      <img
                        src="/assets/l343.jpg"
                        alt="image"
                        classNameName="w-full"
                      />
                      <div className="text-center pb-4  pt-2">
                        <p className="text-xl text-black font-medium mb-2">
                          Top Product4
                        </p>
                        <p className="text-base text-blue-400 font-normal ">
                          Description4
                        </p>
                      </div>
                    </div>
                  </div>
                </Link>
              </SwiperSlide>
            </Swiper>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ClientCard;
