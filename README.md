# M-Wallet App

A modern mobile wallet application built with React and Vite, featuring a beautiful purple theme design.

## 🚀 Getting Started

### Prerequisites
- Node.js installed on your computer
- npm (comes with Node.js)

### Installation

1. Install dependencies:
```bash
npm install
```

### Running the Application

**IMPORTANT:** You need to run TWO commands in separate terminal windows:

1. **Start the JSON Server** (in one terminal):
   ```bash
   npm run server
   ```
   This starts the JSON server on `http://localhost:8000`. The server stores all your data (users, transactions, wallet balances) in the `db.json` file.

2. **Start the React App** (in another terminal):
   ```bash
   npm run dev
   ```
   This starts the React development server. Open your browser to the URL shown (usually `http://localhost:5173`).

### ⚠️ Important Notes

- **You MUST run both servers** for the app to work properly
- The JSON server must be running before you can login or use any features
- If you see errors about "server not running", make sure you started the JSON server with `npm run server`

## 📝 Test Accounts

The app comes with two test accounts in `db.json`:

1. **John Doe**
   - Email: `john@example.com`
   - Password: `password123`
   - Starting Balance: ₦50,000

2. **Jane Smith**
   - Email: `jane@example.com`
   - Password: `password123`
   - Starting Balance: ₦75,000

## 🎯 Features

- **User Authentication**: Sign up and login
- **Wallet Dashboard**: View balance and recent transactions
- **Money Transfer**: Send money to bank accounts
- **Airtime Purchase**: Buy airtime for any network
- **Bill Payments**: Pay utility bills (electricity, water, cable, internet)
- **Transaction History**: View all past transactions
- **Profile Management**: Update your profile information

## 📚 Understanding the Code

This codebase is beginner-friendly with lots of comments explaining:
- **React Hooks**: `useState`, `useEffect`, `useNavigate`, `useLocation`
- **Components**: How reusable components work
- **API Calls**: How data is fetched and saved to JSON server

### Key Files:
- `src/utils/api.js` - All functions to communicate with JSON server
- `src/pages/` - All the pages (Login, Dashboard, Transfer, etc.)
- `src/components/` - Reusable components (Button, Input, Card, Navbar)
- `db.json` - Database file (stores users, transactions, balances)

## 🔧 How It Works

1. **JSON Server**: Acts like a fake backend, storing data in `db.json`
2. **React App**: The frontend that users interact with
3. **API Functions**: Functions in `src/utils/api.js` handle all communication with JSON server
4. **Session Storage**: Stores the logged-in user's ID (cleared when browser closes)

## 💡 Tips for Beginners

- Read the comments in the code - they explain what each part does
- Start with `src/pages/Login.jsx` to understand how forms work
- Check `src/utils/api.js` to see how data is fetched and saved
- Look at `src/components/Button.jsx` to understand reusable components
