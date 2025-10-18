"use client";
import React from "react";
import HeaderSlider from "./SubComponets/HeaderSlider";
import { Button } from "./ui/button";
import ClientCard from "./SubComponets/ClientCard";
import ProductsSwiper from "./SubComponets/productsPage";
import Image from "next/image";
import ProductsPage from "./SubComponets/productsPage";

const MainPage = () => {
  return (
    <div className="bg-[#d2e7ff]">
      <HeaderSlider />
      <div className="flex flex-row w-full pt-16 px-16">
        <div className="w-1/2 h-full mx-10 ">
          <img
            src="/assets/l343.jpg"
            alt="image"
            className="w-[500px] h-auto object-cover"
          />

          {/* <Image 
  src="/assets/DataAiBanner2.jpg"  
  alt="image"
  width={500} 
  height={300} 
  layout="intrinsic"
/> */}
        </div>
        <div className="w-1/2 h-full flex items-center justify-center ps-10 bg-gray-100 mt-1  p-5">
          <div className="text-lg text-gray-700 pb-3 ">
            <h1 className="font-bold text-2xl text-[#0F3661]"> WELCOME </h1>
            Schumann Resonance, a natural electromagnetic pulse resonating
            across the planet. This rhythm symbolizes balance, stability, and
            connection—values we deeply integrate into our services and
            solutions. 
            This rhythm symbolizes balance, stability, and
            connection—values we deeply integrate. This rhythm symbolizes balance, stability, and
            connection—values.
            <br></br>
            <br></br>
           
          </div>
        </div>
      </div>
      {/* <div className="text-center m-8 px-16">
        <h1 className="font-bold text-4xl mb-3 text-[#0F3661]">Why us </h1>
        <p className="text-left">
          Lanigan & Associates, P.C. has promoted Ashley Royal, CPA to Tax Staff
          III. Ashley received her Bachelors of Business Administration with a
          major in Accounting from Georgia State University and her Masters of
          Accountancy from Valdosta State University. She has gained much
          experti
        </p>
      </div>

      <div className="flex flex-row w-full px-32 py-8 gap-4">
        <div className="w-1/2 h-full flex px-8">
          <h1 className="font-bold text-4xl  text-white  bg-[#0F3661] rounded-full w-32 h-16 flex items-center justify-center">
            1
          </h1>
          <div className="text-lg text-gray-700 ps-4">
            <span>
              Schumann Resonance, a natural electromagnetic pulse resonating
              across the planet. This rhythm symbolizes balance, stability, and
              connection—values we deeply integrate into.
            </span>
          </div>
        </div>
        <div className="w-1/2 h-full flex">
          <h1 className="font-bold text-4xl  text-white  bg-[#0F3661] rounded-full w-32 h-16 flex items-center justify-center">
            2
          </h1>
          <div className="text-lg text-gray-700 ps-4">
            <span>
              Schumann Resonance, a natural electromagnetic pulse resonating
              across the planet. This rhythm symbolizes balance, stability, and
              connection—values we deeply integrate into.
            </span>
          </div>
        </div>
      </div>

      <div className="flex flex-row w-full px-32 py-8 gap-4">
        <div className="w-1/2 h-full flex px-8">
          <h1 className="font-bold text-4xl  text-white  bg-[#0F3661] rounded-full w-32 h-16 flex items-center justify-center">
            3
          </h1>
          <div className="text-lg text-gray-700 ps-4">
            <span>
              Schumann Resonance, a natural electromagnetic pulse resonating
              across the planet. This rhythm symbolizes balance, stability, and
              connection—values we deeply integrate into.
            </span>
          </div>
        </div>
        <div className="w-1/2 h-full flex ">
          <h1 className="font-bold text-4xl  text-white  bg-[#0F3661] rounded-full w-32 h-16 flex items-center justify-center">
            4
          </h1>
          <div className="text-lg text-gray-700 ps-4">
            <span>
              Schumann Resonance, a natural electromagnetic pulse resonating
              across the planet. This rhythm symbolizes balance, stability, and
              connection—values we deeply integrate into.
            </span>
          </div>
        </div>
      </div> */}

      <div>
        {/* <ProductsPage /> */}
        <ClientCard />
      </div>
    </div>
  );
};

export default MainPage;
