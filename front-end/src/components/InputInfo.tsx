import React, { useState } from "react";

interface InputInfoProps {
  src: string;
  alt: string;
  description: string;
}

const InputInfo: React.FC<InputInfoProps> = ({
  src,
  alt,
  description,
}) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="relative ml-2 w-6 h-6 cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <img
        src={src}
        alt={alt}
        className="object-cover w-full h-full"
      />
      {isHovered && (
        <div className="absolute left-1/2 transform -translate-x-1/2 mt-2 w-48 p-2 bg-gray-700 text-white text-xs rounded shadow-lg">
          {description}
        </div>
      )}
    </div>
  );
};

export default InputInfo;