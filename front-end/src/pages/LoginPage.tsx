import React from "react";
import InputField from "../components/InputField";
import Button from "../components/Button";

interface LoginPageProps {}

const LoginPage: React.FC<LoginPageProps> = () => {
  return (
    <main className="flex overflow-hidden flex-col justify-center items-center px-20 py-36 font-medium bg-neutral-700 max-md:px-5 max-md:py-24">
      <div className="flex flex-col items-center max-w-full w-[385px]">
        <img
          loading="lazy"
          src="https://cdn.builder.io/api/v1/image/assets/500758020d9645a298c9e74971dc2220/ad1463e64243f7e65902c8bf1d5553b0253db06b2f8d515d0a18f963e0c1801b?apiKey=500758020d9645a298c9e74971dc2220&"
          alt="Energy Monitoring logo"
          className="object-contain self-stretch w-full aspect-[0.89]"
        />
        <form>
          <InputField
            label="Email"
            placeholder="Digite seu e-mail"
            type="email"
          />
          <InputField
            label="Senha"
            placeholder="Digite sua senha"
            type="password"
          />
          <div className="flex flex-col align-center justify-center">
            <Button text="Entrar" />
            <Button text="Cadastre-se" />
          </div>
        </form>
      </div>
    </main>
  );
};

export default LoginPage;
