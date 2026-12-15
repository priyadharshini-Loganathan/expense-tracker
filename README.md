# Expense Tracker

A full-stack MERN application to record daily expenses, see the running total, and delete entries.

## Problem it solves
People often lose track of small daily spending. This app gives a simple place to log each expense and see the total at a glance.

## Features
- Add an expense with title, amount and category
- View all expenses, newest first
- Delete an expense
- Live total of all expenses
- Validation (title required, amount must be greater than 0)
- Clear error messages on the page and from the API

## Technologies Used
- MongoDB Atlas with Mongoose
- Express.js
- React.js (Vite)
- Node.js

## Architecture
```
expense-tracker
├── backend
│   ├── models/Expense.js      (database schema and validation)
│   ├── routes/expenses.js     (REST API routes)
│   └── server.js              (server, DB connection, error handler)
└── frontend
    └── src
        ├── api.js             (calls to the backend)
        ├── App.jsx            (main page and state)
        └── components
            ├── ExpenseForm.jsx
            └── ExpenseList.jsx
```

## API Endpoints
| Method | URL | Purpose |
|---|---|---|
| GET | /api/expenses | Get all expenses |
| POST | /api/expenses | Add an expense |
| PUT | /api/expenses/:id | Update an expense |
| DELETE | /api/expenses/:id | Delete an expense |

## Setup and Installation
Requirements: Node.js, and a free MongoDB Atlas database.

1. Clone the repository:
```
git clone https://github.com/priyadharshini-Loganathan/expense-tracker.git
cd expense-tracker
```
2. Backend setup:
```
cd backend
npm install
```
Create a file named `.env` inside `backend` with:
```
MONGO_URI=your_mongodb_connection_string
PORT=5000
```
3. Frontend setup:
```
cd ../frontend
npm install
```

## Running the Application
Open two terminals.

Terminal 1 (backend):
```
cd backend
npm run dev
```
Terminal 2 (frontend):
```
cd frontend
npm run dev
```
Open http://localhost:5173 in your browser.

## Screenshots
(add screenshots here, see Step 3)

## Testing
I tested these workflows manually:
| Test | Result |
|---|---|
| Add a valid expense | Appears in the list and the total updates |
| Submit an empty form | Error message shown, nothing saved |
| Enter a negative amount | Error "Amount must be greater than 0" |
| Refresh the page | Data is still there (saved in MongoDB) |
| Delete an expense | Removed and total updates |
| Stop the backend | Page shows "Could not load expenses" |

## Known Limitations
- No user login, so all expenses are shared
- No edit button in the interface (the API supports it)
- CORS is open to all origins, fine for development only
- No automated tests yet

## AI Development Experience (Code0)
(write this part yourself, see below)
