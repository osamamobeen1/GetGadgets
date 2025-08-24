import React from 'react';
import { FaSmile } from "react-icons/fa";

const Footer = () => {
  return (
   <footer className="bg-gray-200 shadow-[0_-4px_10px_rgba(0,0,0,0.1)]">  <div className="container mx-auto px-4 py-6 flex flex-col items-center">
        
        {/* Brand Text */}
       <a href="/about">
  <h2
    className="text-2xl font-extrabold tracking-wide bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg hover:scale-105 transition-transform duration-300 cursor-pointer inline-block"
  >
    Get Gadgets
  </h2>
</a>




        {/* Tagline */}
        <p className="text-slate-600 text-sm mt-2">
          Thanks for choosing us. We’re here to make your digital journey better.
        </p>

        {/* Divider Line */}
        <div className="w-16 h-[2px] bg-gradient-to-r from-red-600 to-red-700 rounded-full mt-3"></div>

        {/* Copyright */}
        <p className="text-slate-500 text-xs mt-4">
          © {new Date().getFullYear()} Get Gadgets. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
