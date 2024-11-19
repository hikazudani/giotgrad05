import React from "react";
import InputInfo from "./InputInfo";

interface ProfileFieldProps {
  label: string;
  value: string;
  showInfoIcon?: boolean;
}

const ProfileField: React.FC<ProfileFieldProps> = ({
  label,
  value,
  showInfoIcon,
}) => {
  return (
    <div className="flex gap-10 mt-3.5 w-full">
      <div className="flex gap-1.5 items-center justify-center text-xl">
        <div>{label}</div>
        {showInfoIcon && (
          <InputInfo
            src="https://cdn.builder.io/api/v1/image/assets/500758020d9645a298c9e74971dc2220/de253600ffd4b0523b7ef44dac596da11cfec5aba72e71fb48980db060200db3?apiKey=500758020d9645a298c9e74971dc2220&"
            alt="Info Icon"
            description="Este valor será usado para enviar alertas por email caso a potência ultrapasse o valor digitado"
          />
        )}
      </div>
      <div className="flex flex-auto gap-10 py-4 pl-2 text-xl border-b border-solid border-b-zinc-800">
        <div className="my-auto">{value}</div>
        <img
          loading="lazy"
          src="https://cdn.builder.io/api/v1/image/assets/500758020d9645a298c9e74971dc2220/3f891ba84657557d575cf05c89928e9cd992f485c79a970d9b19ceb0d9f45a06?apiKey=500758020d9645a298c9e74971dc2220&"
          alt=""
          className="object-contain shrink-0 aspect-[0.94] w-[17px] ml-auto"
        />
      </div>
    </div>
  );
};

export default ProfileField;
