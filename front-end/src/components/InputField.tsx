import React from 'react';

interface InputFieldProps {
  label: string;
  placeholder: string;
  type: string;
}

const InputField: React.FC<InputFieldProps> = ({ label, placeholder, type }) => {
  return (
    <div className="flex flex-col mt-9 max-w-full w-[358px]">
      <label className="text-base text-white">{label}</label>
      <div className="flex flex-col mt-1 w-full text-sm rounded-3xl text-neutral-700">
        <input
          type={type}
          placeholder={placeholder}
          className="px-2.5 py-3.5 bg-white rounded-2xl border-b border-solid border-b-zinc-800 max-md:pr-5"
        />
      </div>
    </div>
  );
};

export default InputField;