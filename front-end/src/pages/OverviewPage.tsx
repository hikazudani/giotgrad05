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

const OverviewPage: React.FC = () => {
  const [data, setData] = useState<DeviceData[]>([]);
  const wsUrl = "ws://andromeda.lasdpc.icmc.usp.br:7015/ws";
  const [energyUsage, setEnergyUsage] = useState(0); // Initialize energy usage
  const [totalPower, setTotalPower] = useState(0); // Initialize total power

  useEffect(() => {
    let socket: WebSocket | null = null;
    let reconnectTimeout: NodeJS.Timeout;

    const connectWebSocket = () => {
      socket = new WebSocket(wsUrl);

      socket.onmessage = (event) => {
        const message = JSON.parse(event.data);
        const [device, type] = message.topic.split("/");
        const timestamp = new Date().toISOString().slice(0, 16);

        setData((prevData) => {
          const existingData = prevData.find(
            (d) => d.device === device && d.timestamp === timestamp
          );

          if (existingData) {
            return prevData.map((d) =>
              d === existingData
                ? {
                    ...d,
                    [type]: parseFloat(message.message),
                  }
                : d
            );
          }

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

      socket.onclose = () => {
        reconnectTimeout = setTimeout(connectWebSocket, 3000);
      };

      socket.onerror = () => {
        if (socket) socket.close();
      };
    };

    connectWebSocket();

    return () => {
      clearTimeout(reconnectTimeout);
      if (socket) socket.close();
    };
  }, [wsUrl]);

  // Calculate `energyUsage` and `totalPower` whenever `data` changes
  useEffect(() => {
    if (data.length > 0) {
      let totalEnergy = 0;
      let totalPowerSum = 0;

      data.forEach((deviceData) => {
        if (deviceData.power) {
          totalPowerSum += deviceData.power;

          // Assuming timestamps are equally spaced, energy can be estimated
          totalEnergy += deviceData.power * (1 / 60); // 1 minute intervals
        }
      });

      setTotalPower(totalPowerSum);
      setEnergyUsage(totalEnergy);
    }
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
                value={energyUsage.toFixed(2)} // Show two decimal points
                label="Energia gasta este mês"
                unit="Wh"
              />
              <OverviewCard
                value={totalPower.toFixed(2)} // Show two decimal points
                label="Total da Potência atual"
                unit="W"
              />
            </ContentLine>
          </div>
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