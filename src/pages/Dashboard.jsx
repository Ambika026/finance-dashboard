import { useApp } from "../context/AppContext";
import Card from "../components/Card";
import { LineChart, Line, PieChart, Pie, Cell, Tooltip, XAxis, YAxis } from "recharts";

const Dashboard = () => {
  const { transactions } = useApp();

  let income = 0, expense = 0, balance = 0;
  const chartData = [];

  transactions.forEach((t, i) => {
    if (t.type === "income") income += t.amount;
    else expense += t.amount;

    balance = income - expense;

    chartData.push({ name: `T${i+1}`, balance });
  });

  const categoryData = Object.values(
    transactions.reduce((acc, t) => {
      if (t.type === "expense") {
        acc[t.category] = acc[t.category] || { name: t.category, value: 0 };
        acc[t.category].value += t.amount;
      }
      return acc;
    }, {})
  );

  return (
    <div className="container">
      <div className="card-container">
        <Card title="Balance" value={balance} />
        <Card title="Income" value={income} />
        <Card title="Expense" value={expense} />
      </div>

      <div className="chart-container">
        <div>
          <LineChart width={400} height={300} data={chartData}>
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Line dataKey="balance" stroke="blue" />
          </LineChart>
        </div>

        <div>
          <PieChart width={400} height={300}>
            <Pie data={categoryData} dataKey="value" outerRadius={100}>
              {categoryData.map((_, i) => (
                <Cell key={i} fill={["blue","green","orange"][i % 3]} />
              ))}
            </Pie>
          </PieChart>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;