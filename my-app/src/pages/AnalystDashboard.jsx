import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
} from "chart.js";
import { Line } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend
);

function AnalystDashboard() {
  const data = {
    labels: ["9 AM", "11 AM", "1 PM", "3 PM", "5 PM"],
    datasets: [
      {
        label: "Voter Turnout (%)",
        data: [15, 35, 55, 70, 85],
        borderColor: "#1e3a8a",
        backgroundColor: "rgba(30,58,138,0.2)",
      },
    ],
  };

  return (
    <div style={{ padding: "40px" }}>
      <h2>Analyst Dashboard</h2>
      <Line data={data} />
    </div>
  );
}

export default AnalystDashboard;