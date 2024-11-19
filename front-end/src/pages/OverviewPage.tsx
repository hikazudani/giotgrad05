import React from "react";
import Sidebar from "../components/Sidebar";
import Container from "../components/Container";
import OverviewCard from "../components/OverviewCard";
import Button from "../components/Button";
import ContentLine from "../components/ContentLine";

interface OverviewPageProps {
  energyUsage: number;
  totalPower: number;
}

const OverviewPage: React.FC<OverviewPageProps> = ({
  energyUsage,
  totalPower,
}) => {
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
        </div>
      </Container>
    </div>
  );
};

export default OverviewPage;
