import React from "react";
import {
  BarChart, Bar,
  LineChart, Line,
  PieChart, Pie,
  XAxis, YAxis, Tooltip,
  CartesianGrid, ResponsiveContainer
} from "recharts";

export default function Chart({
  chartType,
  data,
  xAxis,
  yAxis
}) {
  if (!data || data.length === 0) return null;

  // Use backend axis if provided, otherwise fallback
  const xKey = xAxis || Object.keys(data[0])[0];
  const yKey = yAxis || Object.keys(data[0])[1];

  if (chartType === "bar") {
    return (
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <CartesianGrid stroke="#eee" strokeDasharray="5 5" />
          <XAxis dataKey={xKey} />
          <YAxis />
          <Tooltip />
          <Bar dataKey={yKey} fill="#8884d8" />
        </BarChart>
      </ResponsiveContainer>
    );
  }

  if (chartType === "line") {
    return (
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid stroke="#eee" strokeDasharray="5 5" />
          <XAxis dataKey={xKey} />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey={yKey} stroke="#8884d8" />
        </LineChart>
      </ResponsiveContainer>
    );
  }

  if (chartType === "pie") {
    return (
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Tooltip />
          <Pie
            data={data}
            dataKey={yKey}
            nameKey={xKey}
            outerRadius={100}
          />
        </PieChart>
      </ResponsiveContainer>
    );
  }

  return (
    <div style={{ color: "gray" }}>
      Unsupported chart type
    </div>
  );
}