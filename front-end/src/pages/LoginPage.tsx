import React, { useState } from "react";
import InputField from "../components/InputField";
import Button from "../components/Button";
import { API_ENDPOINTS } from "../config";


interface LoginPageProps {}

const LoginPage: React.FC<LoginPageProps> = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError("");

    try {
      console.log(API_ENDPOINTS.LOGIN)
      const response = await fetch(API_ENDPOINTS.LOGIN, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          password,
        }),
      });

      if (!response.ok) {
        throw new Error("Erro ao fazer login. Verifique suas credenciais.");
      }

      const data = await response.json();
      console.log("Login bem-sucedido:", data);

      // Armazene o token, se aplicável
      localStorage.setItem("token", data.token);
      alert("Login realizado com sucesso!");
    } catch (err: any) {
      setError(err.message || "Erro inesperado ao fazer login.");
    }
  };

  return (
    <main className="flex flex-col justify-center items-center h-screen font-medium bg-neutral-700 max-md:px-5 max-md:py-24">
      <div className="flex flex-col items-center max-w-full w-[385px]">
        <img
          loading="lazy"
          src="https://cdn.builder.io/api/v1/image/assets/500758020d9645a298c9e74971dc2220/ad1463e64243f7e65902c8bf1d5553b0253db06b2f8d515d0a18f963e0c1801b?apiKey=500758020d9645a298c9e74971dc2220&"
          alt="Energy Monitoring logo"
          className="object-contain self-stretch w-full aspect-[0.89]"
        />
        <form
          onSubmit={handleSubmit}
          className="flex flex-col align-center justify-center"
        >
          <InputField
            label="Email"
            placeholder="Digite seu e-mail"
            type="email"
            onChange={(e) => setEmail(e.target.value)}
          />
          <InputField
            label="Senha"
            placeholder="Digite sua senha"
            type="password"
            onChange={(e) => setPassword(e.target.value)}
          />
          <Button text="Entrar" type="submit" />
          <Button to="/cadastrese" text="Cadastre-se" />
        </form>
      </div>
    </main>
  );
};

export default LoginPage;
