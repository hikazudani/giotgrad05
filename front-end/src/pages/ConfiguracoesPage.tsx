import React from "react";
import Sidebar from "../components/Sidebar";
import Container from "../components/Container";
import ContentLine from "../components/ContentLine";
import EditField from "../components/EditField";

const userData: UserProfileData = {
  name: "Vinicius Soares Martins",
  password: "************",
  email: "vini.soares.martins@gmail.com",
  maxConsumption: "500 KW",
};

const ConfiguracoesPage: React.FC = () => {
  return (
    <div className="flex h-full bg-gray-200 max-md:pr-5">
      <Sidebar activePage="configuracoes" />
      <Container>
        <div className="flex flex-col w-full mb-24">
          <ContentLine>
            <EditField label="Nome:" value={userData.name} />
          </ContentLine>
          <ContentLine>
            <EditField label="Email:" value={userData.email} />
          </ContentLine>
          <ContentLine>
            <EditField label="Senha:" value={userData.password} />
          </ContentLine>
          <ContentLine>
            <EditField
              label="Consumo máximo instantâneo:"
              value={userData.maxConsumption}
              showInfoIcon={true}
            />
          </ContentLine>
        </div>
      </Container>
    </div>
  );
};

export default ConfiguracoesPage;
