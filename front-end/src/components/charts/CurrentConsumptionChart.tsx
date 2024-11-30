// src/components/CurrentConsumptionChart/index.tsx
import React from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { getColorForDevice } from "../../utils/deviceColors"; // Import the shared color function

interface DeviceData {
  timestamp: string;
  device: string;
  current: number;
}

interface CurrentConsumptionChartProps {
  data: DeviceData[];
}

const CurrentConsumptionChart: React.FC<CurrentConsumptionChartProps> = ({ data }) => {
  // Get unique devices
  const devices = Array.from(new Set(data.map((item) => item.device)));

  return (
    <div className="chart-container">
      <h2 className="chart-title">Current Consumption Over Time</h2>
      <ResponsiveContainer width="100%" height={400}>
        <AreaChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="timestamp" />
          <YAxis />
          <Tooltip />
          <Legend />
          {devices.map((device) => (
            <Area
              key={device}
              type="monotone"
              dataKey={(entry) => entry.device === device ? entry.current : 0}
              stackId="1"  // Stack areas on top of each other
              stroke={getColorForDevice(device)}  // Use the shared color function
              fill={getColorForDevice(device)}
              connectNulls={true}
              dot={false}
            />
          ))}
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export default CurrentConsumptionChart;
