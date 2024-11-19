import React from 'react';

interface OverviewCardProps {
  value: number;
  label: string;
  unit: string;
}

const OverviewCard: React.FC<OverviewCardProps> = ({ value, label, unit }) => {
  return (
    <section className="grow shrink justify-end px-11 py-5 bg-white rounded-xl min-w-[240px] w-2/5">
      <div className="flex gap-5 max-md:flex-col">
        <div className="flex flex-col w-[57%] max-md:ml-0 max-md:w-full">
          <div className="flex flex-col self-stretch my-auto font-bold max-md:mt-10">
            <div className="self-start text-2xl text-orange-400">{value}</div>
            <h2 className="mt-6 text-xl text-zinc-800">{label}</h2>
          </div>
        </div>
        <div className="flex flex-col ml-5 w-[43%] max-md:ml-0 max-md:w-full">
          <div className="px-5 mx-auto text-2xl font-bold text-center text-orange-400 whitespace-nowrap bg-gray-200 rounded-full fill-gray-200 h-[109px] w-[109px] max-md:px-5 max-md:mt-10 flex items-center justify-center">
            {unit}
          </div>
        </div>
      </div>
    </section>
  );
};

export default OverviewCard;