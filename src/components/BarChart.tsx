"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Tooltip,
  XAxis,
  YAxis,
  Legend,
  ResponsiveContainer,
} from "recharts";
import type { BenfordData } from "../App";

type BarChartProps = {
  data: BenfordData[];
};

const BarChartComponent = (props: BarChartProps) => {
  return (
    <ResponsiveContainer width="100%" height={500}>
      <BarChart data={props.data}>
        <CartesianGrid></CartesianGrid>
        <XAxis dataKey={"digit"}></XAxis>
        <YAxis tickFormatter={(value) => `${value}%`}></YAxis>
        <Tooltip formatter={(value) => `${Number(value).toFixed(2)}%`}/>
        <Legend />
        <Bar dataKey={"observed"} name="Observed frequency on input" fill="#76528B"></Bar>
        <Bar dataKey={"expected"} name="Benford's law" fill="#CBCE91"></Bar>
      </BarChart>
    </ResponsiveContainer>
  );
};
export default BarChartComponent;
