
💰 Personal Finance Tracker
📌 Project Overview

The Personal Finance Tracker is a web-based application that helps users manage their income, expenses, and budgets efficiently. It allows individuals to track spending habits, set financial goals, and gain insights into their financial activities.

This project is built using:

HTML

CSS

JavaScript (ES6+)

MySQL

🚀 Features
🔐 1. User Registration & Authentication

User Sign Up & Login functionality

Secure password hashing

Email verification (optional enhancement)

Session-based authentication

💸 2. Expense Tracking

Add daily expenses

Categorize expenses (Groceries, Utilities, Entertainment, etc.)

Add transaction date

Optional description field

Organized expense listing

💵 3. Income Management

Add multiple income sources (Salary, Bonus, Freelancing, etc.)

Set income frequency (Monthly, Weekly)

Support for recurring income entries

📊 4. Budget Setting & Tracking

Set monthly budgets for categories

Track actual vs budgeted expenses

Visual progress indicators (Progress bars)

Budget alerts (optional enhancement)

📜 5. Transaction History

View all income & expense records

Sorted by date

Search functionality

Filter by:

Date

Category

Income/Expense type

🛠️ Tech Stack
Technology	Purpose
HTML	Structure of web pages
CSS	Styling and UI design
JavaScript	Client-side logic & validations
MySQL	Database management
Fetch API	CRUD operations
ES6	Modern JavaScript features
📂 Project Structure
Personal-Finance-Tracker/
│
├── index.html
├── login.html
├── register.html
├── dashboard.html
│
├── css/
│   └── styles.css
│
├── js/
│   ├── auth.js
│   ├── expense.js
│   ├── income.js
│   ├── budget.js
│   └── history.js
│
├── backend/
│   └── database.sql
│
└── README.md
🗄️ Database Schema (Basic Structure)
Users Table

id (Primary Key)

name

email

password (hashed)

Expenses Table

id

user_id (Foreign Key)

amount

category

description

date

Income Table

id

user_id (Foreign Key)

source

amount

frequency

date

Budget Table

id

user_id

category

monthly_limit

🔄 CRUD Operations

Using Fetch API for:

Create → Add income/expense

Read → View transaction history

Update → Edit transactions

Delete → Remove transactions

Example:

fetch('/api/expenses', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(data)
})
📊 Learning Objectives Covered

JavaScript Basics (Data Types, Arrays, Objects, Loops, Functions)

DOM Manipulation

Event Handling

Regular Expressions

Callbacks, Promises, Async/Await

ES6 Features

Fetch API (CRUD Operations)

MySQL Database Integration

🔧 How to Run the Project

Clone the repository:

git clone https://github.com/your-username/personal-finance-tracker.git

Import database.sql into MySQL.

Configure database connection in backend.

Start local server (e.g., XAMPP / Node server).

Open index.html in browser.

🌟 Future Enhancements

Charts & Graphs using Chart.js

Export transactions to PDF/Excel

Mobile responsive design improvements

Dark mode

Multi-currency support

AI-based spending analysis

👨‍💻 Author

Shridhar dash
Computer Science Student
Project developed as part of web development learning.
