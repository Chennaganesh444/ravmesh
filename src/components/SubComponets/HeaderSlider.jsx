"use client";
import React, { useState, useEffect } from "react";

const HeaderSlider = () => {
  const slides = [
    {
      image: "/assets/slider2.jpg",
      title: "Slide 1",
      description: "This is the description for slide 1."
    },
    {
      image: "/assets/slider1.jpg",
      title: "Slide 2",
      description: "This is the description for slide 2."
    },
    {
      image: "/assets/slider32.jpg",
      title: "Slide 3",
      description: "This is the description for slide 3."
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % slides.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [slides.length]);

  return (
    <div className="w-full h-[450px]  relative">
      <div className="w-full h-full overflow-hidden relative">
        <img
          src={slides[currentIndex].image}
          alt={`Slide ${currentIndex + 1}`}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-left text-white bg-black bg-opacity-50 p-4">
          <h1 className="text-4xl font-bold">{slides[currentIndex].title}</h1>
          <p className="text-lg mt-2">{slides[currentIndex].description}</p>
        </div>
      </div>
      <button
        className="absolute left-5 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-4 rounded-full"
        onClick={() => setCurrentIndex((prevIndex) => (prevIndex - 1 + slides.length) % slides.length)}
      >
        &#9665;
      </button>
      <button
        className="absolute right-5 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-4 rounded-full"
        onClick={() => setCurrentIndex((prevIndex) => (prevIndex + 1) % slides.length)}
      >
        &#9655;
      </button>
    </div>
    
  );
};

export default HeaderSlider;
