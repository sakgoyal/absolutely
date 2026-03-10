import { Database } from 'bun:sqlite';

import data from '@/src/data'; // Make sure this points to your mock data file

// 1. Initialize DB and enable high-performance WAL mode
const db = new Database('./lib/mydb.sqlite', { strict: true });
db.run('PRAGMA journal_mode = WAL;');
db.run('PRAGMA foreign_keys = ON;');

// 2. Define the Schema
db.run(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    avatar TEXT
  );

  CREATE TABLE IF NOT EXISTS categories (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT UNIQUE NOT NULL,
    type TEXT, -- 'asset', 'debt', 'expense', 'income', 'transfer'
    icon TEXT,
    parent_id INTEGER REFERENCES categories(id)
  );

  CREATE TABLE IF NOT EXISTS accounts (
    id TEXT PRIMARY KEY,
    user_id INTEGER REFERENCES users(id),
    name TEXT NOT NULL,
    category TEXT NOT NULL,
    type TEXT NOT NULL,
    balance REAL DEFAULT 0.0
  );

  CREATE TABLE IF NOT EXISTS transactions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER REFERENCES users(id),
    account_name TEXT,
    category_name TEXT REFERENCES categories(name),
    date TEXT NOT NULL,
    name TEXT NOT NULL,
    amount REAL NOT NULL,
    type TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS budgets (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER REFERENCES users(id),
    category_name TEXT REFERENCES categories(name),
    budgeted_amount REAL NOT NULL,
    period TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS net_worth_logs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER REFERENCES users(id),
    date TEXT NOT NULL,
    value REAL NOT NULL
  );
`);

// 3. Prepare Statements
const insertUser = db.prepare(`
  INSERT INTO users (name, email, avatar)
  VALUES ($name, $email, $avatar) RETURNING id
`);

// NEW: Added INSERT OR IGNORE to seamlessly handle missing categories
const insertCategory = db.prepare(`
  INSERT OR IGNORE INTO categories (name, type)
  VALUES ($name, $type)
`);

const insertAccount = db.prepare(`
  INSERT INTO accounts (id, user_id, name, category, type, balance)
  VALUES ($id, $userId, $name, $category, $type, $balance)
`);

const insertNetWorth = db.prepare(`
  INSERT INTO net_worth_logs (user_id, date, value)
  VALUES ($userId, $date, $value)
`);

const insertTransaction = db.prepare(`
  INSERT INTO transactions (user_id, account_name, category_name, date, name, amount, type)
  VALUES ($userId, $account, $category, $date, $name, $amount, $type)
`);

const insertBudget = db.prepare(`
  INSERT INTO budgets (user_id, category_name, budgeted_amount, period)
  VALUES ($userId, $category, $budgeted, $period)
`);

// 4. Seed Database inside a fast, atomic Transaction
const seedDatabase = db.transaction(() => {
	// Clear existing data for a clean run
	db.run('DELETE FROM transactions; DELETE FROM budgets; DELETE FROM net_worth_logs; DELETE FROM accounts; DELETE FROM categories; DELETE FROM users;');

	// Insert User
	const user = insertUser.get({
		name: data.user.name,
		email: data.user.email,
		avatar: data.user.avatar,
	}) as { id: number };

	const userId = user.id;

	// Insert Base Categories
	for (const cat of data.categories) {
		insertCategory.run({ name: cat.name, type: cat.type });
	}

	// Insert Accounts
	for (const accountGroup of Object.values(data.accounts)) {
		for (const acc of accountGroup) {
			insertAccount.run({
				id: acc.id,
				userId: userId,
				name: acc.name,
				category: acc.category,
				type: acc.type,
				balance: acc.balance,
			});
		}
	}

	// Insert Net Worth Logs
	for (const log of data.dashboard.netWorthData) {
		const formattedDate = new Date(log.date).toISOString().split('T')[0];
		insertNetWorth.run({
			userId: userId,
			date: formattedDate,
			value: log.value,
		});
	}

	// Insert Transactions
	for (const group of Object.values(data.transactions)) {
		const formattedDate = new Date(group.date).toISOString().split('T')[0];
		for (const item of group.items) {
			// Ensure the category exists in the DB before inserting the transaction
			insertCategory.run({
				name: item.category,
				type: item.type === 'payment' ? 'transfer' : 'expense',
			});

			insertTransaction.run({
				userId: userId,
				account: item.account,
				category: item.category,
				date: formattedDate,
				name: item.name,
				amount: item.amount,
				type: item.type,
			});
		}
	}

	// Insert Budgets
	for (const budget of data.budgets.categories) {
		// Ensure the budget category exists
		insertCategory.run({ name: budget.name, type: 'expense' });

		insertBudget.run({
			userId: userId,
			category: budget.name,
			budgeted: budget.budgeted,
			period: '2026-03',
		});

		if ('subcategories' in budget && budget.subcategories) {
			for (const sub of budget.subcategories) {
				insertCategory.run({ name: sub.name, type: 'expense' });
				insertBudget.run({
					userId: userId,
					category: sub.name,
					budgeted: sub.budgeted,
					period: '2026-03',
				});
			}
		}
	}
});

// Run the seed
seedDatabase();
console.log('Database seeded successfully!');

// Test query to prove data was inserted
const getTransactions = db.query(`SELECT date, name, amount, category_name FROM transactions LIMIT 5`);
console.table(getTransactions.all());
