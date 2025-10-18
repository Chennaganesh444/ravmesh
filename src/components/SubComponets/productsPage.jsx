import React from "react";
import { FaRegUser } from "react-icons/fa";
import { TfiCommentAlt } from "react-icons/tfi";

import { CiStar } from "react-icons/ci";

<link
  rel="stylesheet"
  href="https://cdn.tailgrids.com/tailgrids-fallback.css"
/>;

const ProductsPage = () => {
  return (
    <div className="">
      <section className="pt-20 lg:pt-[120px] pb-10  bg-white">
        <div className="container">
          <div classNameName="pb-12">
            <h1 classNameName=" text-4xl  text-[#0F3661] font-semibold font-Nunito text-center items-center pb-8 ">
              Our Products
            </h1>
            <h1 classNameName=" text-xl text-gray-500 font-Nunito text-center items-center ">
              Cum doctus civibus efficiantur in imperdiet deterruisset.
            </h1>
          </div>

          <div className="flex flex-wrap mx-auto px-24">
            <div className="w-full md:w-1/2 xl:w-1/4 ">
              <div className="bg-white rounded-lg overflow-hidden mb-10 w-[320px]  shadow-xl hover:shadow-xl ">
                <img
                  src="https://demo.createdbycocoon.com/moodle/edumy/15/pluginfile.php/152/course/overviewfiles/t4.jpg"
                  alt="image"
                  classNameName="w-full"
                />
                <div className=" sm:p-9 md:p-7  ">
                  <h1 classNameName="text-xl font-semibold font-Nunito text-blue-600 items-center pb-4">
                    Product1
                  </h1>

                  <p className="text-base text-gray-500 text-body-color leading-relaxed ">
                    Our Browse Our Top Products
                  </p>
                </div>
              </div>
            </div>
            <div className="w-full md:w-1/2 xl:w-1/3 ps-8">
              <div className="bg-white rounded-lg overflow-hidden mb-10 w-[320px] shadow-xl  hover:shadow-xl ">
              <img
            src="/assets/l343.jpg"
            alt="image"
          className="w-full object-cover"
        />
                <div className=" sm:p-9 md:p-7  ">
                  <h1 classNameName="text-xl font-semibold font-Nunito text-blue-600 items-center pb-4">
                    Product2
                  </h1>

                  <p className="text-base text-gray-500 text-body-color leading-relaxed ">
                    Our Browse Our Top Products
                  </p>
                </div>
              </div>
            </div>
            <div className="w-full md:w-1/2 xl:w-1/3 ">
              <div className="bg-white rounded-lg overflow-hidden mb-10 w-[320px] shadow-xl  hover:shadow-xl ">
                <img
            src="/assets/l343.jpg"
            alt="image"
                  classNameName="w-full"
                />
                <div className=" sm:p-9 md:p-7  ">
                  <h1 classNameName="text-xl font-semibold font-Nunito text-blue-600 items-center pb-4">
                    Product3
                  </h1>

                  <p className="text-base text-gray-500 text-body-color leading-relaxed ">
                    Our Browse Our Top Products
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProductsPage;
