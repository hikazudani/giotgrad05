import React from "react";

interface ContentLineProps {
  children: React.ReactNode;
}

const ContentLine: React.FC<ContentLineProps> = ({ children }) => {
  return (
    <div className="flex flex-wrap gap-16 items-center justify-center mt-9 w-full min-w-[900px]">
      {children}
    </div>
  );
};

export default ContentLine;
