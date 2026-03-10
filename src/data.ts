import { Home, CreditCard, ChartBar, Map } from 'lucide-react';

export default {
	nav: [
		{
			title: 'Home',
			path: '/dashboard',
			icon: Home,
			isActive: true,
		},
		{
			title: 'Transactions',
			path: '/transactions',
			icon: CreditCard,
			isActive: false,
		},
		{
			title: 'Reports',
			path: '/reports',
			icon: ChartBar,
			isActive: false,
		},
		{
			title: 'Budgets',
			path: '/budgets',
			icon: Map,
			isActive: false,
		},
	],
	user: {
		name: 'Saksham',
		email: 'm@example.com',
		avatar: '/avatars/shadcn.jpg',
	},
	accounts: {
		Cash: [
			{
				id: '1',
				name: 'Chase Checking',
				category: 'Cash',
				type: 'asset',
				balance: 5583.73,
				change: -3.8,
			},
			{
				id: '2',
				name: 'Ally Savings',
				category: 'Cash',
				type: 'asset',
				balance: 150000.0,
				change: 0.5,
			},
		],
		CreditCard: [
			{
				id: '8',
				name: 'Chase Sapphire',
				category: 'Credit Card',
				type: 'debt',
				balance: 2232.0,
				change: -4.8,
			},
		],
		Investment: [
			{
				id: '3',
				name: 'Vanguard 401k',
				category: 'Investment',
				type: 'asset',
				balance: 374571.72,
				change: 0.1,
			},
		],
		Property: [
			{
				id: '5',
				name: 'Primary Residence',
				category: 'Property',
				type: 'asset',
				balance: 1700000.0,
				change: 2.1,
			},
		],
		Vehicle: [
			{
				id: '6',
				name: 'Tesla Model 3',
				category: 'Vehicle',
				type: 'asset',
				balance: 20500.0,
				change: -1.5,
			},
		],
		Crypto: [
			{
				id: '4',
				name: 'Coinbase',
				category: 'Crypto',
				type: 'asset',
				balance: 3700.0,
				change: 0.0,
			},
		],
		OtherAsset: [
			{
				id: '7',
				name: 'Art Collection',
				category: 'Other Asset',
				type: 'asset',
				balance: 2029.48,
				change: -0.1,
			},
		],

		Loan: [
			{
				id: '9',
				name: 'Mortgage',
				category: 'Loan',
				type: 'debt',
				balance: 245658.68,
				change: -0.5,
			},
		],
		OtherLiability: [
			{
				id: '10',
				name: 'Personal Loan',
				category: 'Other Liability',
				type: 'debt',
				balance: 800.0,
				change: 0.0,
			},
		],
	},
	categories: [
		{
			name: 'Cash',
			type: 'asset',
		},
		{
			name: 'Investment',
			type: 'asset',
		},
		{
			name: 'Crypto',
			type: 'asset',
		},
		{
			name: 'Property',
			type: 'asset',
		},
		{
			name: 'Vehicle',
			type: 'asset',
		},
		{
			name: 'Other Asset',
			type: 'asset',
		},
		{
			name: 'Credit Card',
			type: 'debt',
		},
		{
			name: 'Loan',
			type: 'debt',
		},
		{
			name: 'Other Liability',
			type: 'debt',
		},
	],
	dashboard: {
		netWorthData: [
			{
				date: 'Mar 01, 2026',
				value: 1092369.5,
			},
			{
				date: 'Mar 02, 2026',
				value: 1700000.0,
			},
			{
				date: 'Mar 03, 2026',
				value: 1695000.0,
			},
			{
				date: 'Mar 04, 2026',
				value: 1695000.0,
			},
			{
				date: 'Mar 05, 2026',
				value: 1300000.0,
			},
			{
				date: 'Mar 06, 2026',
				value: 2000000.0,
			},
			{
				date: 'Mar 07, 2026',
				value: 2050000.0,
			},
			{
				date: 'Mar 08, 2026',
				value: 2097669.26,
			},
		],
		outflowData: [
			{
				name: 'Housing',
				value: 5242.0,
				color: '#ef4444',
			},
			{
				name: 'Uncategorized',
				value: 3326.0,
				color: '#6b7280',
			},
			{
				name: 'Food & Dining',
				value: 2468.15,
				color: '#f97316',
			},
			{
				name: 'Healthcare',
				value: 301.0,
				color: '#ec4899',
			},
			{
				name: 'Transportation',
				value: 136.0,
				color: '#3b82f6',
			},
			{
				name: 'Miscellaneous',
				value: 131.0,
				color: '#14b8a6',
			},
			{
				name: 'Shopping',
				value: 102.0,
				color: '#8b5cf6',
			},
			{
				name: 'Loan Interest',
				value: 100.0,
				color: '#f59e0b',
			},
			{
				name: 'Entertainment',
				value: 76.0,
				color: '#d946ef',
			},
			{
				name: 'Personal Care',
				value: 45.0,
				color: '#f43f5e',
			},
		],
	},
	transactions: [
		{
			date: 'APRIL 05, 2026',
			count: 2,
			total: -1776.0,
			items: [
				{
					id: 1,
					name: 'Sapphire Payment',
					account: 'Chase Premier Checking',
					category: 'Payment',
					amount: -808.0,
					type: 'payment',
					icon: 'S',
				},
				{
					id: 2,
					name: 'Amex Payment',
					account: 'Chase Premier Checking',
					category: 'Payment',
					amount: -968.0,
					type: 'payment',
					icon: 'A',
				},
			],
		},
		{
			date: 'MARCH 24, 2026',
			count: 1,
			total: -38.0,
			items: [
				{
					id: 3,
					name: 'Delta Airlines',
					account: 'Chase Sapphire Reserve',
					category: 'Food & Dining',
					amount: -38.0,
					type: 'expense',
					icon: 'D',
				},
			],
		},
		{
			date: 'MARCH 22, 2026',
			count: 1,
			total: -82.0,
			items: [
				{
					id: 4,
					name: 'Delta Airlines',
					account: 'Chase Sapphire Reserve',
					category: 'Entertainment',
					amount: -82.0,
					type: 'expense',
					icon: 'D',
				},
			],
		},
		{
			date: 'MARCH 18, 2026',
			count: 1,
			total: -51.0,
			items: [
				{
					id: 5,
					name: 'Delta Airlines',
					account: 'Chase Sapphire Reserve',
					category: 'Transportation',
					amount: -51.0,
					type: 'expense',
					icon: 'D',
				},
			],
		},
		{
			date: 'MARCH 17, 2026',
			count: 1,
			total: -33.0,
			items: [
				{
					id: 6,
					name: 'Delta Airlines',
					account: 'Chase Sapphire Reserve',
					category: 'Travel',
					amount: -33.0,
					type: 'expense',
					icon: 'D',
				},
			],
		},
		{
			date: 'MARCH 16, 2026',
			count: 3,
			total: -122.0,
			items: [
				{
					id: 7,
					name: 'Delta Airlines',
					account: 'Chase Sapphire Reserve',
					category: 'Transportation',
					amount: -66.0,
					type: 'expense',
					icon: 'D',
				},
				{
					id: 8,
					name: 'Uber',
					account: 'Chase Sapphire Reserve',
					category: 'Transportation',
					amount: -24.0,
					type: 'expense',
					icon: 'U',
				},
				{
					id: 9,
					name: 'Starbucks',
					account: 'Chase Sapphire Reserve',
					category: 'Food & Dining',
					amount: -32.0,
					type: 'expense',
					icon: 'S',
				},
			],
		},
	],
	reports: {
		incomeData: [
			{
				category: 'Other Investments',
				entries: 12,
				amount: 5377.25,
				percent: 58.4,
				color: '#f59e0b',
			},
			{
				category: 'Uncategorized',
				entries: 7,
				amount: 3001.0,
				percent: 32.6,
				color: '#9ca3af',
			},
			{
				category: 'Food & Dining',
				entries: 1,
				amount: 827.78,
				percent: 9.0,
				color: '#f97316',
			},
		],
		expenseData: [
			{
				category: 'Housing',
				entries: 12,
				amount: 5242.0,
				percent: 41.9,
				color: '#ef4444',
				isParent: true,
				isChild: false,
			},
			{
				category: 'Rent/Mortgage',
				entries: 1,
				amount: 2800.0,
				percent: 22.4,
				color: '#ef4444',
				isChild: true,
			},
			{
				category: 'Utilities',
				entries: 10,
				amount: 1342.0,
				percent: 10.7,
				color: '#ef4444',
				isChild: true,
			},
			{
				category: 'Uncategorized',
				entries: 6,
				amount: 3326.0,
				percent: 26.6,
				color: '#9ca3af',
				isChild: false,
			},
			{
				category: 'Food & Dining',
				entries: 14,
				amount: 2557.01,
				percent: 20.4,
				color: '#f97316',
				isParent: true,
				isChild: false,
			},
			{
				category: 'Groceries',
				entries: 5,
				amount: 590.78,
				percent: 4.7,
				color: '#f97316',
				isChild: true,
			},
			{
				category: 'Restaurants',
				entries: 1,
				amount: 38.0,
				percent: 0.3,
				color: '#f97316',
				isChild: true,
			},
		],
	},
	budgets: {
		budgetData: [
			{
				name: 'Spent',
				value: 8696.37,
				color: '#ef4444',
			},
			{
				name: 'Remaining',
				value: 0,
				color: '#e5e7eb',
			},
		],
		categories: [
			{
				id: 1,
				name: 'Entertainment',
				icon: '🎮',
				spent: 216.0,
				budgeted: 400.0,
				status: 'on_track',
				remaining: 184.0,
				subtext: '$7.67 suggested per day for 24 remaining days',
				color: '#10b981',
			},
			{
				id: 2,
				name: 'Food & Dining',
				icon: '🍔',
				spent: 258,
				budgeted: 300,
				color: '#ef4444',
				subtext: '$1.75 suggested per day for 24 remaining days',
				subcategories: [
					{
						id: 21,
						name: 'Coffee & Takeout',
						icon: '☕',
						spent: 20.0,
						budgeted: 20.0,
						shared: true,
					},
					{
						id: 22,
						name: 'Groceries',
						icon: '🛒',
						spent: 200,
						budgeted: 240.0,
						shared: true,
					},
					{
						id: 23,
						name: 'Restaurants',
						icon: '🍽️',
						spent: 38.0,
						budgeted: 40.0,
						shared: true,
					},
				],
			},
			{
				id: 3,
				name: 'Healthcare',
				icon: '⚕️',
				spent: 301.0,
				budgeted: 50.0,
				subtext: 'You are $251.00 over your budget for this month',
				color: '#ef4444',
			},
		],
	},
} as const;
