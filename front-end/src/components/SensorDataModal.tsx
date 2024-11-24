import React, { useState } from "react";
import EditField from "./EditField";
import Button from "./Button";

interface SensorDataModalProps {
  onClose: () => void;
}

const SensorDataModal: React.FC<SensorDataModalProps> = ({ onClose }) => {
  const [nome, setNome] = useState("");
  const [descricao, setDescricao] = useState("");
  const [error, setError] = useState("");

  const sensorFields = [
    {
      label: "Nome",
      value: "YHDC - SCT-013-020",
    },
    {
      label: "Descrição",
      value: "Sala tv",
    },
    {
      label: "Data início",
      value: "04/10/2024",
    },
  ];

  const handleSave = () => {
    // Handle save functionality
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
      <div className="relative flex flex-col px-10 pt-6 pb-11 bg-white rounded-xl max-w-[472px] w-full mx-4 sm:mx-0">
        <div className="flex flex-col items-center">
          <h2 className="self-stretch text-xl font-semibold text-center text-zinc-800">
            Dados sensor
          </h2>
          <div className="flex flex-col justify-center items-center self-center mt-4 max-w-full text-zinc-800 w-[367px]">
            {sensorFields.map((field, index) => (
              <div key={index} className="mt-2.5 first:mt-0 w-full">
                <EditField {...field} />
              </div>
            ))}
          </div>
          <div className="flex gap-9 mt-4 w-full text-lg font-bold text-center whitespace-nowrap">
            <Button text="Sair" onClick={onClose} />
            <Button text="Salvar" second={true} onClick={handleSave} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default SensorDataModal;
