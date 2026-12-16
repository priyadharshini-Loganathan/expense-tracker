# Expense Tracker

## Live Demo
**Visit the deployed application:** https://expense-tracker-sup8.onrender.com

A full-stack MERN application to record daily expenses, see the running total, and delete entries.

## Problem It Solves

People often lose track of small daily spending. This application provides a simple platform to record expenses and monitor total spending at a glance.

## Features

- Add an expense with title, amount, and category.
- View all expenses, newest first.
- Delete an expense.
- View the live total of all expenses.
- Form validation (title required and amount must be greater than 0).
- Clear error messages on the page and from the API.
- Persistent data storage using MongoDB Atlas.

## Technologies Used

- MongoDB Atlas with Mongoose
- Express.js
- React.js (Vite)
- Node.js
- HTML and CSS
- JavaScript

## Project Architecture

```text
expense-tracker
├── backend
│   ├── models/Expense.js
│   ├── routes/expenses.js
│   └── server.js
└── frontend
    └── src
        ├── api.js
        ├── App.jsx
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

**Requirements:**
- Node.js
- MongoDB Atlas account
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/priyadharshini-Loganathan/expense-tracker.git
cd expense-tracker
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a file named `.env` inside the backend folder:

```env
MONGO_URI=your_mongodb_connection_string
PORT=5000
```

### 3. Frontend Setup

```bash
cd ../frontend
npm install
```

## Running the Application Locally

Open two terminals.

**Terminal 1 – Backend**

```bash
cd backend
npm run dev
```

**Terminal 2 – Frontend**

```bash
cd frontend
npm run dev
```

Open the following URL in your browser to access the locally running application:

```text
http://localhost:5173
```

**Note:** The local URL is only for development. Use the Live Demo link at the top to access the deployed application.

## Screenshots

### Expense Tracker Home Page

![Expense Tracker Home](frontend/src/screenshots/expense-home.png)

### Add Expense

![Add Expense](frontend/src/screenshots/add-expense.png)

### Expense List

![Expense List](frontend/src/screenshots/expense-list.png)

## Deployment

The application is deployed using:

- **Frontend Hosting:** Render Static Site
- **Backend Hosting:** Render Web Service
- **Database:** MongoDB Atlas
- **Source Code:** GitHub

**Live Application:** https://expense-tracker-sup8.onrender.com

## Testing

The following workflows were tested manually:

| Test | Expected Result |
|---|---|
| Add a valid expense | Expense appears in the list and total updates |
| Submit an empty form | Error message shown, nothing saved |
| Enter a negative amount | Error: Amount must be greater than 0 |
| Refresh the page | Data remains saved in MongoDB |
| Delete an expense | Expense is removed and total updates |
| Stop the backend | Page displays an error message |

## Known Limitations

- No user login, so all expenses are shared.
- No edit button in the interface (the API supports it).
- CORS is open to all origins.
- No automated tests yet.

## AI Development Experience (Code0)

### Task 1: Explaining server.js

**Asked:** Explain what server.js does, step by step.

**How it helped:** It explained server.js in order, so I understood how the server starts.

**What I checked myself:** I opened server.js and found app.listen inside the .then after mongoose.connect. I also checked the PORT line.

**Result:** Code0's explanation matched my code. I learned the server does not start if MongoDB fails to connect.

### Task 2: Understanding the Expense Model

**Asked:** Explain this schema and its validations.

**How it helped:** Code0 explained the fields and validation rules.

**What I checked myself:** I compared its answer with Expense.js line by line and tested a negative amount in the application.

**Result:** The application showed "Amount must be greater than 0".

### Task 3: Reviewing the Delete Route

**Asked:** Review this delete route for bugs.

**How it helped:** Code0 said the route does not check if the ID is valid. I had not noticed this.

**What I checked myself:** I read the route code and saw there was no ID check. Then I sent a delete request with the ID "abc". It returned 500.

**Result:** Code0 was right that the ID check was missing. I learned that an invalid ID can cause a server error.

---

## Author

Developed as a Full-Stack MERN Stack Project.

**Project:** Expense Tracker

**GitHub Repository:** https://github.com/priyadharshini-Loganathan/expense-tracker

**Live Website:** https://expense-tracker-sup8.onrender.com
