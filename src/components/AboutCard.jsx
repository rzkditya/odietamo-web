import React from "react";

const AboutCard = ({ className, children }) => {
  return (
    <div
      className={`w-full h-fit p-2 bg-black/20 backdrop-blur-sm outline-1 outline-white rounded-lg text-[8px] md:text-base leading-snug md:leading-tight ${className}`}
    >
      {children}
    </div>
  );
};

export default AboutCard;
