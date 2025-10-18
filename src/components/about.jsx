"use client";
import React from "react";
import { Card, CardContent } from "./ui/card";

const About = () => {
  return (
    <div className="bg-[#d2e7ff]">
      <div className="relative bg-white">
        <img
          src="/assets/about-slider.jpg"
          alt="image"
          className="w-[1600px] h-[300px] object-cover"
        />
        <h1 className="absolute inset-0 flex items-center justify-center text-4xl font-bold text-white">
          About Us
        </h1>
      </div>

      <div className="flex flex-row w-full p-16 gap-4 ">
        <div className="w-1/2 h-full ">
          <img
            src="/assets/l343.jpg"
            alt="image"
            className="w-[600px] mx-auto h-[300px] object-cover"
          />
        </div>

        <Card className="w-1/2 border-0 bg-white h-full p-5 shadow-xl rounded-lg">
          <CardContent className="text-lg text-gray-700 space-y-4">
            <div className="text-md text-gray-700 leading-8	 ">
              <h1 className="font-bold text-xl  text-[#0F3661] mb-4">
                About Us
              </h1>
              Petrotech Engineers is a trusted name in innovative and reliable
              engineering solutions. Our team of experts works closely with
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

      <div className="flex flex-row  px-16 ms-6 gap-4 pb-16 ">
        <Card className="w-1/2 border-0 bg-white h-full p-5 shadow-xl rounded-lg">
          <CardContent className="text-lg text-gray-700 space-y-4">
            <div>
            <h1 className="font-bold text-2xl  text-[#0F3661] mb-4">
            Ravmesh Industries              </h1>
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
        <div className="w-1/2 h-full ms-10">
          <img
            src="/assets/l343.jpg"
            alt="image"
            className="w-[600px] h-auto object-cover"
          />
        </div>
      </div>
    </div>
  );
};

export default About;








// "use client";
// import React from "react";
// import { Card, CardContent } from "./ui/card";

// const About = () => {
//   return (
//     <div className="bg-white">
//       <div className="relative bg-[#d2e7ff]">
//         <img
//           src="/assets/about-slider.jpg"
//           alt="image"
//           className="w-[1600px] h-[300px] object-cover"
//         />
//         <h1 className="absolute inset-0 flex items-center justify-center text-4xl font-bold text-white">
//           About Us
//         </h1>
//       </div>

//       <div className="flex flex-row w-full p-16 gap-4 ">
//         <div className="w-1/2 h-full ">
//           <img
//             src="/assets/l343.jpg"
//             alt="image"
//             className="w-[600px] mx-auto h-[300px] object-cover"
//           />
//         </div>

//         <Card className="w-1/2 border-0 bg-[#d2e7ff] h-full p-5 shadow-xl rounded-lg">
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

//       <div className="flex flex-row  px-16 ms-6 gap-4 pb-16 ">
//         <Card className="w-1/2 border-0 bg-[#d2e7ff] h-full p-5 shadow-xl rounded-lg">
//           <CardContent className="text-lg text-gray-700 space-y-4">
//             <div>
//             <h1 className="font-bold text-2xl  text-[#0F3661] mb-4">
//             Ravmesh Industries              </h1>
//               <h1 className="font-bold text-xl text-[#0F3661] py-2">GSTIN</h1>
//               <p className="font-normal text-md text-[#0F3661]">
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
//         <div className="w-1/2 h-full ms-10">
//           <img
//             src="/assets/l343.jpg"
//             alt="image"
//             className="w-[600px] h-auto object-cover"
//           />
//         </div>
//       </div>
//     </div>
//   );
// };

// export default About;

