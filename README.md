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
<img src="frontend/src/screenshots/Screenshot%20(49).png" width="600">

<img src="frontend/src/screenshots/Screenshot%20(50).png" width="600">

<img src="frontend/src/screenshots/Screenshot%20(51).png" width="600">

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
Task 1: Explaining server.js
Asked: Explain what server.js does, step by step.
How it helped: It explained server.js in order, so I understood how the server starts.
What I checked myself: I opened server.js and found app.listen inside the .then after mongoose.connect. I also checked the PORT line.
Result: Code0's explanation matched my code. I learned the server does not start if MongoDB fails to connect.


Task 2: Understanding the Task model
Asked: Explain this schema and its validations.
How it helped: Code0 explained each field one by one. I learned that the name field is trimmed, so extra spaces are removed.
What I checked myself: I compared its answer with Task.js line by line. All the rules matched my code.
Result: Code0's explanation was correct. I learned that a field with required: true cannot be left empty.

Task 3: Reviewing the delete route
Asked: Review this delete route for bugs.
How it helped: Code0 said the route does not check if the id is valid. I had not noticed this.
What I checked myself: I read the route code and saw there was no id check. Then I sent a delete request with the id "abc". It returned 500.
Result: Code0 was right that the id check was missing. I learned that a bad id can cause a server error.
