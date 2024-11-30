// src/pages/OverviewPage/index.tsx
import React, { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import Container from "../components/Container";
import OverviewCard from "../components/OverviewCard";
import Button from "../components/Button";
import ContentLine from "../components/ContentLine";
import PowerConsumptionChart from "../components/charts/PowerConsumptionChart";
import CurrentConsumptionChart from "../components/charts/CurrentConsumptionChart";
import RelativePowerConsumptionChart from "../components/charts/RelativePowerConsumptionChart";

interface DeviceData {
  timestamp: string;
  device: string;
  power: number;
  current: number;
}

interface OverviewPageProps {
  energyUsage: number;
  totalPower: number;
}

const OverviewPage: React.FC<OverviewPageProps> = ({
  energyUsage,
  totalPower,
}) => {
  const [data, setData] = useState<DeviceData[]>([]);
  const wsUrl = "ws://your-websocket-server-url"; // Replace with your WebSocket URL

  // Establish WebSocket connection when the component mounts
  useEffect(() => {
    const socket = new WebSocket(wsUrl);

    socket.onmessage = (event) => {
      const newData = JSON.parse(event.data); // Parse the incoming WebSocket data
      setData((prevData) => [
        ...prevData,
        {
          timestamp: newData.timestamp,
          device: newData.device,
          power: newData.power,
          current: newData.current,
        },
      ]);
    };

    // Clean up WebSocket connection when the component unmounts
    return () => {
      socket.close();
    };
  }, []);

  return (
    <div className="flex h-full bg-gray-200 max-md:pr-5">
      <Sidebar activePage="overview" />
      <Container>
        <div className="flex flex-col self-stretch mt-10 max-md:max-w-full">
          <div className="flex flex-col w-full mb-24">
            <div className="ml-auto">
              <Button second={true} text="Gerar Relatório" />
            </div>
            <ContentLine>
              <OverviewCard
                value={energyUsage}
                label="Energia gasta este mês"
                unit="Wh"
              />
              <OverviewCard
                value={totalPower}
                label="Total da Potência atual"
                unit="W"
              />
            </ContentLine>
          </div>
          {/* Pass the WebSocket data as a prop to each chart component */}
          <div className="flex flex-col w-full">
            <PowerConsumptionChart data={data} />  {/* Power chart */}
            <CurrentConsumptionChart data={data} />  {/* Current chart */}
            <RelativePowerConsumptionChart data={data} />  {/* New relative power chart */}
          </div>
        </div>
      </Container>
    </div>
  );
};

export default OverviewPage;
