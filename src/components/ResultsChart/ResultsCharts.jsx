import React from "react";
import { Line, LineChart, XAxis, YAxis } from "recharts";

const studentData = [
  { id: 1, name: "Alice", physics: 85, chemistry: 88, math: 92 },
  { id: 2, name: "Bob", physics: 78, chemistry: 82, math: 80 },
  { id: 3, name: "Charlie", physics: 90, chemistry: 85, math: 88 },
  { id: 4, name: "Diana", physics: 88, chemistry: 90, math: 95 },
  { id: 5, name: "Eve", physics: 82, chemistry: 79, math: 85 },
];

const ResultsCharts = () => {
  return (
    <div>
      <LineChart width={500} height={500} data={studentData}>
        <XAxis dataKey={"name"}/>
        <YAxis/>
        <Line dataKey={"math"}/>
        <Line dataKey={"chemistry"} stroke="green"/>
        <Line dataKey={"physics"} stroke="purple"/>
      </LineChart>
    </div>
  );
};

export default ResultsCharts;
