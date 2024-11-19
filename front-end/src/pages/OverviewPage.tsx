import React from 'react';
import Sidebar from '../components/Sidebar';
import OverviewCard from '../components/OverviewCard';
import Button from '../components/Button';

interface OverviewPageProps {
  energyUsage: number;
  totalPower: number;
}

const OverviewPage: React.FC<OverviewPageProps> = ({ energyUsage, totalPower }) => {
  return (
    <div className="flex h-full bg-gray-200 max-md:pr-5">
        <Sidebar activePage="overview"/>
        <main className="flex flex-col max-w-7xl mx-auto px-6">
          <div className="flex flex-col self-stretch mt-10 max-md:max-w-full">
            <div className="flex flex-col w-full mb-24">
              <div className="ml-auto">
              <Button second={true} text="Gerar Relatório"/>
              </div>
              <div className="flex flex-wrap gap-16 items-start mt-9 w-full max-md:max-w-full">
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
              </div>
            </div>
          </div>
        </main>
    </div>
  );
};

export default OverviewPage;