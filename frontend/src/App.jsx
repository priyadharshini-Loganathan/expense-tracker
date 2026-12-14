import { useEffect, useState } from "react";
import "./App.css";
import { getExpenses, addExpense, deleteExpense } from "./api";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";

function App() {
  const [expenses, setExpenses] = useState([]);
  const [error, setError] = useState("");

  const loadExpenses = async () => {
    try {
      setExpenses(await getExpenses());
    } catch (err) {
      setError("Could not load expenses. Is the server running?");
    }
  };

  useEffect(() => {
    loadExpenses();
  }, []);

  const handleAdd = async (expense) => {
    await addExpense(expense);
    await loadExpenses();
  };

  const handleDelete = async (id) => {
    try {
      await deleteExpense(id);
      await loadExpenses();
    } catch (err) {
      setError(err.message);
    }
  };

  const total = expenses.reduce((sum, e) => sum + e.amount, 0);

  return (
    <div className="container">
      <h1>Expense Tracker</h1>
      <div className="total">Total: ₹{total}</div>
      {error && <div className="error">{error}</div>}
      <ExpenseForm onAdd={handleAdd} />
      <ExpenseList expenses={expenses} onDelete={handleDelete} />
    </div>
  );
}

export default App;