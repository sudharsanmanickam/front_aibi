import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer
} from "recharts";

function ChartView({ chartType, data }) {
  if (!data || !chartType) return null;

  // Convert backend format to recharts format
  const formattedData = data.map(item => ({
    name: item.region,
    value: item.revenue_share
  }));

  if (chartType === "bar") {
    return (
      <div style={{
        marginTop: "20px",
        background: "rgba(255,255,255,0.05)",
        padding: "15px",
        borderRadius: "12px"
      }}>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={formattedData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" stroke="#fff" />
            <YAxis stroke="#fff" />
            <Tooltip />
            <Bar dataKey="value" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    );
  }

  return null;
}

export default ChartView;