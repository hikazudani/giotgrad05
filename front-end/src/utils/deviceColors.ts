// A mapping function to generate unique colors for each device
export const getColorForDevice = (device: string): string => {
    const colors = {
      "Device A": "#8884d8",
      "Device B": "#82ca9d",
      "Device C": "#ff7300",
      "Device D": "#ffc658",
      // Add more devices and colors as needed
    };
  
    return colors[device] || "#FB923C"; // Default color if device is not found
  };
  