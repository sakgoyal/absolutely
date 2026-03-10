import { Outlet } from 'react-router-dom';

import { AppSidebar } from '@/components/AppSidebar';
import { SidebarProvider } from '@/components/ui/sidebar';

export function Layout() {
	return (
		<SidebarProvider style={{ '--sidebar-width': '350px' } as React.CSSProperties}>
			<AppSidebar />
			<main className="flex-1 overflow-auto bg-neutral-100">
				<div className="mx-auto p-6">
					<Outlet />
				</div>
			</main>
		</SidebarProvider>
	);
}
