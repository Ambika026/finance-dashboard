import { useApp } from "../context/AppContext";

const Insights = () => {
  const { transactions } = useApp();

  let income = 0, expense = 0, categories = {};

  transactions.forEach(t => {
    if (t.type === "income") income += t.amount;
    else {
      expense += t.amount;
      categories[t.category] = (categories[t.category] || 0) + t.amount;
    }
  });

  const highest = Object.entries(categories).sort((a,b)=>b[1]-a[1])[0];

  return (
  <div className="container">
    <h2>Insights</h2>

    {highest ? (
      <div className="insight-card">
        <p>
          Highest Spending:{" "}
          <span className="insight-highlight">
            {highest[0]} (₹ {highest[1]})
          </span>
        </p>
      </div>
    ) : (
      <p>No data available</p>
    )}

    <div className="insight-card">
      <p>Total Income: ₹ {income}</p>
    </div>

    <div className="insight-card">
      <p>Total Expense: ₹ {expense}</p>
    </div>

    <div className="insight-card">
      <p>
        {income > expense
          ? "You are saving money 💰"
          : "Expenses are higher ⚠️"}
      </p>
    </div>
  </div>
);
};

export default Insights;