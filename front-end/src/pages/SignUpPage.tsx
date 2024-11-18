import React from 'react';
import InputField from '../components/InputField';
import Button from '../components/Button';


const formFields = [
  { label: 'Nome', placeholder: 'Digite seu nome' },
  { label: 'Email', placeholder: 'Digite seu email', type: 'email' },
  { label: 'Senha', placeholder: 'Digite sua senha', type: 'password' },
  { label: 'Confirmação senha', placeholder: 'Digite sua senha novamente', type: 'password' },
  { label: 'Consumo máximo instanâneo (KW)', placeholder: 'Digite o consumo máximo instantâneo', type: 'number', hasInfo: true, description: 'Este valor será usado para enviar alertas por email caso a potência ultrapasse o valor digitado' }
];

const SignUpPage: React.FC = () => {
  return (
    <main className="flex overflow-hidden flex-col justify-center items-center px-20 py-32 bg-neutral-700 max-md:px-5 max-md:py-24">
      <form className="flex flex-col max-w-full w-[359px]">
        <div className="flex flex-col font-medium">
          {formFields.map((field, index) => (
            <InputField key={index} {...field} />
          ))}
        </div>
        <Button text='Criar cadastro' type="submit"/>
      </form>
    </main>
  );
};

export default SignUpPage;