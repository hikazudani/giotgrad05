import React, { useState } from "react";
import InputField from "./InputField";
import Selector from "./Selector";
import Button from "./Button";
import { API_ENDPOINTS } from "../config";

interface SensorAddModalProps {
  onClose: () => void;
}

const SensorAddModal: React.FC<SensorAddModalProps> = ({ onClose }) => {
  const [formData, setFormData] = useState({
    nome: "",
    descricao: "",
    correnteMaxima: "",
    dispositivo: "",
  });
  const [error, setError] = useState("");

  const inputFields = [
    { label: "Nome", placeholder: "Digite o nome", key: "nome" },
    { label: "Descrição", placeholder: "Digite a descrição", key: "descricao" },
    {
      label: "Corrente máxima",
      placeholder: "Digite a corrente máxima",
      key: "correnteMaxima",
    },
  ];

  // Atualiza os valores do formulário
  const handleInputChange = (key: string, value: string) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const handleSelectorChange = (value: string) => {
    setFormData((prev) => ({ ...prev, dispositivo: value }));
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    try {
      const response = await fetch(API_ENDPOINTS.SENSORES, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error("Erro ao adicionar sensor");
      }

      alert("Sensor adicionado com sucesso!");
      onClose();
    } catch (error) {
      setError((error as Error).message);
    }
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
      <div className="relative flex flex-col px-10 pt-6 pb-11 bg-white rounded-xl max-w-[472px] w-full mx-4 sm:mx-0">
        <div className="flex flex-col items-center">
          <h2 className="self-stretch text-xl font-semibold text-center text-zinc-800">
            Adicionar Sensor
          </h2>
          {error && <p className="text-red-500">{error}</p>}
          <form
            className="flex flex-col justify-center items-center mt-4 max-w-full font-medium min-h-[328px] w-[359px] gap-2.5"
            onSubmit={handleSubmit}
          >
            {inputFields.map((field) => (
              <InputField
                key={field.key}
                label={field.label}
                placeholder={field.placeholder}
                value={formData[field.key as keyof typeof formData]}
                onChange={(value) => handleInputChange(field.key, value)}
              />
            ))}
            <div className="flex flex-col w-full">
              <label htmlFor="tensao" className="text-base text-zinc-800">
                Tensão
              </label>
              <div className="flex flex-col mt-1 w-full text-sm text-stone-300">
                <input
                  type="text"
                  className="px-3 py-4 bg-white border-b border-solid border-b-zinc-800 text-zinc-800"
                  aria-label="Tensão"
                  value="110 V"
                  disabled
                />
              </div>
            </div>
            <Selector
              label="Vincular Dispositivo"
              placeholder="--Selecione um dispositivo--"
              options={[
                { value: "device1", label: "Dispositivo 1" },
                { value: "device2", label: "Dispositivo 2" },
                { value: "device3", label: "Dispositivo 3" },
              ]}
              value={formData.dispositivo}
              onChange={handleSelectorChange}
            />
            <div className="flex gap-9 mt-4 w-full text-lg font-bold text-center whitespace-nowrap max-w-[395px]">
              <Button text="Sair" onClick={onClose} />
              <Button text="Adicionar" second={true} type="submit" />
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default SensorAddModal;
