import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

import { Layout } from '@/components/Layout';

import { Budgets } from './pages/Budgets';
import { Dashboard } from './pages/Dashboard';
import { Reports } from './pages/Reports';
import { SettingsPage } from './pages/Settings';
import { Transactions } from './pages/Transactions';
export default function App() {
	return (
		<BrowserRouter>
			<Routes>
				<Route path="/" element={<Layout />}>
					<Route index element={<Navigate to="/dashboard" replace />} />
					<Route path="dashboard" element={<Dashboard />} />
					<Route path="transactions" element={<Transactions />} />
					<Route path="reports" element={<Reports />} />
					<Route path="budgets" element={<Budgets />} />
					<Route path="settings" element={<SettingsPage />} />
				</Route>
			</Routes>
		</BrowserRouter>
	);
}
