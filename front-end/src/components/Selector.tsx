import React from "react";

interface SelectorProps {
  label: string;
  placeholder: string;
  ariaLabel?: string;
  options: { value: string; label: string }[];
}

const Selector: React.FC<SelectorProps> = ({
  label,
  placeholder,
  ariaLabel,
  options
}) => {
  const id = `input-${label.replace(/\s+/g, "-").toLowerCase()}`;
  return (
    <div className="flex flex-col w-full">
      <label htmlFor={id} className="text-base text-zinc-800">
        {label}
      </label>
      <div className="flex flex-col mt-1 w-full max-w-[359px]">
        <select
          id={id}
          aria-label={ariaLabel}
          className="px-3 py-4 bg-white border-b border-solid border-b-zinc-800 text-zinc-800 focus:outline-none"
        >
          {/* Placeholder como primeira opção desabilitada */}
          <option value="" disabled selected>
            {placeholder}
          </option>
          {/* Renderiza as opções dinâmicas */}
          {options.map((option, index) => (
            <option key={index} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};

export default Selector;
