import React from "react";
import Sidebar from "../components/Sidebar";
import Container from "../components/Container";
import Button from "../components/Button";
import ContentLine from "../components/ContentLine";
import Sensor from "../components/Sensor";

const SensoresPage: React.FC = () => {
  return (
    <div className="flex h-full bg-gray-200 max-md:pr-5">
      <Sidebar activePage="sensores" />
      <Container className="flex flex-col max-w-7xl mx-auto px-6">
        <div className="flex flex-col self-stretch mt-10 max-md:max-w-full">
          <div className="flex flex-col w-full mb-24">
            <div className="ml-auto">
              <Button second={true} text="Adicionar Sensor" />
            </div>
            <ContentLine>
              <Sensor sensorName="Sala TV" buttonText />
            </ContentLine>
            <ContentLine>
              <Sensor sensorName="Cozinha" />
            </ContentLine>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default SensoresPage;
