import React from 'react';
import { Link } from 'react-router-dom'

interface ButtonProps {
  to?: string;
  text: string;
}

const Button: React.FC<ButtonProps> = ({to, text }) => {
  return to ? (
    <Link
      to={to}
      className="px-10 py-4 mt-6 mx-auto max-w-full text-lg font-bold text-center text-orange-400 whitespace-nowrap bg-white fill-white w-[200px] max-md:px-5"
    >
      {text}
    </Link>
  ) : (
    <button className="px-10 py-4 mt-6 mx-auto max-w-full text-lg font-bold text-center text-orange-400 whitespace-nowrap bg-white fill-white w-[200px] max-md:px-5">
      {text}
    </button>
  );
};

export default Button;
