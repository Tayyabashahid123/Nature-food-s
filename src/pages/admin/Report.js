import { useEffect, useState } from "react";
import API_URL from "../../config";
import "../../styles/admin/Report.css";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
} from "recharts";

export default function Report() {
  const token = localStorage.getItem("token");

  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [range, setRange] = useState("30");
  const COLORS = [
  "#4caf50",
  "#2196f3",
  "#ff9800",
  "#9c27b0",
  "#f44336",
];

  useEffect(() => {
    const fetchReport = async () => {
      try {
        const response = await fetch(
          `${API_URL}/api/reports?range=${range}`,
          {
            headers: {
              "x-auth-token": token,
            },
          }
        );

        if (!response.ok) {
          throw new Error("Failed to load report");
        }

        const data = await response.json();
        setReport(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchReport();
    console.log("Range:", range);
  }, [token, range]);

  if (loading) return <h2>Loading...</h2>;

  if (error) return <h2>{error}</h2>;


  const titles = {
  "7": "Last 7 Days",
  "30": "Last 30 Days",
  "90": "Last 90 Days",
  "this-month": "This Month",
  "last-month": "Last Month",
};

  return (
    <div className="report-page">

      <div className="page-header">
        <h1>{titles[range]} Business Report</h1>
        <h2>Sales & Profit ({titles[range]})</h2>
      </div>
      
      <div className="report-toolbar">

        <h1>Business Reports</h1>

        <select
          value={range}
          onChange={(e) => setRange(e.target.value)}
        >
          <option value="7">Last 7 Days</option>
          <option value="30">Last 30 Days</option>
          <option value="90">Last 90 Days</option>
          <option value="this-month">This Month</option>
          <option value="last-month">Last Month</option>
        </select>

      </div>

      <div className="report-cards">

        <div className="report-card">
          <h3>Total Sales</h3>
          <h2>Rs {report.totalSales.toFixed(2)}</h2>
        </div>

        <div className="report-card">
          <h3>Total Profit</h3>
          <h2>Rs {report.totalProfit.toFixed(2)}</h2>
        </div>

        <div className="report-card">
          <h3>Total Orders</h3>
          <h2>{report.totalOrders}</h2>
        </div>

        <div className="report-card">
          <h3>Average Order</h3>
          <h2>Rs {report.averageOrderValue.toFixed(2)}</h2>
        </div>

      </div>

      <div className="chart-card">

        <h2>Sales & Profit {titles[range]}</h2>

        <ResponsiveContainer width="100%" height={350}>
          <LineChart data={report.dailyData}>

            <CartesianGrid strokeDasharray="3 3" />

            <XAxis
              dataKey="date"
              tickFormatter={(date) =>
                new Date(date).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                })
              }
            />

            <YAxis />

            <Tooltip />

            <Legend />

            <Line
              type="monotone"
              dataKey="sales"
              stroke="#4caf50"
              strokeWidth={3}
              name="Sales"
            />

            <Line
              type="monotone"
              dataKey="profit"
              stroke="#2196f3"
              strokeWidth={3}
              name="Profit"
            />

          </LineChart>
          
        </ResponsiveContainer>

      </div>

      <div className="chart-card">

        <h2>Orders Per Day</h2>

        <ResponsiveContainer width="100%" height={300}>

          <BarChart data={report.dailyData}>

            <CartesianGrid strokeDasharray="3 3" />

            <XAxis
              dataKey="date"
              tickFormatter={(date) =>
                new Date(date).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                })
              }
            />

            <YAxis />

            <Tooltip />

            <Legend />

            <Bar
              dataKey="orders"
              fill="#ff9800"
              name="Orders"
            />

          </BarChart>

        </ResponsiveContainer>

      </div>

      <div className="report-grid">

      <div className="report-section">

        <h2>Top Selling Products</h2>

        <table className="report-table">

          <thead>
            <tr>
              <th>Product</th>
              <th>Qty Sold</th>
              <th>Sales</th>
            </tr>
          </thead>

          <tbody>

            {report.topSellingProducts.map(product => (

              <tr key={product._id}>

                <td>{product._id}</td>

                <td>{product.quantity}</td>

                <td>
                  Rs {product.sales.toFixed(2)}
                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

      <div className="report-section">

        <h2>Most Profitable Products</h2>

        <table className="report-table">

          <thead>
            <tr>
              <th>Product</th>
              <th>Total Profit</th>
            </tr>
          </thead>

          <tbody>

            {report.topProfitProducts.map(product => (

              <tr key={product._id}>

                <td>{product._id}</td>

                <td>
                  Rs {product.totalProfit.toFixed(2)}
                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

      <div className="chart-card">

        <h2>Payment Methods</h2>

        <ResponsiveContainer width="100%" height={350}>

          <PieChart>

            <Pie
              data={report.paymentMethods}
              dataKey="totalSales"
              nameKey="_id"
              outerRadius={120}
              label
            >

              {report.paymentMethods.map((entry, index) => (
                <Cell
                  key={index}
                  fill={COLORS[index % COLORS.length]}
                />
              ))}

            </Pie>

            <Tooltip />

            <Legend />

          </PieChart>

        </ResponsiveContainer>

      </div>

    </div>

      <div className="table-card">

        <table className="report-table">

          <thead>
            <tr>
              <th>Date</th>
              <th>Orders</th>
              <th>Sales</th>
              <th>Profit</th>
            </tr>
          </thead>

          <tbody>

            {report.dailyData.map(day => (
              <tr key={day.date}>

                <td>{day.date}</td>

                <td>{day.orders}</td>

                <td>
                  Rs {day.sales.toFixed(2)}
                </td>

                <td>
                  Rs {day.profit.toFixed(2)}
                </td>

              </tr>
            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}