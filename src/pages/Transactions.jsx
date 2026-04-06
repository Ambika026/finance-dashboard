import { useState } from "react";
import { useApp } from "../context/AppContext";

const Transactions = () => {
  const { transactions, setTransactions, role } = useApp();
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("");

  let filtered = transactions.filter(t =>
    t.category.toLowerCase().includes(search.toLowerCase())
  );

  if (sort === "amount") {
    filtered = [...filtered].sort((a, b) => b.amount - a.amount);
  }

  const addTransaction = () => {
    const newTx = {
      id: Date.now(),
      date: "2026-04-05",
      amount: 400,
      category: "New",
      type: "expense"
    };
    setTransactions([...transactions, newTx]);
  };

  const deleteTx = (id) => {
    setTransactions(transactions.filter(t => t.id !== id));
  };

  return (
    <div className="container">
      <input placeholder="Search" onChange={(e) => setSearch(e.target.value)} />

      <select onChange={(e) => setSort(e.target.value)}>
        <option value="">Sort</option>
        <option value="amount">Amount</option>
      </select>

      {role === "admin" && <button onClick={addTransaction}>Add</button>}

      {filtered.length === 0 ? (
        <p>No data</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Date</th>
              <th>Amount</th>
              <th>Category</th>
              <th>Type</th>
              {role === "admin" && <th>Action</th>}
            </tr>
          </thead>

          <tbody>
            {filtered.map(t => (
              <tr key={t.id}>
                <td>{t.date}</td>
                <td>{t.amount}</td>
                <td>{t.category}</td>
                <td>{t.type}</td>
                {role === "admin" && (
                  <td>
                    <button onClick={() => deleteTx(t.id)}>Delete</button>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default Transactions;