"use client";
import { Card, CardContent } from "@/components/ui/card";
import React from "react";
const page = () => {
  return (
<div><h1  pb-8 className=" text-center pt-12 text-3xl text-black font-semibold">
    Product One
  </h1>
    <div className="flex flex-row w-full p-16 gap-4 ">
    
           <div className="w-1/2 h-full m-10">
             <img
               src="/assets/l343.jpg"
               alt="image"
               className="w-[500px] h-auto object-cover"
             />
           </div>
   
           <Card className="w-1/2 border-0 bg-[#d2e7ff] h-full p-1 pt-6  shadow-xl rounded-lg">
             <CardContent className="text-lg text-gray-700">
             <div className="h-full m-1">
             <img
               src="/assets/l343.jpg"
               alt="image"
               className="h-auto w-[580px] object-cover"
             />
           </div>
               
             </CardContent>
           </Card>
         </div>
         </div>
  )
}

export default page
