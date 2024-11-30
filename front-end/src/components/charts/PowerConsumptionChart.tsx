import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { getColorForDevice } from "../../utils/deviceColors"; // Import the shared function

interface DeviceData {
  timestamp: string;
  device: string;
  power: number;
}

interface PowerConsumptionChartProps {
  data: DeviceData[];
}

const PowerConsumptionChart: React.FC<PowerConsumptionChartProps> = ({ data }) => {
  // Get unique devices
  const devices = Array.from(new Set(data.map((item) => item.device)));

  return (
    <div className="chart-container">
      <h2 className="chart-title">Power Consumption Over Time</h2>
      <ResponsiveContainer width="100%" height={400}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="timestamp" />
          <YAxis />
          <Tooltip />
          <Legend />
          {devices.map((device) => (
            <Line
              key={device}
              type="monotone"
              dataKey={(entry) => entry.device === device ? entry.power : null}
              stroke={getColorForDevice(device)}
              connectNulls={true}
              dot={false}
            />
          ))}
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default PowerConsumptionChart;
