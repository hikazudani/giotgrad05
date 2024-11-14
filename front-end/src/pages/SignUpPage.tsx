import React from 'react';
import InputField from '../components/InputField';
import Button from '../components/Button';


const formFields = [
  { label: 'Nome', placeholder: 'Digite seu nome' },
  { label: 'Email', placeholder: 'Digite seu email', type: 'email' },
  { label: 'Senha', placeholder: 'Digite sua senha', type: 'password' },
  { label: 'Confirmação senha', placeholder: 'Digite sua senha novamente', type: 'password' },
  { label: 'Consumo máximo (Wh/s)', placeholder: 'Digite o consumo máximo por segundo', type: 'number' }
];

const SignUpPage: React.FC = () => {
  return (
    <main className="flex overflow-hidden flex-col justify-center items-center px-20 py-32 bg-neutral-700 max-md:px-5 max-md:py-24">
      <form className="flex flex-col max-w-full w-[359px]">
        <div className="flex flex-col font-medium">
          {formFields.map((field, index) => (
            <InputField key={index} {...field} />
          ))}
          <div className="flex gap-1 items-start self-start text-base text-white mt-6">
            <div className="w-[222px]">Consumo máximo (Wh/s)</div>
            <img loading="lazy" src="https://cdn.builder.io/api/v1/image/assets/500758020d9645a298c9e74971dc2220/de253600ffd4b0523b7ef44dac596da11cfec5aba72e71fb48980db060200db3?apiKey=500758020d9645a298c9e74971dc2220&" className="object-contain shrink-0 aspect-[1.08] fill-orange-400 w-[13px]" alt="" />
          </div>
        </div>
        <Button text='Criar cadastro' type="submit"/>
      </form>
    </main>
  );
};

export default SignUpPage;