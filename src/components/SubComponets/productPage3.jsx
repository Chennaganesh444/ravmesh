// "use client";
// import React from "react";
// import { Card, CardContent } from "../ui/card";

// const ProductPage3 = () => {
//   return (
//     <div className="bg-white">
//       <div className="flex flex-row w-full p-16 gap-4 ">
//         <div className="w-1/2 h-full m-10">
//           <img
//             src="/assets/l343.jpg"
//             alt="image"
//             className="w-[500px] h-auto object-cover"
//           />
//         </div>

//         <Card className="w-1/2 border-0 bg-[#d2e7ff]  h-full p-5  shadow-xl rounded-lg">
//           <CardContent className="text-lg text-gray-700 space-y-4">
//             <div className="text-md text-gray-700 leading-8	 ">
//               <h1 className="font-bold text-xl  text-[#0F3661] mb-4">
//                 About Us
//               </h1>
//               Petrotech Engineers is a trusted name in innovative and reliable
//               engineering solutions. Our team of experts works closely with
//               clients to provide customized solutions while maintaining the
//               highest safety and quality standards. With a strong commitment to
//               excellence industry.
//             </div>
//             <div className="text-right">
//               Kotham Ramesh <br></br>
//               Director
//             </div>
//           </CardContent>
//         </Card>
//       </div>

//       <div className="flex flex-row  pb-8 px-16 ms-6 gap-4 ">
//       <Card className="w-1/2 border-0 bg-[#d2e7ff] h-full p-5 shadow-xl rounded-lg">
//           <CardContent className="text-lg text-gray-700 space-y-4">
//             <div className="pt-2">
//               <h1 className="font-bold text-2xl  text-[#0F3661] mb-4 ">
//                 Ravmesh Industries{" "}
//               </h1>
//               <h1 className="font-bold text-xl text-[#0F3661] py-2">GSTIN</h1>
//               <p className="font-normal text-md text-[#868c93]">
//                 36AADCS6537J1Z1
//               </p>
//             </div>

//             <div>
//               <h1 className="font-bold text-xl text-[#0F3661] py-2">NSIC</h1>
//               <p className="font-normal text-md text-[#0F3661]">
//                 NSIC/GP/HYD/2024/108483
//               </p>
//             </div>

//             <div>
//               <h1 className="font-bold text-xl text-[#0F3661] py-2">UDYAM</h1>
//               <p className="font-normal text-md text-[#0F3661]">
//                 UDYAM-TS-20-0020150
//               </p>
//             </div>
//           </CardContent>
//         </Card>

//         <Card className="w-1/2 ms-6 border-0 bg-[#d2e7ff] h-full shadow-xl rounded-lg">
//           <CardContent className="text-lg text-gray-700 space-y-4">
//             <div>
//               <h2 class="text-[32px] font-semibold leading-10	pt-4">Get in touch</h2>
//             </div>
//             <div>
//               <h1 className="font-semibold text-xl text-[#0F3661] py-2">
//                 Address
//               </h1>
//               <p className="font-normal text-[15px] text-[#0F3661]">
//                 Satyam St, Bahadurpally, Hyderabad, Telangana 500043.{" "}
//               </p>
//             </div>

//             <div>
//               <h1 className="font-semibold text-xl text-[#0F3661] py-2">
//                 Phone
//               </h1>
//               <p className="font-normal text-[15px] text-[#0F3661]">
//                 +91 99890 38499{" "}
//               </p>
//               <p className="font-normal text-[15px] text-[#0F3661]">
//                 +91 97001 18890{" "}
//               </p>
//             </div>

//             <div>
//               <h1 className="font-semibold text-xl text-[#0F3661] py-2">
//                 Email
//               </h1>
//               <p className="font-normal text-[15px] text-[#0F3661]">
//                 ravmeshindustries@gmail.com
//               </p>
//             </div>
//           </CardContent>
//         </Card>
//       </div>

//        <div className="flex flex-row  px-16 ms-6 gap-4 ">
//               <Card className="w-full border-0  bg-[#d2e7ff]  h-full p-5 shadow-xl rounded-lg mb-8">
//                 <div className="w-full flex flex-col items-center justify-center ">
//                   <h1 className="text-3xl font-bold text-[#0F3661] mb-4">
//                     Our Location
//                   </h1>
//                   <div className="w-full  h-[400px] rounded-lg overflow-hidden shadow-lg border border-gray-300">
//                     <iframe
//                       src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3804.8294293996973!2d78.4111990751679!3d17.51565398339359!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMTfCsDMwJzU2LjQiTiA3OMKwMjQnNDkuNiJF!5e0!3m2!1sen!2sin!4v1742318863299!5m2!1sen!2sin"
//                       width="100%"
//                       height="100%"
//                       style={{ border: 0 }}
//                       allowFullScreen=""
//                       loading="lazy"
//                       referrerPolicy="no-referrer-when-downgrade"
//                     ></iframe>
//                   </div>
//                 </div>
//               </Card>
//             </div>
//     </div>
//   );
// };

// export default ProductPage3;





























"use client";
import React from "react";
import { Card, CardContent } from "../ui/card";

const ProductPage3 = () => {
  return (
    <div className="bg-[#d2e7ff]">
      <div className="flex flex-row w-full p-16 gap-4 ">
        <div className="w-1/2 h-full m-10">
          <img
            src="/assets/l343.jpg"
            alt="image"
            className="w-[500px] h-auto object-cover"
          />
        </div>

        <Card className="w-1/2 border-0 bg-white  h-full p-5  shadow-xl rounded-lg">
          <CardContent className="text-lg text-gray-700 space-y-4">
            <div className="text-md text-gray-700 leading-8	 ">
              <h1 className="font-bold text-xl  text-[#0F3661] mb-4">
                About Us
              </h1>
              Petrotech Engineers is a trusted name in innovative and reliable hghg
              engineering solutions. Our team of experts works closely with hhg
              clients to provide customized solutions while maintaining the
              highest safety and quality standards. With a strong commitment to
              excellence industry.
            </div>
            <div className="text-right">
              Kotham Ramesh <br></br>
              Director
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="flex flex-row  pb-8 px-16 ms-6 gap-4 ">
      <Card className="w-1/2 border-0 bg-white  h-full p-5 shadow-xl rounded-lg">
          <CardContent className="text-lg text-gray-700 space-y-4">
            <div className="pt-2">
              <h1 className="font-bold text-2xl  text-[#0F3661] mb-4 ">
                Ravmesh Industries{" "}
              </h1>
              <h1 className="font-bold text-xl text-[#0F3661] py-2">GSTIN</h1>
              <p className="font-normal text-md text-[#0F3661]">
                36AADCS6537J1Z1
              </p>
            </div>

            <div>
              <h1 className="font-bold text-xl text-[#0F3661] py-2">NSIC</h1>
              <p className="font-normal text-md text-[#0F3661]">
                NSIC/GP/HYD/2024/108483
              </p>
            </div>

            <div>
              <h1 className="font-bold text-xl text-[#0F3661] py-2">UDYAM</h1>
              <p className="font-normal text-md text-[#0F3661]">
                UDYAM-TS-20-0020150
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="w-1/2 ms-6 border-0 bg-white h-full shadow-xl rounded-lg">
          <CardContent className="text-lg text-gray-700 space-y-4">
            <div>
              <h2 class="text-[32px] font-semibold leading-10	pt-4">Get in touch</h2>
            </div>
            <div>
              <h1 className="font-semibold text-xl text-[#0F3661] py-2">
                Address
              </h1>
              <p className="font-normal text-[15px] text-[#0F3661]">
                Satyam St, Bahadurpally, Hyderabad, Telangana 500043.{" "}
              </p>
            </div>

            <div>
              <h1 className="font-semibold text-xl text-[#0F3661] py-2">
                Phone
              </h1>
              <p className="font-normal text-[15px] text-[#0F3661]">
                +91 99890 38499{" "}
              </p>
              <p className="font-normal text-[15px] text-[#0F3661]">
                +91 97001 18890{" "}
              </p>
            </div>

            <div>
              <h1 className="font-semibold text-xl text-[#0F3661] py-2">
                Email
              </h1>
              <p className="font-normal text-[15px] text-[#0F3661]">
                ravmeshindustries@gmail.com
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

       <div className="flex flex-row  px-16 ms-6 gap-4 ">
              <Card className="w-full border-0  bg-white  h-full p-5 shadow-xl rounded-lg mb-8">
                <div className="w-full flex flex-col items-center justify-center ">
                  <h1 className="text-3xl font-bold text-[#0F3661] mb-4">
                    Our Location
                  </h1>
                  <div className="w-full  h-[400px] rounded-lg overflow-hidden shadow-lg border border-gray-300">
                    <iframe
                      src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3804.8294293996973!2d78.4111990751679!3d17.51565398339359!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMTfCsDMwJzU2LjQiTiA3OMKwMjQnNDkuNiJF!5e0!3m2!1sen!2sin!4v1742318863299!5m2!1sen!2sin"
                      width="100%"
                      height="100%"
                      style={{ border: 0 }}
                      allowFullScreen=""
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                    ></iframe>
                  </div>
                </div>
              </Card>
            </div>
    </div>
  );
};

export default ProductPage3;
