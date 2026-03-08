import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { AppSidebar } from '@/components/AppSidebar';
import { SidebarProvider } from '@/components/ui/sidebar';

export function Layout() {
	return (
		<SidebarProvider style={{ '--sidebar-width': '350px' } as React.CSSProperties}>
			<AppSidebar />
			<Sidebar />
			<main className="flex-1 overflow-auto bg-[#f5f5f5]">
				<div className="mx-auto p-6">
					<Outlet />
				</div>
			</main>
		</SidebarProvider>
	);
}
