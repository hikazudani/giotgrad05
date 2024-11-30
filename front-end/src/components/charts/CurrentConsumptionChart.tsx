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

interface DeviceData {
  timestamp: string;
  device: string;
  current: number;
}

interface CurrentConsumptionChartProps {
  data: DeviceData[];  // Data passed as a prop
}

const CurrentConsumptionChart: React.FC<CurrentConsumptionChartProps> = ({ data }) => {
  // Get unique devices
  const devices = Array.from(new Set(data.map((item) => item.device)));

  return (
    <div className="chart-container">
      <h2 className="chart-title">Current Consumption Over Time</h2>
      <ResponsiveContainer width="100%" height={400}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="timestamp" />
          <YAxis />
          <Tooltip />
          <Legend />
          {devices.map((device, index) => (
            <Line
              key={device}
              type="monotone"
              dataKey={(entry) => entry.device === device ? entry.current : null}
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

// Helper function to generate unique color for each device
const getColorForDevice = (device: string) => {
  const colors = {
    "Device A": "#8884d8",
    "Device B": "#82ca9d",
    "Device C": "#ff7300",
    // Add more devices and colors as needed
  };
  return colors[device] || "#000";  // Default color if not found
};

export default CurrentConsumptionChart;
