import React from "react";
import Chart from "./components/ui/chart";
import InsightBox from "./components/InsightBox";

export default function Dashboard() {
  const chartDataJson = {
    chartType: "bar",
    data: [
      { region: "Oceania", revenue_share: 34500 },
      { region: "America", revenue_share: 87000 },
      { region: "Africa", revenue_share: 22500 },
      { region: "Asia", revenue_share: 67700 },
      { region: "Europe", revenue_share: 64100 },
    ],
    insight: `This bar chart shows the revenue share by region, providing a clear breakdown of which regions contribute the most to the overall revenue. Business users can use this chart to identify areas with high growth potential and allocate resources accordingly. By comparing the revenue share across regions, users can make informed decisions about market expansion and resource allocation.`
  };

  return (
    <div style={{ padding: "20px" }}>
      <Chart data={chartDataJson.data} />
      <InsightBox data={chartDataJson.insight} />
    </div>
  );
}