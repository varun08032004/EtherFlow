import React from "react";
import { Bar, Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";
import "../styles/WaterSupplyStatus.css";

ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement, Tooltip, Legend);

const WaterSupplyStatus = () => {
  // 🔹 Sample supply vs demand data
  const supplyData = [300, 400, 500, 400, 800, 700];
  const demandData = [350, 450, 550, 500, 850, 800];

  // 🔹 Bar Chart with supply vs demand
  const barChartData = {
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
    datasets: [
      {
        label: "Water Supplied (Liters)",
        data: supplyData,
        backgroundColor: "#007bff",
      },
      {
        label: "Water Demand (Liters)",
        data: demandData,
        backgroundColor: "#ff9933",
      },
    ],
  };

  // 🔹 Pie chart summary of supply status
  const totalSupplied = supplyData.reduce((a, b) => a + b, 0);
  const totalDemand = demandData.reduce((a, b) => a + b, 0);
  const pieChartData = {
    labels: ["Sufficient Supply", "Shortfall"],
    datasets: [
      {
        data: [totalSupplied, Math.max(0, totalDemand - totalSupplied)],
        backgroundColor: ["#28a745", "#ff4d4d"],
      },
    ],
  };

  return (
    <div className="water-supply-container">
      <h2>Water Supply Status</h2>

      {/* Bar Chart */}
      <div className="chart-box">
        <Bar data={barChartData} options={{ responsive: true, plugins: { legend: { position: "top" } } }} />
      </div>

      {/* Pie Chart */}
      <div className="chart-box">
        <Pie data={pieChartData} options={{ responsive: true, plugins: { legend: { position: "bottom" } } }} />
      </div>

      {/* Summary Message */}
      <div className="summary">
        <h4>Status Summary</h4>
        <p>
          Total Water Supplied: <strong>{totalSupplied} L</strong><br />
          Estimated Demand: <strong>{totalDemand} L</strong><br />
          {totalSupplied >= totalDemand ? (
            <span className="status-ok">✅ Supply is sufficient for the week.</span>
          ) : (
            <span className="status-alert">⚠️ Shortfall detected! Consider conservation alerts.</span>
          )}
        </p>
      </div>
    </div>
  );
};

export default WaterSupplyStatus;
