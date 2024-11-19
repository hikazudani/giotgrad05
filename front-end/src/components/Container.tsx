import React from "react";

interface ContainerProps {
  children: React.ReactNode;
}

const ContentLine: React.FC<ContainerProps> = ({ children }) => {
  return (
    <main className="flex flex-col max-w-7xl mx-auto px-6 mt-14">
      {children}
    </main>
  );
};

export default ContentLine;
