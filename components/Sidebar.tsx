import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Home, List, BarChart2, PieChart, Plus, ChevronRight } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { cn } from '@/lib/utils';

const navItems = [
	{ icon: Home, label: 'Home', path: '/dashboard' },
	{ icon: List, label: 'Transactions', path: '/transactions' },
	{ icon: BarChart2, label: 'Reports', path: '/reports' },
	{ icon: PieChart, label: 'Budgets', path: '/budgets' },
];

const initialAccountGroups = [
	{ name: 'Cash', balance: 155583.73, change: -3.8, isPositive: false },
	{ name: 'Investment', balance: 374571.72, change: 0.1, isPositive: true },
	{ name: 'Crypto', balance: 3700.0, change: 0.0, isPositive: true },
	{ name: 'Property', balance: 1700000.0, change: Infinity, isPositive: true },
	{ name: 'Vehicle', balance: 20500.0, change: 28.1, isPositive: true },
	{ name: 'Other Asset', balance: 2029.48, change: -0.1, isPositive: false },
	{ name: 'Credit Card', balance: 2232.0, change: -4.8, isPositive: true },
	{ name: 'Loan', balance: 245658.68, change: -0.5, isPositive: true },
	{ name: 'Other Liability', balance: 800.0, change: 0.0, isPositive: true },
];

export function Sidebar() {
	const [accountGroups] = useState(initialAccountGroups);

	return (
		<aside className="w-64 shrink-0 border-r border-zinc-200 bg-[#f9f9f9] flex flex-col h-full">
			<nav className="px-2 py-2 space-y-0.5">
				{navItems.map((item) => (
					<NavLink key={item.path} to={item.path} className={({ isActive }) => cn('flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors', isActive ? 'bg-zinc-200/60 text-zinc-900' : 'text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900')}>
						<item.icon className="w-4 h-4" />
						{item.label}
					</NavLink>
				))}
			</nav>

			<div className="px-4 py-3">
				<button className="flex items-center gap-2 text-sm font-medium text-zinc-600 hover:text-zinc-900 transition-colors">
					<Plus className="w-4 h-4" />
					New account
				</button>
			</div>

			<ScrollArea className="flex-1 px-2">
				<div className="space-y-1 pb-4">
					{accountGroups.map((group) => (
						<div key={group.name} className="flex items-center justify-between px-2 py-1.5 hover:bg-zinc-100 rounded-md cursor-pointer group">
							<div className="flex items-center gap-2 text-sm text-zinc-700 font-medium">
								<ChevronRight className="w-3 h-3 text-zinc-400 group-hover:text-zinc-600" />
								{group.name}
							</div>
							<div className="text-right">
								<div className="text-sm font-medium text-zinc-900">${group.balance.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
								<div className={cn('text-[10px] font-medium', group.isPositive ? 'text-emerald-600' : 'text-red-500')}>{group.change === Infinity ? '+∞' : `${group.change > 0 ? '+' : ''}${group.change}%`}</div>
							</div>
						</div>
					))}
				</div>
			</ScrollArea>
		</aside>
	);
}
