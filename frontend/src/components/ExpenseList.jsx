function ExpenseList({ expenses, onDelete }) {
  if (expenses.length === 0) {
    return <p>No expenses yet. Add your first one above.</p>;
  }

  return (
    <ul>
      {expenses.map((expense) => (
        <li key={expense._id}>
          <div>
            <strong>{expense.title}</strong>
            <div className="meta">
              {expense.category} •{" "}
              {new Date(expense.date).toLocaleDateString("en-IN")}
            </div>
          </div>
          <div>
            ₹{expense.amount}
            <button
              className="delete-btn"
              onClick={() => onDelete(expense._id)}
            >
              Delete
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default ExpenseList;