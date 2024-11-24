import React from "react";

interface InputFieldProps {
  label: string;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
}

const InputField: React.FC<InputFieldProps> = ({ label, placeholder, value, onChange }) => {
  return (
    <div className="flex flex-col w-full">
      <label htmlFor={label.toLowerCase()} className="text-base text-zinc-800">
        {label}
      </label>
      <div className="flex flex-col mt-1 w-full text-sm text-stone-300">
        <input
          type="text"
          id={label.toLowerCase()}
          className="px-3 py-4 bg-white border-b border-solid border-b-zinc-800 text-zinc-800"
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          required
        />
      </div>
    </div>
  );
};

export default InputField;
