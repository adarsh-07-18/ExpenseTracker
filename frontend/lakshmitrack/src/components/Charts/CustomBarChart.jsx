import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";

// Custom Tooltip Component
const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    const { source, amount } = payload[0].payload;
    return (
      <div className="bg-white shadow-md rounded-lg p-3 border border-gray-200">
        <p className="text-sm font-semibold text-indigo-600 mb-1">{source}</p>
        <p className="text-sm text-gray-700">
          Amount: <span className="font-bold">₹{amount}</span>
        </p>
      </div>
    );
  }
  return null;
};

const CustomBarChart = ({ data = [] }) => {
  const chartColors = ["#6366F1", "#A78BFA", "#60A5FA", "#34D399"];

  return (
    <div className="w-full h-full">
      <ResponsiveContainer width="100%" height="100%">
  <BarChart data={data} barCategoryGap={20}>
    <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#6B7280" }} />
    <YAxis tick={{ fontSize: 12, fill: "#6B7280" }} />
    <Tooltip content={<CustomTooltip />} />
    <Bar dataKey="amount" radius={[8,8,0,0]}>
      {data.map((_, index) => (
        <Cell key={index} fill={chartColors[index % chartColors.length]} />
      ))}
    </Bar>
  </BarChart>
</ResponsiveContainer>
    </div>
  );
};

export default CustomBarChart;
