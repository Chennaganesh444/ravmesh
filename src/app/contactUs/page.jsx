import { Card, CardContent } from "@/components/ui/card";
import React from "react";

const page = () => {
  return (
    <div className="bg-white">
      <div className="relative bg-[#d2e7ff]">
        <img
          src="/assets/about-slider.jpg"
          alt="image"
          className="w-[1550px] h-[300px] object-cover"
        />
        <h1 className="absolute inset-0 flex items-center justify-center text-4xl font-bold text-white">
          Contact us
        </h1>
      </div>

      <div className="flex flex-row w-full p-16 gap-4 ">
        <div className="w-1/2 h-full m-10 mr-32">
          <h2 class="text-[32px] font-semibold leading-10	">
            Are you interested to <br></br>Connect with us? <br></br>
          </h2>

          <p className="pt-4 leading-10">
            Our team is ready to assist you with expert solutions.
            <br></br> Reach out today and start the conversation.<br></br>
            We value your inquiries and look forward to helping. Your success is
            our priority—let’s connect
          </p>
        </div>

        <Card className="w-1/2 border-0 bg-[#d2e7ff] h-full p-5 shadow-xl rounded-lg">
          <CardContent className="text-lg text-gray-700 space-y-4">
            <div>
              <h2 class="text-[32px] font-semibold leading-10	">Get in touch</h2>
            </div>
            <div>
              <h1 className="font-semibold text-xl text-[#0F3661] py-2">
                Address
              </h1>
              <p className="font-normal text-[15px] text-[#0F3661]">
              Satyam St, Bahadurpally, Hyderabad, Telangana 500043.              </p>
            </div>

            <div>
              <h1 className="font-semibold text-xl text-[#0F3661] py-2">
                Phone
              </h1>
              <p className="font-normal text-[15px] text-[#0F3661]">
              +91 99890 38499              </p>
              <p className="font-normal text-[15px] text-[#0F3661]">
              +91 97001 18890              </p>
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
        <Card className="w-full border-0 bg-[#d2e7ff] h-full p-5 shadow-xl rounded-lg mb-8">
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

export default page;












// import { Card, CardContent } from "@/components/ui/card";
// import React from "react";

// const page = () => {
//   return (
//     <div className="bg-[#d2e7ff]">
//       <div className="relative bg-white">
//         <img
//           src="/assets/about-slider.jpg"
//           alt="image"
//           className="w-[1550px] h-[300px] object-cover"
//         />
//         <h1 className="absolute inset-0 flex items-center justify-center text-4xl font-bold text-white">
//           Contact us
//         </h1>
//       </div>

//       <div className="flex flex-row w-full p-16 gap-4 ">
//         <div className="w-1/2 h-full m-10 mr-32 ">
//           <h2 class="text-[32px] font-semibold leading-10	">
//             Are you interested to <br></br>Connect with us? <br></br>
//           </h2>

//           <p className="pt-4 leading-10">
//             Our team is ready to assist you with expert solutions.
//             <br></br> Reach out today and start the conversation.<br></br>
//             We value your inquiries and look forward to helping. Your success is
//             our priority—let’s connect
//           </p>
//         </div>

//         <Card className="w-1/2 border-0 bg-white h-full p-5 shadow-xl rounded-lg">
//           <CardContent className="text-lg text-gray-700 space-y-4">
//             <div>
//               <h2 class="text-[32px] font-semibold leading-10	">Get in touch</h2>
//             </div>
//             <div>
//               <h1 className="font-semibold text-xl text-[#0F3661] py-2">
//                 Address
//               </h1>
//               <p className="font-normal text-[15px] text-[#0F3661]">
//               Satyam St, Bahadurpally, Hyderabad, Telangana 500043.              </p>
//             </div>

//             <div>
//               <h1 className="font-semibold text-xl text-[#0F3661] py-2">
//                 Phone
//               </h1>
//               <p className="font-normal text-[15px] text-[#0F3661]">
//               +91 99890 38499              </p>
//               <p className="font-normal text-[15px] text-[#0F3661]">
//               +91 97001 18890              </p>
//             </div>

//             <div>
//               <h1 className="font-semibold text-xl text-[#0F3661] py-2">
//                 Email
//               </h1>
//               <p className="font-normal text-[15px] text-[#0F3661]">
//               ravmeshindustries@gmail.com
//               </p>
//             </div>
//           </CardContent>
//         </Card>
//       </div>

//       <div className="flex flex-row  px-16 ms-6 gap-4 ">
//         <Card className="w-full border-0 bg-white h-full p-5 shadow-xl rounded-lg mb-8">
//           <div className="w-full flex flex-col items-center justify-center ">
//             <h1 className="text-3xl font-bold text-[#0F3661] mb-4">
//               Our Location
//             </h1>
//             <div className="w-full  h-[400px] rounded-lg overflow-hidden shadow-lg border border-gray-300">
//               <iframe
//                 src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3804.8294293996973!2d78.4111990751679!3d17.51565398339359!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMTfCsDMwJzU2LjQiTiA3OMKwMjQnNDkuNiJF!5e0!3m2!1sen!2sin!4v1742318863299!5m2!1sen!2sin"
//                 width="100%"
//                 height="100%"
//                 style={{ border: 0 }}
//                 allowFullScreen=""
//                 loading="lazy"
//                 referrerPolicy="no-referrer-when-downgrade"
//               ></iframe>
//             </div>
//           </div>
//         </Card>
//       </div>
//     </div>
//   );
// };

// export default page;
