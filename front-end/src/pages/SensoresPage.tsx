import React, { useState } from "react";
import Sidebar from "../components/Sidebar";
import Container from "../components/Container";
import Button from "../components/Button";
import ContentLine from "../components/ContentLine";
import Sensor from "../components/Sensor";
import SensorAddModal from "../components/SensorAddModal";
import SensorDataModal from "../components/SensorDataModal";

const SensoresPage: React.FC = () => {
  const [isModalAddOpen, setIsModalAddOpen] = useState(false);
  const openModalAdd = () => setIsModalAddOpen(true);
  const closeModalAdd = () => setIsModalAddOpen(false);

  const [isModalDataOpen, setIsModalDataOpen] = useState(false);
  const openModalData = () => setIsModalDataOpen(true);
  const closeModalData = () => setIsModalDataOpen(false);
  return (
    <div className="flex h-full bg-gray-200 max-md:pr-5">
      <Sidebar activePage="sensores" />
      <Container>
        <div className="flex flex-col self-stretch mt-10 max-md:max-w-full">
          <div className="flex flex-col w-full mb-24">
            <div className="ml-auto">
              <Button
                second={true}
                text="Adicionar Sensor"
                onClick={openModalAdd}
              />
            </div>
            <ContentLine>
              <Sensor sensorName="Sala TV" onOpen={openModalData} />
            </ContentLine>
            <ContentLine>
              <Sensor sensorName="Cozinha" onOpen={openModalData} />
            </ContentLine>
          </div>
        </div>
      </Container>
      {isModalAddOpen && <SensorAddModal onClose={closeModalAdd} />}
      {isModalDataOpen && <SensorDataModal onClose={closeModalData} />}
    </div>
  );
};

export default SensoresPage;
