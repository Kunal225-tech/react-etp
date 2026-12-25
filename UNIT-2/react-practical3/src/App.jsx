import { useState } from "react";
function App() {
  const [expenses, setExpenses] = useState([]);
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("Food");
  const [category, setCategory] = useState("All");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !amount || Number(amount) <= 0) {
      return;
    }
    setExpenses([...expenses, {
      id: Date.now(),
      title,
      amount: Number(amount),
      type
    }]);
    setTitle("");
    setAmount("");
  };
  const filtered = category === "All"
    ? expenses
    : expenses.filter(e => e.type === category);

  const total = filtered.reduce(
    (sum, item) => sum + item.amount, 0
  );

  return (
    <>
      <h1>Budget Tracker</h1>

      <form onSubmit={handleSubmit}>
        <input
          placeholder="Expense Title"
          value={title}
          onChange={e => setTitle(e.target.value)}
        />

        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={e => setAmount(e.target.value)}
        />

        <select value={type} onChange={e => setType(e.target.value)}>
          <option>Food</option>
          <option>Transport</option>
          <option>Education</option>
          <option>Shopping</option>
        </select>

        <button type="submit">ADD EXPENSE</button>
      </form>

      <h2>Total Expenditure: ₹{total}</h2>

      <div>
        {["All", "Food", "Transport", "Education", "Shopping"].map(c => (
          <button key={c} onClick={() => setCategory(c)}>
            {c}
          </button>
        ))}
      </div>

      {filtered.map(item => (
        <div key={item.id}>
          <h3>{item.title}</h3>
          <p>{item.type} - ₹{item.amount}</p>
        </div>
      ))}
    </>
  );
}
export default App;
