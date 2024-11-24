import React from "react";
import LoginInput from "../components/LoginInput";
import Button from "../components/Button";

const formFields = [
  { label: "Nome", placeholder: "Digite seu nome" },
  { label: "Email", placeholder: "Digite seu email", type: "email" },
  { label: "Senha", placeholder: "Digite sua senha", type: "password" },
  {
    label: "Confirmação senha",
    placeholder: "Digite sua senha novamente",
    type: "password",
  },
  {
    label: "Consumo máximo instanâneo (KW)",
    placeholder: "Digite o consumo máximo instantâneo",
    type: "number",
    hasInfo: true,
    description:
      "Este valor será usado para enviar alertas por email caso a potência ultrapasse o valor digitado",
  },
];

const SignUpPage: React.FC = () => {
  return (
    <main className="flex flex-col justify-center items-center px-20 py-32 bg-neutral-700 max-md:px-5 max-md:py-24 h-screen">
      <form className="flex flex-col max-w-full w-[359px]">
        <div className="flex flex-col font-medium">
          {formFields.map((field, index) => (
            <LoginInput key={index} {...field} />
          ))}
        </div>
        <div className="pt-6">
          <Button text="Criar cadastro" type="submit" />
        </div>
      </form>
    </main>
  );
};

export default SignUpPage;
