# Finco — Finance Overview

A clean, visually refined finance dashboard built with React. Designed to help users track and understand their financial activity at a glance.

---

## Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm start

# Build for production
npm run build
```

App will be available at `http://localhost:3000`

---

## Features

### Dashboard Overview
- **Summary cards** — Total Balance, Income, Expenses, Net Savings with change indicators
- **Balance Trend chart** — 6-month line chart showing cashflow history
- **Spending Breakdown donut** — Category-based expense visualization with custom legend
- **Recent Transactions** — Last 5 transactions with quick link to full list

### Transactions
- Full transaction table with date, amount, category, and type
- **Search** — filter by merchant name or category
- **Type filter** — All / Income / Expense
- **Category quick-filter pills** — one-click filtering by category
- **Sort** — by date (newest/oldest) or amount (highest/lowest)
- **Add/Delete** (Admin only) — role-controlled write actions

### Insights
- Top spending category with amount
- Savings rate with qualitative assessment
- Average monthly spending (6-month average)
- Monthly comparison bar chart (Income vs Expenses)
- Horizontal bar chart — spending by category
- Full breakdown with animated progress bars and percentages

### Role-Based UI (Frontend Simulation)
Switch roles via the dropdown in the top bar:

| Feature | Admin | Viewer |
|---|---|---|
| View all data | ✅ | ✅ |
| Add transactions | ✅ | ❌ |
| Delete transactions | ✅ | ❌ |
| Top bar badge | Gold "Admin" | Blue "Viewer" |

### Dark / Light Mode
Toggle via the ☀ / 🌙 button in the top bar. Charts re-render in the correct palette for each theme. Preference is persisted to `localStorage`.

### Data Persistence
All application state (transactions, role, theme, filters) is automatically persisted to `localStorage` via the Context reducer. State rehydrates on page reload.

---

## Project Structure

```
src/
├── context/
│   └── AppContext.jsx      # Global state (useReducer + Context API)
├── data/
│   └── transactions.js     # Mock transaction data + category colors
├── components/
│   ├── Sidebar.jsx          # Navigation sidebar
│   ├── Topbar.jsx           # Top bar with role switcher + theme toggle
│   └── AddTransactionModal.jsx  # Modal for adding transactions
├── pages/
│   ├── DashboardPage.jsx    # Overview with charts and summary cards
│   ├── TransactionsPage.jsx # Full transactions table with filters
│   └── InsightsPage.jsx     # Analytics and spending insights
├── App.jsx                  # Root shell + routing
├── index.js                 # Entry point
└── styles.css               # All styles with CSS custom properties
```

---

## State Management

Global state is managed with **React Context + useReducer** — no external library.

```
AppContext
├── transactions[]     — all transaction records
├── role               — 'admin' | 'viewer'
├── theme              — 'dark' | 'light'
└── filters            — { search, type, category, sort }
```

---

## Tech Stack

| Tool | Purpose |
|---|---|
| React 18 | UI framework |
| Chart.js + react-chartjs-2 | Data visualizations |
| CSS Custom Properties | Theming (dark/light) |
| React Context + useReducer | State management |
| localStorage | Data persistence |
| DM Serif Display + DM Sans | Typography |
| Google Fonts | Font loading |

---


