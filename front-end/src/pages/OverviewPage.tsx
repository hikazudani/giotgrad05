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
  power: number | null;
  current: number | null;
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
  const wsUrl = "ws://andromeda.lasdpc.icmc.usp.br:7015/ws";

  useEffect(() => {
    const socket = new WebSocket(wsUrl);

    socket.onmessage = (event) => {
      const message = JSON.parse(event.data); // Parse the WebSocket message
      const [device, type] = message.topic.split("/"); // Split the topic to get device and type
      const timestamp = new Date().toISOString().slice(0, 16);

      // Update the state with new data
      setData((prevData) => {
        // Find existing data for the same device and timestamp
        const existingData = prevData.find(
          (d) => d.device === device && d.timestamp === timestamp
        );

        if (existingData) {
          // Update the existing data entry
          return prevData.map((d) =>
            d === existingData
              ? {
                  ...d,
                  [type]: parseFloat(message.message), // Update either power or current
                }
              : d
          );
        }

        // If no matching data, add a new entry
        return [
          ...prevData,
          {
            timestamp,
            device,
            power: type === "potencia" ? parseFloat(message.message) : null,
            current: type === "corrente" ? parseFloat(message.message) : null,
          },
        ];
      });
    };

    // Clean up WebSocket connection when the component unmounts
    return () => {
      socket.close();
    };
  }, []);

  useEffect(() => {
    console.log("Current device data:", data);
  }, [data]);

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
            <PowerConsumptionChart data={data} />
            <CurrentConsumptionChart data={data} />
            <RelativePowerConsumptionChart data={data} />
          </div>
        </div>
      </Container>
    </div>
  );
};

export default OverviewPage;
