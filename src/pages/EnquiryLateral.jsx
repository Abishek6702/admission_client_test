import React from "react";
import { useLocation } from "react-router-dom";
import underdev from "../assets/underdev.svg";
import sece from "../assets/sece-logo.svg";

const EnquiryLateral = () => {
  const location = useLocation();
  const selectedOption = location.state?.selectedOption;
  console.log("Selected Option from location.state:", selectedOption);
 return (
     <div className="w-full h-screen flex flex-col justify-center items-center text-center bg-white overflow-hidden px-6">
       {/* Logo */}
       <img
         src={sece}
         alt="Logo"
         className="w-20 sm:w-28 md:w-32 mb-6"
       />
 
       {/* Heading */}
       <h1 className="text-2xl sm:text-3xl md:text-4xl font-semibold playfair mb-3 text-gray-800">
         We'll Be Back Soon
       </h1>
 
       {/* Subtext / Description */}
       <p className="text-sm sm:text-base md:text-lg text-gray-600 mb-6 sm:mb-8">
         Our website is currently under development.
         <br className="hidden sm:block" />
         Stay tuned for updates!
       </p>
 
       {/* Main Image */}
       <img
         src={underdev}
         alt="Under Development"
         className="w-[80%] max-w-xs sm:max-w-md md:max-w-lg h-auto"
       />
     </div>
   );
};

export default EnquiryLateral;
