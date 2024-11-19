import React from "react";
import { Link } from "react-router-dom";

interface ButtonProps {
  second?: boolean;
  to?: string;
  text: string;
}

const Button: React.FC<ButtonProps> = ({ to, text, second }) => {
  const baseClass =
    "px-10 py-4 mt-6 mx-auto max-w-full text-lg font-bold text-center whitespace-nowrap w-[200px] max-md:px-5";
  const primaryClass = "text-orange-400 bg-white fill-white";
  const secondaryClass = "text-white bg-orange-400 fill-orange-400";

  const classes = `${baseClass} ${second ? secondaryClass : primaryClass}`;

  return to ? (
    <Link
      to={to}
      className={classes}
    >
      {text}
    </Link>
  ) : (
    <button className={classes}>
      {text}
    </button>
  );
};

export default Button;
