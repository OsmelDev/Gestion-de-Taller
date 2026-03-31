import React, { FC } from "react";
import { Card, CardContent } from "./ui/card";
import { ServicesAtended } from "@/types/services-atended-types";
import { Worklog } from "@/types/worklogs-response-types";

interface SumaryCardProps {
  data: ServicesAtended[] | Worklog[];
}

const SumaryCard: FC<SumaryCardProps> = ({
  data,
  // totalHours,
  // promedHours
}) => {

  const totalHours = () => {
    const total = data.reduce((sum, log) => sum + log.time!, 0);
    const hoursTotal = total / 60;

    if (hoursTotal < 1) return `${hoursTotal.toFixed(1)}m`;

    if (hoursTotal.toLocaleString().includes(",")) {
      const formatedHours = `${hoursTotal
        .toFixed(2)
        .toLocaleString()
        .replace(".", "h ")}m`;
      return formatedHours;
    }
    return `${hoursTotal.toFixed(1)}h`;
  };

  const promedHours = () => {
    if (data.length > 0) {
      const promed =
        data.reduce((sum, log) => sum + log.time, 0) / data.length / 60;
      return `${promed.toFixed(1)}h`;
    }
    return `0h`;
  };

  return (
    <Card>
      <CardContent className="pt-6 ">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
          <div className="flex flex-col items-center">
            <p className="text-sm font-medium text-muted-foreground">
              Total Trabajos
            </p>
            <p className="text-2xl font-bold text-foreground">{data.length}</p>
          </div>
          <div className="flex flex-col items-center">
            <p className="text-sm font-medium text-muted-foreground">
              Horas Totales
            </p>
            <p className="text-2xl font-bold text-foreground">{totalHours()}</p>
          </div>
          <div className="flex flex-col items-center">
            <p className="text-sm font-medium text-muted-foreground">
              Promedio Horas
            </p>
            <p className="text-2xl font-bold text-foreground">
              {promedHours()}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default SumaryCard;
