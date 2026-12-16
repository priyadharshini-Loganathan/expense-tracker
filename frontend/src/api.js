const API_URL = "https://expense-tracker-backend-xzg4.onrender.com/api/expenses";

async function handleResponse(res) {
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.message || "Something went wrong");
  }
  return data;
}

export const getExpenses = () => fetch(API_URL).then(handleResponse);

export const addExpense = (expense) =>
  fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(expense),
  }).then(handleResponse);

export const deleteExpense = (id) =>
  fetch(`${API_URL}/${id}`, { method: "DELETE" }).then(handleResponse);