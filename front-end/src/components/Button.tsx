import React from "react";
import { Link } from "react-router-dom";

interface ButtonProps {
  onClick?: () => void;
  second?: boolean;
  to?: string;
  text: string;
}

const Button: React.FC<ButtonProps> = ({ onClick, to, text, second }) => {
  const baseClass =
    "px-10 py-4 mt-6 mx-auto max-w-full text-lg font-bold text-center whitespace-nowrap w-full max-md:px-5 shadow-md"
  const primaryClass = "text-orange-400 bg-white fill-white";
  const secondaryClass = "text-white bg-orange-400 fill-orange-400";

  const classes = `${baseClass} ${second ? secondaryClass : primaryClass}`;

  return to ? (
    <Link onClick={onClick} to={to} className={classes}>
      {text}
    </Link>
  ) : (
    <button onClick={onClick} className={classes}>
      {text}
    </button>
  );
};

export default Button;
