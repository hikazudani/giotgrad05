import React from "react";

interface ContentLineProps {
  children: React.ReactNode;
}

const ContentLine: React.FC<ContentLineProps> = ({ children }) => {
  return (
    <div className="flex flex-wrap gap-16 items-start mt-9 w-[1000px] max-md:max-w-full">
      {children}
    </div>
  );
};

export default ContentLine;
