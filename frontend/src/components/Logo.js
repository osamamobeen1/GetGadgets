import React from 'react';

const Logo = ({ w, h }) => {
  return (
    <div className="flex flex-col items-center">
      {/* Logo image */}
     <img
  src="/header-pic.png"
  alt="Logo"
  style={{ width: '20px', height: '20px' }}


        className="object-cover"
      />

      {/* Logo text */}
      <h1 className="text-2xl font-bold text-gray-800">
        Get 
        <span className="text-red-600"> Gadgets </span>
      </h1>
    </div>
  );
};

export default Logo;
