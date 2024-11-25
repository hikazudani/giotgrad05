import React, { useState } from "react";
import InputInfo from "./InputInfo";

interface LoginInputProps {
  name: string
  label: string;
  placeholder: string;
  type: string;
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  hasInfo?: boolean;
  description?: string;
}

const LoginInput: React.FC<LoginInputProps> = ({
  name,
  label,
  placeholder,
  type,
  onChange,
  hasInfo,
  description,
}) => {
  const id = `input-${label.replace(/\s+/g, "-").toLowerCase()}`;
  return (
    <div className="flex flex-col mt-9 max-w-full w-[358px]">
      <div className="flex items-center">
        <label htmlFor={id} className="text-base text-white">
          {label}
        </label>
        {hasInfo && description && (
          <InputInfo
            src="https://cdn.builder.io/api/v1/image/assets/500758020d9645a298c9e74971dc2220/de253600ffd4b0523b7ef44dac596da11cfec5aba72e71fb48980db060200db3?apiKey=500758020d9645a298c9e74971dc2220&"
            alt="Info Image"
            description={description}
          />
        )}
      </div>
      <div className="flex flex-col mt-1 w-full text-sm rounded-3xl text-neutral-700">
        <input
          type={type}
          id={id}
          name={name}
          placeholder={placeholder}
          onChange={onChange}
          className="px-2.5 py-3.5 bg-white rounded-2xl border-b border-solid border-b-zinc-800 max-md:pr-5"
          required
        />
      </div>
    </div>
  );
};

export default LoginInput;
