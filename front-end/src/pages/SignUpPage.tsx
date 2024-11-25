import React, { useState } from "react";
import LoginInput from "../components/LoginInput";
import { useNavigate } from "react-router-dom";
import Button from "../components/Button";
import { API_ENDPOINTS } from "../config";

const formFields = [
  { name: "name", label: "Nome", placeholder: "Digite seu nome" },
  {
    name: "email",
    label: "Email",
    placeholder: "Digite seu email",
    type: "email",
  },
  {
    name: "password",
    label: "Senha",
    placeholder: "Digite sua senha",
    type: "password",
  },
  {
    name: "confirmPassword",
    label: "Confirmação senha",
    placeholder: "Digite sua senha novamente",
    type: "password",
  },
  {
    name: "maxConsumption",
    label: "Consumo máximo instanâneo (KW)",
    placeholder: "Digite o consumo máximo instantâneo",
    type: "number",
    hasInfo: true,
    description:
      "Este valor será usado para enviar alertas por email caso a potência ultrapasse o valor digitado",
  },
];

const SignUpPage: React.FC = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    maxConsumption: "",
  });
  const [message, setMessage] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({ ...prevData, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    console.log(API_ENDPOINTS.USUARIOS);

    if (formData.password !== formData.confirmPassword) {
      setMessage("As senhas não coincidem!");
      return;
    }
    console.log(formData);

    try {
      const response = await fetch(API_ENDPOINTS.USUARIOS, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          nome: formData.name,
          email: formData.email,
          senha: formData.password,
          consumomax: parseFloat(formData.maxConsumption),
        }),
      });

      if (response.ok) {
        setMessage("Usuário criado com sucesso!");
        localStorage.setItem("userEmail", formData.email);
        localStorage.setItem("userName", formData.nome);
        localStorage.setItem("userConsumption", formData.maxConsumption);
        navigate("/overview");
      } else {
        const errorData = await response.json();
        setMessage(errorData.message || "Erro ao criar usuário.");
      }
    } catch (error) {
      setMessage("Erro ao conectar ao servidor.");
    }
  };

  return (
    <main className="flex flex-col justify-center items-center px-20 py-32 bg-neutral-700 max-md:px-5 max-md:py-24 h-screen">
      <form
        className="flex flex-col max-w-full w-[359px]"
        onSubmit={handleSubmit}
      >
        <div className="flex flex-col font-medium">
          {formFields.map((field, index) => (
            <LoginInput key={index} {...field} onChange={handleChange} />
          ))}
        </div>
        <div className="pt-6">
          <Button text="Criar cadastro" type="submit" />
        </div>
        {message && <p className="text-white mt-4">{message}</p>}
      </form>
    </main>
  );
};

export default SignUpPage;
