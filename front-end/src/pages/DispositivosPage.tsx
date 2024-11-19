import React from "react";
import Sidebar from "../components/Sidebar";
import Container from "../components/Container";
import Button from "../components/Button";
import ContentLine from "../components/ContentLine";
import Sensor from "../components/Sensor";

const DispositivosPage: React.FC = () => {
  return (
    <div className="flex h-full bg-gray-200 max-md:pr-5">
      <Sidebar activePage="dispositivos" />
      <Container className="flex flex-col max-w-7xl mx-auto px-6">
        <div className="flex flex-col self-stretch mt-10 max-md:max-w-full">
          <div className="flex flex-col w-full mb-24">
            <div className="ml-auto">
              <Button second={true} text="Adicionar Dispositivo" />
            </div>
            <ContentLine>
              <Sensor sensorName="Geladeira" buttonText />
            </ContentLine>
            <ContentLine>
              <Sensor sensorName="Airfryer" />
            </ContentLine>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default DispositivosPage