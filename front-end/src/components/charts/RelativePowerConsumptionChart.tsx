import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { getColorForDevice } from "../../utils/deviceColors";

interface DeviceData {
  timestamp: string;
  device: string;
  power: number;
}

interface RelativePowerConsumptionChartProps {
  data: DeviceData[];
}

const RelativePowerConsumptionChart: React.FC<RelativePowerConsumptionChartProps> = ({ data }) => {
  // Calculate the total power (POWERNOW)
  const totalPower = data.reduce((sum, entry) => sum + entry.power, 0);

  // Get unique devices
  const devices = Array.from(new Set(data.map((item) => item.device)));

  // Calculate the percentage for each device
  const processedData = devices.map((device) => {
    const devicePower = data
      .filter((item) => item.device === device)
      .reduce((sum, entry) => sum + entry.power, 0);
    return {
      device,
      powerPercentage: (devicePower / totalPower) * 100,
    };
  });

  return (
    <div className="chart-container">
      <h2 className="chart-title">Consumo de Potência Relativo por Dispositivo</h2>
      <ResponsiveContainer width="100%" height={400}>
        <BarChart data={processedData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="device"/>
          <YAxis 
              label={{
                value:"Potência/Total Gasta (%)",
                angle: -90,
                position: "insideLeft",
              }}
          />
          <Tooltip />
          <Legend />
          {devices.map((device) => (
            <Bar
              key={device}
              dataKey="powerPercentage"
              name={device}
              stackId="a"
              fill={getColorForDevice(device)}
              label={{ position: "top" }}
            />
          ))}
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default RelativePowerConsumptionChart;
