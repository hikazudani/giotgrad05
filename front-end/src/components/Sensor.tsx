import React from "react";

interface SensorDetailsProps {
  sensorName: string;
  onOpen: () => void
}

const Sensor: React.FC<SensorDetailsProps> = ({ sensorName, onOpen }) => {
  return (
    <section className="flex flex-wrap gap-10 justify-between items-center mt-9 max-w-full border-b border-black min-h-[53px] w-full">
      <h2 className="text-xl font-medium text-zinc-800 max-md:pr-0">
        {sensorName}
      </h2>
      <button
        className="flex flex-col self-stretch my-auto w-24 text-sm font-bold text-center text-white whitespace-nowrap"
        onClick={onOpen}
      >
        <span className="px-2.5 py-3 bg-orange-400 fill-orange-400">
          Detalhes
        </span>
      </button>
    </section>
  );
};

export default Sensor;
