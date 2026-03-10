# Absolutely - Personal Finance & Wealth Management

**Absolutely** is a heavily inspired clone of the "Sure" personal finance application, written in React with a TypeScript backend.

The goal of this project is to provide a comprehensive, modern personal finance and wealth management application designed to give you complete visibility and control over your financial life. It helps you track your net worth, monitor cashflow, analyze spending, and manage budgets all in one place.

- **Performance & Architecture**: Use a "local first" ideology for fast, performant apps. Reduce refetching where possible through caching. Reduce the amount of JS/TS by using browser built-ins where applicable. Avoid over-managing state in the code. Use IndexedDB where applicable.
- **Code Style & Philosophy**: Write simple, easy-to-read, pragmatic code that is practical to maintain. Without unnecessary noise

## Features

### 📊 Dashboard (Home)

A powerful, high-level overview of your entire financial picture:

- **Balance Sheet**: A visual breakdown of your Assets (Cash, Investments, Crypto, Property) and Liabilities (Credit Cards, Loans) with percentage allocations.
- **Net Worth Tracker**: An interactive line chart showing your net worth progression over time.
- **Outflows Analysis**: A detailed donut chart and categorized list showing exactly where your money is going, complete with percentage weights.
- **Cashflow Sankey**: A custom-built Sankey diagram that beautifully visualizes the flow of your money from Income through to Expenses and Savings.
- **Investments Summary**: A quick look at your investment portfolio's performance, including individual holding weights and returns.

### 💸 Transactions

A detailed, organized view of your financial activity:

- **Chronological Grouping**: Transactions are neatly grouped by date for easy scanning.
- **Smart Filtering**: Search and filter controls to quickly find specific transactions.
- **Upcoming Tab**: Anticipate future expenses with a dedicated view for scheduled and upcoming transactions.

### 📈 Reports

Deep dive into your financial habits:

- **Income vs. Expenses**: Clear breakdown of your total inflows and outflows.
- **Net Savings**: Automatically calculates your net savings and savings rate.
- **Activity Breakdown**: Detailed list of financial activities with their respective percentage weights against your total budget.

### 🎯 Budgets

Keep your spending on track:

- **Visual Tracking**: A central donut chart comparing your overall spending against your total budget.
- **Category Management**: Detailed list of spending categories (e.g., Housing, Food, Transportation).
- **Expandable Subcategories**: Drill down into specific subcategories to see exactly where you are "On Track" or "Over Budget".

### 🧭 Navigation & Account Management

- **Persistent Sidebar**: Quick access to all main sections of the app.
- **Live Account Balances**: Your linked accounts are grouped by type (Cash, Investment, Crypto, Property, etc.) showing real-time balances and performance changes.
- **Mock Plaid Integration**: A simulated "New Account" flow that mimics the Plaid Link experience. Select a bank, log in, and watch your "Cash" balance update instantly to demonstrate real-time syncing capabilities.

## Tech Stack

This project is built using modern web technologies to ensure performance, maintainability, and a great developer experience:

- **Frontend Framework**: [React 18](https://react.dev/)
- **Backend**: TypeScript Backend
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Runtime**: [Bun](https://bun.sh/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Routing**: [React Router](https://reactrouter.com/)
- **Data Fetching**: [TanStack Query](https://tanstack.com/query/latest)
- **Data Visualization**: [Recharts](https://recharts.org/) & Custom SVG (Sankey diagram)
- **Icons**: [Lucide React](https://lucide.dev/)
- **UI Components**: [shadcn/ui](https://ui.shadcn.com/)

## Getting Started

### Prerequisites

- [Bun](https://bun.sh/) (recommended) or Node.js

### Installation

1. Clone the repository and navigate to the project directory.
2. Install dependencies:

    ```bash
    bun install
    ```

3. Start the development server:

    ```bash
    bun run dev
    ```
